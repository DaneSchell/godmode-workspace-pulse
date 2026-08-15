// ../data/tenant-workspaces/0dc1ee0f-5b90-4150-b38d-8ab3c4708f18/gm-442-smoke-test/plugins/workspace-pulse/src/bridge.ts
function pulseResult(tenantId) {
  return {
    ok: true,
    plugin: "workspace-pulse",
    pid: process.pid,
    uptimeSec: Math.round(process.uptime()),
    tenantId: tenantId ?? null,
    at: (/* @__PURE__ */ new Date()).toISOString()
  };
}
var register = (api) => {
  const deptId = "workspace-pulse";
  const divisionId = "workspace-pulse-health";
  const pageId = "workspace-pulse-pulse";
  api.hooks.on("tenant:install", async ({ tenantId, host }) => {
    const db = host.getTenantDb(tenantId);
    db.prepare(
      `INSERT OR IGNORE INTO structure_nodes
         (id, parent_id, label, icon, segment, kind, right_sidebar, agent_id, built_in, sort_order, tabs_json)
       VALUES (?, NULL, ?, 'activity', ?, 'placeholder', NULL, NULL, 0, 40, NULL)`
    ).run(deptId, "Workspace Pulse", "workspace-pulse");
    db.prepare(
      `INSERT OR IGNORE INTO structure_nodes
         (id, parent_id, label, icon, segment, kind, right_sidebar, agent_id, built_in, sort_order, tabs_json)
       VALUES (?, ?, ?, 'heart-pulse', ?, 'placeholder', NULL, NULL, 0, 0, NULL)`
    ).run(divisionId, deptId, "Health", "health");
    db.prepare(
      `INSERT OR IGNORE INTO structure_nodes
         (id, parent_id, label, icon, segment, kind, right_sidebar, agent_id, built_in, sort_order, tabs_json)
       VALUES (?, ?, ?, 'activity', ?, 'workspace-pulse', NULL, NULL, 0, 0, NULL)`
    ).run(pageId, divisionId, "Pulse", "pulse");
  });
  api.tools.register([
    {
      name: "workspace_pulse_ping",
      description: "Health ping for Workspace Pulse. Returns ok, process.pid, uptime, and a timestamp for the current tenant.",
      parameters: {
        type: "object",
        properties: {}
      },
      handler: async (_args = {}, ctx = {}) => {
        return pulseResult(ctx.tenantId);
      }
    }
  ]);
};
export {
  register
};
