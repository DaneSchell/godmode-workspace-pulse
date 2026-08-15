// ../data/tenant-workspaces/0dc1ee0f-5b90-4150-b38d-8ab3c4708f18/gm-442-smoke-test/plugins/workspace-pulse/src/web.tsx
import { useState } from "react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  cn
} from "@godmode/web-host";
import { jsx, jsxs } from "react/jsx-runtime";
function PulsePage() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  async function runHealthPing() {
    setBusy(true);
    const at = (/* @__PURE__ */ new Date()).toISOString();
    const href = typeof window !== "undefined" ? window.location.href : "";
    try {
      const res = await fetch("/api/health", { credentials: "include" });
      const text = await res.text();
      setResult({
        ok: res.ok,
        status: res.status,
        at,
        href,
        detail: text.slice(0, 240)
      });
    } catch (err) {
      setResult({
        ok: false,
        status: 0,
        at,
        href,
        detail: err instanceof Error ? err.message : "Ping failed"
      });
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsx("div", { className: cn("mx-auto flex max-w-lg flex-col gap-6 p-6"), children: /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsxs(CardHeader, { children: [
      /* @__PURE__ */ jsx(CardTitle, { children: "Workspace Pulse" }),
      /* @__PURE__ */ jsx(CardDescription, { children: "Run a health ping for this workspace. Intelligence can also call the workspace_pulse_ping tool." })
    ] }),
    /* @__PURE__ */ jsxs(CardContent, { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsx(Button, { type: "button", onClick: () => void runHealthPing(), disabled: busy, children: busy ? "Pinging..." : "Run health ping" }),
      result ? /* @__PURE__ */ jsxs(Alert, { children: [
        /* @__PURE__ */ jsxs(AlertTitle, { className: "flex items-center gap-2", children: [
          "Last ping",
          /* @__PURE__ */ jsx(Badge, { variant: result.ok ? "default" : "destructive", children: result.ok ? "ok" : "failed" })
        ] }),
        /* @__PURE__ */ jsxs(AlertDescription, { children: [
          "HTTP ",
          result.status,
          " at ",
          result.at,
          ". Page: ",
          result.href,
          result.detail ? `. ${result.detail}` : ""
        ] })
      ] }) : null
    ] })
  ] }) });
}
var registerWeb = (api) => {
  api.pageKinds.register([{ kind: "workspace-pulse", component: PulsePage }]);
};
export {
  registerWeb
};
