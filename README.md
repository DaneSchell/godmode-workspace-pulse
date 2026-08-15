# Workspace Pulse

Tiny open-source GodMode plugin for the Marketplace Community catalog.

## Tool

`workspace_pulse_ping` returns `{ ok: true, pid, uptimeSec, tenantId, at }` for the plugin process.

The Pulse page Run health ping button checks workspace liveness and shows the result.

No personal data is stored or required.

## Seller verify

This repo includes `.github/workflows/plugin-verify.yml`. Push `main` or a `v*` tag so Marketplace intake CI can record `ciRunUrl`.
