# What CI runs. Run it before pushing.
.PHONY: preflight
preflight:
	npm ci --no-audit --no-fund
	npm run test:grammar
	npx vitest run
	npm run build
	npx vsce package --out "$${TMPDIR:-/tmp}/hew-lang.vsix"
