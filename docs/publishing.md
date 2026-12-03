# Publishing to the Visual Studio Marketplace

The Release workflow uses [Marketplace Trusted Publishing](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#publish-with-github-actions-and-trusted-publishing).
`vsce publish --oidc` exchanges the GitHub Actions identity for a short-lived
Marketplace credential and uploads the four platform packages.

## One-time setup

1. In GitHub, open Settings → Environments → `vs-marketplace`. Set required
   reviewers and select the `main` branch and `v*` tag deployment rules.
2. In [publisher management](https://marketplace.visualstudio.com/manage/publishers/hew-lang),
   open Trusted Publishing and create a policy with these values.

   | Field | Value |
   | --- | --- |
   | Policy name | Hew release workflow |
   | Repository owner | `hew-lang` |
   | Repository | `vscode-hew` |
   | Workflow | `release.yml` |
   | Environment | `vs-marketplace` |

3. In GitHub Actions, run **Release** from `main` with mode `verify` and
   approve the `vs-marketplace` deployment. The check confirms that Marketplace
   accepts the workflow identity without uploading an extension.
4. Protect the `v*` release tags with a ruleset that restricts creation,
   updates and deletion to release administrators.
5. Run **Release** with mode `package` to test and stage all four VSIX files.

## Releasing

Bump the version in `package.json` and `package-lock.json`, update
`CHANGELOG.md` and merge the release commit. Push a matching `v<version>` tag
and approve the `vs-marketplace` deployment. The workflow bundles `linux-x64`,
`linux-arm64`, `darwin-arm64` and `win32-x64` before publishing. Verify the new
version on the [extension listing](https://marketplace.visualstudio.com/items?itemName=hew-lang.hew-lang).

To bundle a newer Hew SDK, update `hew-release.sha256` from the release's
`checksums.txt` for the platform archives.
