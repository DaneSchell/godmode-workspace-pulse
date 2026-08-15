import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync("godmode.plugin.json", "utf8"));
if (manifest.id !== "workspace-pulse") {
  throw new Error(`unexpected manifest.id: ${manifest.id}`);
}
if (manifest.name !== "Workspace Pulse") {
  throw new Error(`unexpected manifest.name: ${manifest.name}`);
}
if (!manifest.capabilities?.tools?.includes("workspace_pulse_ping")) {
  throw new Error("capabilities.tools must include workspace_pulse_ping");
}
if (manifest.kernelApiVersion !== 1) {
  throw new Error("kernelApiVersion must be 1");
}
console.log(`ok ${manifest.id}@${manifest.version}`);
