# PANDORA'S MAGICKAL BOX

`node box.mjs --self-test` checks manifest registration and path traversal rejection. Import `PandoraBox` to register local extension manifests and resolve their paths. The registry validates metadata only; it does not evaluate plugin code or load remote extensions.

## Runtime requirements

- Node.js 20 or newer
- No third-party runtime dependencies

## Scope and safety

This repository starts with a small executable baseline. Integrations must be added behind explicit interfaces, validated inputs, least-privilege credentials, and reproducible tests. No secrets belong in source control.
