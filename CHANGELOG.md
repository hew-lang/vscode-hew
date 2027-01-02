# Change Log

## [1.16.0] - 2027-01-02

This is a pre-release with Hew 0.16.0-rc2.

### Changed

- Bundle Hew 0.16.0-rc2: see its [release notes](https://github.com/hew-lang/hew/blob/v0.16.0-rc2/docs/releases/v0.16.0-rc2.md). Programs written for 0.15.0 may need changes, which the [migration guide](https://github.com/hew-lang/hew/blob/v0.16.0-rc2/BREAKING.md) lists.

## [1.15.4] - 2027-01-02

### Changed

- Bundle Hew 0.15.1, which fixes compiler errors on closures, arrays and enum cases, and how programs and supervised actors end: see its [release notes](https://github.com/hew-lang/hew/blob/v0.15.1/docs/releases/v0.15.1.md).

## [1.15.3] - 2027-01-01

The first stable version with Hew 0.15.0. It contains everything listed under 1.15.0, 1.15.1 and 1.15.2, which were pre-releases.

### Changed

- Bundle Hew 0.15.0: see its [release notes](https://github.com/hew-lang/hew/blob/v0.15.0/docs/releases/v0.15.0.md). Programs written for 0.14.0 may need changes, which the [migration guide](https://github.com/hew-lang/hew/blob/v0.15.0/BREAKING.md#hew-0150) lists.

## [1.15.2] - 2027-01-01

This is a pre-release with Hew 0.15.0-rc8.

### Changed

- Bundle Hew 0.15.0-rc8. It fixes actors with a memory limit, and makes constants compute the values that a running program does: see its [release notes](https://github.com/hew-lang/hew/blob/v0.15.0-rc8/docs/releases/v0.15.0-rc8.md).

## [1.15.1] - 2027-01-01

This is a pre-release with Hew 0.15.0-rc7.

### Added

- **Hew: Restart Language Server**, also on the status bar item. The server restarts by itself when its path or package path changes.
- Enter continues a `///` or `//!` documentation comment.

### Changed

- Bundle Hew 0.15.0-rc7. It fixes supervisor faults and checks certificates and package signatures more strictly: see its [release notes](https://github.com/hew-lang/hew/blob/v0.15.0-rc7/docs/releases/v0.15.0-rc7.md).
- Formatting a file with syntax errors leaves a note in the status bar instead of an error message, so format on save stays quiet while you type.

## [1.15.0] - 2026-12-31

This is a pre-release with Hew 0.15.0-rc5. Choose **Switch to Pre-Release Version** in VS Code to get it.

### Added

- The `hew.inlayHints.costs` setting shows the copies, retains, releases and closes the compiler inserts on each line.

### Changed

- Bundle the Hew 0.15.0 compiler and language server for Linux x64 and arm64, macOS arm64 and Windows x64. Programs written for 0.14.0 may need changes: see the [Hew 0.15.0 migration guide](https://github.com/hew-lang/hew/blob/v0.15.0-rc5/BREAKING.md#hew-0150).
- Highlight the 0.15.0 syntax: `with` metadata scopes and the `nowait` and `send` callable capabilities. Keywords Hew has retired, such as `race`, are marked as removed.

### Fixed

- Comments that start with four or more slashes are coloured as plain comments, not documentation.

## [1.14.0] - 2026-12-15

### Changed

- Bundle the Hew 0.14.0 compiler and language server for Linux x64 and arm64, macOS arm64 and Windows x64.

## [1.13.0] - 2026-12-13

### Changed

- Bundle Hew 0.13.1 for Linux x64 and arm64, macOS arm64 and Windows x64.
- Highlight actor interfaces, their composed contracts and receive signatures.
- Check editor fixtures with the bundled compiler, including the diagnostic codes for type mismatches, undefined variables and incomplete matches.

## [1.12.0] - 2026-12-08

### Changed

- Bundle Hew v0.12.0 for Linux x64 and arm64, macOS arm64, and Windows x64.
- Generate TextMate syntax highlighting from the compiler's syntax data, including range patterns, wrapping operators and contextual keywords.
- Colour identifiers from type-checker resolutions, including type parameters, variant patterns and spawn targets. Semantic highlighting remains available across syntax errors.
- Untyped integer arithmetic in a float context now uses floating point. Temporaries end with their statement, and deferred writes from `var self` methods reach the caller. See the [Hew 0.12.0 migration guide](https://github.com/hew-lang/hew/releases/tag/v0.12.0) for the full list of changes.

## [1.11.3] - 2026-12-02

### Changed

- Bundle Hew v0.11.3 for Linux x64 and arm64, macOS arm64, and Windows x64.
- Signature help for `shutdown` shows the optional `within: duration` and `code: i64` parameters. Compiler diagnostics show where a numeric literal exceeds the type selected by its use.
- Workspace symbol search finds unsaved files even when their parent directory has yet to be created or the workspace path uses a filesystem alias.

## [1.11.2] - 2026-11-23

### Changed

- Bundle Hew v0.11.2 for Linux x64 and arm64, macOS arm64, and Windows x64:
  - Support module-private record fields in the compiler, LSP completions, hover documentation, and semantic tokens.
  - Colour contextual failure syntax (`fails` and `return error`) accurately in semantic highlighting and end import folding spans at their semicolon.
  - Preserve source grouping, macro input, and comments in `hew fmt`, and reuse document line offsets and source snapshots in the language server.
  - Retire the top-level `hew compile` and `hew playground verify` CLI aliases in favour of `hew build`, `hew tool compile`, and `hew tool playground-verify`.
  - Update `std.cache.Cache` with private fields (`capacity()`, `ttl()`, `set_limits(capacity, ttl)`), `touch(key)`, and `.Lru` eviction, alongside faster native release builds and runtime fixes.

## [1.11.1] - 2026-11-21

### Fixed

- Start the Hew language server with its default stdio transport and show each diagnostic once.
- Keep test failure diagnostics tied to the current source and underline the assertion that failed.

### Changed

- Bundle Hew v0.11.1 for Linux x64 and arm64, macOS arm64, and Windows x64.

## [1.11.0] - 2026-11-12

### Changed
- Bundle Hew v0.11.0 for Linux x64/arm64, macOS arm64 and Windows x64.

## [1.10.0] - 2026-11-11

### Added
- Prepare and activate Hew source against an authenticated live node, with diagnostics and navigation for generated service imports. This experimental workflow requires the matching live SDK.

### Changed
- Bundle Hew v0.10.0 for Linux x64/arm64, macOS arm64 and Windows x64.

## [1.8.0] - 2026-10-23

### Added
- Expand a selected macro or the complete file into a read-only Hew document, with diagnostics and navigation back to its source.
- Run macro-generated tests through the existing test explorer.

### Changed
- Bundle Hew v0.8.0 with inferred closures, default arguments, exact time units and owned semaphore leases.

## [1.7.7] - 2026-10-22

### Changed
- Update the bundled Hew SDK to v0.7.1 so native WebSocket writes respect cancellation and deadlines.

## [1.7.6] - 2026-10-22

### Changed
- Updates the bundled Hew SDK to v0.7.0 on Linux x64/arm64, macOS arm64, and Windows x64.

## [1.7.5] - 2026-10-21

### Changed
- Updates the bundled Hew SDK to v0.6.4 on Linux x64/arm64, macOS arm64, and Windows x64.

## [1.7.4] - 2026-10-21

### Changed
- Updates the bundled Hew SDK to v0.6.3 on Linux x64/arm64, macOS arm64, and Windows x64.
- Highlights hierarchical and parallel machines, history targets, final states, completion and eventless transitions.

## [1.7.3] - 2026-10-20

### Changed
- Updates the bundled Hew SDK to v0.6.2 on Linux x64/arm64, macOS arm64, and Windows x64.

## [1.7.2] - 2026-10-17

### Changed
- Bundles Hew v0.6.1 (`hew-lsp` and its matching standard library) on all five supported platforms.
- Highlights generic closures and quantified callable types, including bounds and callable qualifiers.

## [1.7.1] - 2026-10-14

### Changed
- Bundles Hew v0.6.0 (`hew-lsp` and the matching standard library) on all five supported platforms.

## [1.7.0] - 2026-10-02

### Added
- Highlighting for `fails` clauses and `return error`.

### Changed
- Grammar and fixtures synced to the v0.6.0-rc5 surface.
- Bundles Hew v0.6.0-rc7 (`hew-lsp` and the standard library).

## [1.6.0] - 2026-09-30

### Added
- Test explorer: discovers `#[test]` functions through `hew-lsp`, runs them with `hew test`, shows assertion diffs and failure diagnostics, and reruns a failure with its seed.
- Callable guarantee words (including `suspends`) and the `??` operator are highlighted.

### Changed
- Bundled `hew-lsp` updated to Hew v0.6.0-rc4, with the rc4 standard library.
- Grammar and fixtures synced to the v0.6.0-rc4 surface: dotted variant expressions and `;` separators.

### Removed
- `await_restart` and `brutal_kill` now scope as `invalid.removed.hew`; rc4 retired both.

## [1.5.1] - 2026-08-27

### Changed
- Bundled `hew-lsp` updated to Hew v0.6.0-rc2 for Linux x64/arm64, macOS arm64, and Windows x64.
- Release packaging now uses the rc2 binaries produced by the Hew release workflow.

## [1.5.0] - 2026-07-06

### Added
- `await_restart` added to `keyword.control.hew`
- `LocalPid`, `RemotePid`, and `LambdaPid` added to `storage.type.concurrency.hew`
- `instant` added to `storage.type.primitive.hew`

### Removed
- `wire` removed from `keyword.wire.hew`; legacy `wire type` / `wire enum` declaration pattern removed
- `struct` removed from `keyword.declaration.hew`; legacy `struct` declaration pattern removed
- `ActorRef` removed from `storage.type.concurrency.hew`

### Fixed
- `cooperate` moved from `keyword.control.hew` to `invalid.removed.hew`
- Shift operators now match longest-first so `<<`, `>>`, `<<=`, and `>>=` keep their bitwise/compound-assignment scopes instead of splitting into comparison tokens
- Bare `^` now scopes as `keyword.operator.bitwise.xor.hew`; wrapping arithmetic operators `&+`, `&-`, and `&*` now scope as single `keyword.operator.wrapping.hew` tokens
- Removed regex-match operators `=~` and `!~` now scope as `invalid.removed.hew`
- README and grammar tests updated for `#[wire]` declarations and the v0.6 surface

### Changed
- Grammar synced to the Hew v0.6 surface

## [1.4.0] - 2026-06-10

### Added
- `machine` keyword family fully covered: `entry`, `exit`, `emit` added to `keyword.control.machine.hew` (previously only `event`, `machine`, `on`, `state`, `when`)
- Machine contextual identifiers: `events`, `emits`, `reenter` added to `variable.language.contextual.hew`
- Supervisor contextual identifiers: `intensity`, `within`, `shutdown`, `infinity`, `wired_to` added to `variable.language.contextual.hew`
- `record` and `mut` added to `keyword.declaration.hew` (canonical v0.5 declaration keywords)
- `is` added to `keyword.other.hew`
- `fork` added to `keyword.actor.hew`
- `brutal_kill`, `pool`, `simple_one_for_one` added to `constant.language.strategy.hew`
- New grammar test file `tests/grammar/machine.test.hew` covering `machine`, `state`, `events {}`, `emits {}`, `on ... =>`, `entry`, `exit`, `emit`, `reenter`

### Removed
- `terminate` removed from `keyword.actor.hew` (not a v0.5 keyword)
- `pure` removed from `keyword.other.hew` (not a v0.5 keyword); `pure fn` patterns removed from function-definition capture groups
- `ActorStream` removed from `storage.type.generic.hew` (dropped in v0.5)
- `max_restarts`, `window` removed from `variable.language.contextual.hew` (superseded by `intensity`/`within`)

### Fixed
- Grammar sync (`tools/generate-tmgrammar.mjs`) updated: `terminate` dropped from hardcoded actor map; `fork`, `brutal_kill`, `pool`, `simple_one_for_one` now assigned to scopes so the coverage checker passes cleanly
- `test/fixtures/machines_duration.hew` rewritten to v0.5 syntax: `=>` routing arrow, `events {}` block header
- README keyword table updated to reflect v0.5 surface

### Changed
- Grammar synced to `syntax-data.json v0.10.0-pre`

## [1.3.0] - 2026-05-01

### Added
- `terminate` keyword in actor scope (`keyword.actor.hew`)
- `HashSet` to generic collection types (`storage.type.generic.hew`)
- Logical operators `&&` and `||` (`keyword.operator.logical.hew`)
- Char literal pattern `'x'` (`string.quoted.single.char.hew`)
- Byte string literal pattern `b"..."` (`string.quoted.byte.hew`)

### Fixed
- Generator (`tools/generate-tmgrammar.mjs`) now preserves `terminate` in actor keyword scope
- Removed `list` from wire keywords (dropped from the wire annotation language)

### Changed
- README: removed stale `launch`, `cancel`, `and`, `or` references; updated feature list

## [1.2.0] - 2026-03-16

### Added
- State machine keywords: `machine`, `state`, `event`, `on`, `when` (scope: `keyword.control.machine.hew`)
- `this` keyword in actor scope (`keyword.actor.hew`)
- `indirect` keyword in declaration scope
- `foreign` keyword in reserved scope
- Bundled hew-lsp v0.2.0 for all platforms (linux-x64, linux-arm64, darwin-x64, darwin-arm64, win32-x64)

### Fixed
- Removed stale keywords from grammar: `isolated`, `and`, `or`
- Removed stale keywords from grammar sync tool
- Grammar fully aligned with Hew compiler v0.2.0 syntax-data.json

### Changed
- Grammar sync now uses compiler's `syntax-data.json` v0.9.0 as canonical source

## [1.1.1] - 2026-03-04

### Changed
- Bumped bundled hew-lsp to v0.1.7

## [1.1.0] - 2026-03-04

### Added
- Interactive debugging via Debug Adapter Protocol (DAP) with GDB/LLDB MI backends
- Hew Actors tree view panel in debug sidebar
- "Break on Receive" context menu command for actor debugging
- "Toggle Runtime Frames" command to filter internal frames from call stack
- Debug configuration snippets and auto-launch for `.hew` files
- CI test workflow for PR and push

## [1.0.1] - 2026-02-26

### Added
- Bundled hew-lsp binary in platform-specific extension packages (`tools/package-all.sh`)
- Cross-compile support for linux-x64, linux-arm64, darwin-x64, darwin-arm64, win32-x64

### Fixed
- Cross-compile linker configuration for aarch64-linux-gnu

## [1.0.0] - 2026-02-23

### Added
- TextMate grammar generator (`tools/generate-tmgrammar.mjs`) auto-syncs from compiler syntax-data.json
- Inner doc comment (`//!`) highlighting

### Changed
- Grammar updated to match Hew v0.9.0 syntax
- Removed stale `struct` declaration pattern (Hew uses `type` keyword)

## [0.2.1] - 2026-02-20

### Added
- `defer` keyword syntax highlighting

### Changed
- Aligned extension with latest Hew LSP

## [0.2.0] - 2026-02-16

### Fixed
- Grammar now aligned with Hew language spec v0.6.3
- Added missing keywords: `catch`, `package`, `list`
- Removed stale keywords: `isolated`, `children`, `max_restarts`, `window`
- Removed `&&`/`||` operator patterns (removed from language in v0.6.0)
- Moved `await`, `scope`, `launch`, `cancel` to control flow scope
- Removed `Node`, `Sender`, `Receiver` from concurrency types (not in spec)
- Added `AsyncIterator`, `IntoIterator` to built-in trait types
- Added `None` as a language constant
- Reordered grammar patterns so composite rules (`fn name`, `impl Trait for Type`) match correctly
- Split function-definitions and function-calls so keywords like `if(` are not highlighted as function calls
- Fixed `receive fn` pattern ordering (`receive fn name` now matches before `receive name(`)
- Fixed `gen fn` scope from `keyword.actor` to `keyword.declaration`
- Fixed `findServerPath()` to verify `hew-lsp` exists on PATH before using it
- Added error handling for LSP client startup failures
- Status bar now reflects actual server state (running/stopped/error)
- Fixed formatter to read from editor buffer (stdin) instead of disk file
- Fixed cross-platform binary lookup (`where` on Windows, `which` on Unix)
- Unified `findServerPath` and `findHewPath` into consistent `findBinaryPath` helper
- State change listener now registered before LSP client starts

### Added
- Dedicated output channel for LSP debugging
- Support for untitled (unsaved) `.hew` files in LSP
- Document formatting support via `hew fmt`
- Extension icons (light and dark themes)
- esbuild-based minified production builds
- Windows platform support (`.exe` suffix, `where` command)
- `onEnterRules` for auto-indentation after `{`

### Changed
- License changed to Apache-2.0 only (was dual MIT/Apache-2.0)
- Bundled with esbuild for smaller package size (~107KB VSIX)
- Upgraded `@vscode/vsce` to v3.7.1

### Removed
- Unnecessary file system watcher (server does not use `didChangeWatchedFiles`)
- Redundant `vscode-languageserver-protocol` direct dependency
- Redundant `activationEvents` (inferred from `documentSelector`)

## [0.1.0] - 2026-02-12

### Added
- Initial release
- Full syntax highlighting for Hew v0.2
- Actor declarations (`actor`, `isolated actor`, `receive fn`, `init`)
- Supervisor trees (`supervisor`, `child`, `restart`, `budget`, `strategy`)
- Structured concurrency (`scope`, `spawn`, `await`)
- Wire types (`wire struct`, `wire enum`, field tags)
- Traits and generics (`trait`, `impl`, type parameters)
- Pattern matching (`match`, `=>`)
- Closures (`|args| expr`)
- All built-in types and numeric literals
- String variants (regular, raw, interpolated)
- Duration literals
- Comments (line, block, doc)
- Language configuration (brackets, auto-closing, folding, indentation)
