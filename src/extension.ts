import * as fs from 'fs';
import * as vscode from 'vscode';
import { execFileSync } from 'child_process';
import {
    LanguageClient,
    State,
} from 'vscode-languageclient/node';
import { discoverBinaryPath, BinaryLookupResult } from './binary-discovery';
import { createLspWiring } from './lsp-wiring';
import { HewLanguageClient } from './hew-language-client';
import { formatWithCompiler } from './compiler-formatter';
import { HewDebugSession } from './debug/hew-debug-session';
import { checkBackendAvailability, DebuggerBackendPreference } from './debug/mi-backend';
import { HewActorsProvider, ActorTreeItem } from './debug/actors-tree-view';
import { registerHewTests } from './testing';
import { registerMacroExpansion } from './macro-expansion';
import { registerLiveExecution } from './live-execution';
import { LiveAnalysis } from './live-analysis';

let client: LanguageClient | undefined;
const ALLOW_UNTRUSTED_WORKSPACE_BINARIES_SETTING = 'hew.allowUntrustedWorkspaceBinaries';
const blockedWorkspaceBinaryWarnings = new Set<string>();

export function activate(context: vscode.ExtensionContext) {
    let selectedCompiler: string | undefined;
    let clientJobs = Promise.resolve();
    let features: vscode.Disposable[] = [];
    const outputChannel = vscode.window.createOutputChannel('Hew Language Server');
    context.subscriptions.push(outputChannel);

    const statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left);
    statusBar.text = '$(zap) Hew';
    statusBar.tooltip = 'Hew Language Server';
    context.subscriptions.push(statusBar);

    // Register document formatter
    context.subscriptions.push(
        vscode.languages.registerDocumentFormattingEditProvider('hew', {
            provideDocumentFormattingEdits(document: vscode.TextDocument): Thenable<vscode.TextEdit[]> {
                return formatDocument(document, outputChannel, context.extensionPath);
            }
        })
    );

    const serverPathResult = findBinaryPath(
        'lsp.serverPath',
        'hew',
        context.extensionPath,
        outputChannel
    );
    const serverPath = serverPathResult.path;

    function selectCompiler(compiler: string): Promise<LanguageClient> {
        const job = clientJobs.then(async () => {
            if (client?.isRunning() && selectedCompiler === compiler) return client;
            for (const feature of features.splice(0)) feature.dispose();
            if (client) await client.stop();
            const config = vscode.workspace.getConfiguration('hew');
            const pkgPath = config.get<string>('pkgPath', '').trim() || undefined;
            const { serverOptions, clientOptions } = createLspWiring(compiler, outputChannel, {
                pkgPath,
                costInlayHints: config.get<boolean>('inlayHints.costs', false),
                mapDefinitionUri: uri => analysis.definitionUri(uri),
            });
            const next = new HewLanguageClient('hewLanguageServer', 'Hew Language Server', serverOptions, clientOptions);
            client = next;
            selectedCompiler = undefined;
            features.push(next.onDidChangeState(({ newState }) => {
                statusBar.text = newState === State.Running ? '$(zap) Hew' : '$(warning) Hew';
                statusBar.tooltip = newState === State.Running ? `Hew Language Server: ${compiler}` : 'Hew Language Server stopped';
            }));
            try {
                await next.start();
                selectedCompiler = compiler;
                const featureContext = { subscriptions: features };
                registerMacroExpansion(featureContext, next);
                registerHewTests(featureContext, next, compiler, outputChannel);
                return next;
            } catch (error) {
                statusBar.text = '$(error) Hew';
                statusBar.tooltip = `Hew LSP failed: ${String(error)}`;
                throw error;
            }
        });
        clientJobs = job.then(() => undefined, () => undefined);
        return job;
    }
    const analysis = new LiveAnalysis(context, selectCompiler);
    registerLiveExecution(context, analysis);
    context.subscriptions.push({ dispose: () => { for (const feature of features.splice(0)) feature.dispose(); } });
    if (serverPath) {
        void selectCompiler(serverPath).catch(error => {
            outputChannel.appendLine(`Failed to start hew lsp: ${String(error)}`);
            void vscode.window.showErrorMessage(`Hew LSP failed to start: ${String(error)}`);
        });
    } else {
        statusBar.text = '$(warning) Hew';
        statusBar.tooltip = 'hew not found (formatter still available)';
        outputChannel.appendLine('hew not found. LSP features are disabled until it is installed.');
        void vscode.window.showWarningMessage(getMissingBinaryMessage('hew', 'hew.lsp.serverPath', serverPathResult));
    }

    statusBar.show();

    // Register debug adapter
    const hewPath = findBinaryPath('debugger.hewPath', 'hew', context.extensionPath, outputChannel).path
        ?? findBinaryPath('formatterPath', 'hew', context.extensionPath, outputChannel).path;

    // Pass the hew compiler path to the debug session via environment variable
    if (hewPath) {
        process.env['HEW_COMPILER_PATH'] = hewPath;
    }

    context.subscriptions.push(
        vscode.debug.registerDebugAdapterDescriptorFactory(
            'hew',
            new HewDebugAdapterFactory()
        )
    );

    context.subscriptions.push(
        vscode.debug.registerDebugConfigurationProvider(
            'hew',
            new HewDebugConfigProvider()
        )
    );

    // Register Hew Actors tree view for debug panel
    const actorsProvider = new HewActorsProvider();
    context.subscriptions.push(
        vscode.window.registerTreeDataProvider('hewActors', actorsProvider)
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('hew.debug.breakOnReceive', (item: ActorTreeItem) => {
            const session = vscode.debug.activeDebugSession;
            if (session) {
                session.customRequest('hew/breakOnReceive', { actor: item.actorName });
            }
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('hew.debug.toggleRuntimeFrames', () => {
            const session = vscode.debug.activeDebugSession;
            if (session) {
                session.customRequest('hew/toggleRuntimeFrames');
            }
        })
    );
}

export function deactivate(): Thenable<void> | undefined {
    if (!client) {
        return undefined;
    }
    return client.stop();
}

function formatDocument(
    document: vscode.TextDocument,
    outputChannel: vscode.OutputChannel,
    extensionPath: string
): Thenable<vscode.TextEdit[]> {
    const hewPathResult = findBinaryPath('formatterPath', 'hew', extensionPath, outputChannel);
    const hewPath = hewPathResult.path;
    if (!hewPath) {
        vscode.window.showWarningMessage(
            getMissingBinaryMessage('hew', 'hew.formatterPath', hewPathResult)
        );
        return Promise.resolve([]);
    }

    return formatWithCompiler(hewPath, document.getText()).then(stdout => {
        const fullRange = new vscode.Range(
            document.positionAt(0),
            document.positionAt(document.getText().length)
        );
        return [vscode.TextEdit.replace(fullRange, stdout)];
    }, error => {
        outputChannel.appendLine(`hew fmt error: ${error.message}`);
        vscode.window.showErrorMessage(`hew fmt failed: ${error.message}`);
        return [];
    });
}

/**
 * Find a binary by checking: config setting → trusted workspace target/ dirs
 * (or explicit opt-in) → PATH → bundled extension sdk/bin/.
 */
function findBinaryPath(
    configKey: string,
    binaryName: string,
    extensionPath: string,
    outputChannel: vscode.OutputChannel
): BinaryLookupResult {
    const config = vscode.workspace.getConfiguration('hew');
    const result = discoverBinaryPath({
        configPath: config.get<string>(configKey)?.trim() || config.get<string>('lsp.serverPath'),
        binaryName,
        extensionPath,
        workspaceFolders: vscode.workspace.workspaceFolders?.map(folder => folder.uri.fsPath),
        isWorkspaceTrusted: vscode.workspace.isTrusted,
        allowUntrustedWorkspaceBinaries: config.get<boolean>('allowUntrustedWorkspaceBinaries', false),
        fileExists: candidatePath => fs.existsSync(candidatePath),
        findOnPath: candidateName => {
            const whichCmd = process.platform === 'win32' ? 'where' : 'which';
            try {
                execFileSync(whichCmd, [candidateName], { stdio: 'pipe' });
                return candidateName;
            } catch {
                return undefined;
            }
        },
    });

    reportBlockedWorkspaceBinaries(binaryName, result, outputChannel);
    return result;
}

function reportBlockedWorkspaceBinaries(
    binaryName: string,
    result: BinaryLookupResult,
    outputChannel: vscode.OutputChannel
): void {
    if (result.blockedWorkspaceCandidates.length === 0) {
        return;
    }

    const warningKey = `${binaryName}:${result.blockedWorkspaceCandidates.join('|')}`;
    if (blockedWorkspaceBinaryWarnings.has(warningKey)) {
        return;
    }

    blockedWorkspaceBinaryWarnings.add(warningKey);

    const message =
        `Skipping workspace-built ${binaryName} binaries because the workspace is untrusted. ` +
        `Trust the workspace or enable ${ALLOW_UNTRUSTED_WORKSPACE_BINARIES_SETTING} in user settings ` +
        'to allow binaries from target/release or target/debug.';

    outputChannel.appendLine(
        `${message} Skipped candidates: ${result.blockedWorkspaceCandidates.join(', ')}`
    );
    if (result.path) {
        vscode.window.showWarningMessage(message);
    }
}

function getMissingBinaryMessage(
    binaryName: string,
    configSetting: string,
    result: BinaryLookupResult
): string {
    if (result.blockedWorkspaceCandidates.length > 0) {
        return `${binaryName} not found. Workspace-built ${binaryName} binaries were ignored because the ` +
            `workspace is untrusted. Trust the workspace or enable ${ALLOW_UNTRUSTED_WORKSPACE_BINARIES_SETTING} ` +
            `in user settings, or set ${configSetting} to a trusted binary.`;
    }

    return `${binaryName} not found. Install the Hew SDK or set ${configSetting} to its bin/hew executable.`;
}

// ---------------------------------------------------------------------------
// Debug Adapter Factory
// ---------------------------------------------------------------------------

class HewDebugAdapterFactory implements vscode.DebugAdapterDescriptorFactory {
    createDebugAdapterDescriptor(
        _session: vscode.DebugSession,
        _executable: vscode.DebugAdapterExecutable | undefined
    ): vscode.ProviderResult<vscode.DebugAdapterDescriptor> {
        return new vscode.DebugAdapterInlineImplementation(new HewDebugSession() as any);
    }
}

// ---------------------------------------------------------------------------
// Debug Configuration Provider
// ---------------------------------------------------------------------------

class HewDebugConfigProvider implements vscode.DebugConfigurationProvider {
    resolveDebugConfiguration(
        _folder: vscode.WorkspaceFolder | undefined,
        config: vscode.DebugConfiguration,
        _token?: vscode.CancellationToken
    ): vscode.ProviderResult<vscode.DebugConfiguration> {
        // If no config provided (e.g. user pressed F5 with no launch.json),
        // provide a default if the active editor is a .hew file.
        if (!config.type && !config.request && !config.name) {
            const editor = vscode.window.activeTextEditor;
            if (editor && editor.document.languageId === 'hew') {
                config.type = 'hew';
                config.request = 'launch';
                config.name = 'Debug Hew Program';
                config.program = editor.document.uri.fsPath;
                config.stopOnEntry = false;
                config.debuggerBackend = 'auto';
            }
        }

        if (!config.program) {
            return vscode.window.showInformationMessage(
                'Cannot debug: no program specified'
            ).then(_ => undefined);
        }

        const backendCheck = checkBackendAvailability(
            (config.debuggerBackend ?? 'auto') as DebuggerBackendPreference
        );
        if (backendCheck.message) {
            return vscode.window.showErrorMessage(backendCheck.message).then(_ => undefined);
        }

        return config;
    }
}
