import { useState } from "react";
import type { GodModeWebPluginRegister } from "@godmode/plugin-api";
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
  cn,
} from "@godmode/web-host";

type PulseView = {
  ok: boolean;
  status: number;
  at: string;
  href: string;
  detail?: string;
};

function PulsePage() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<PulseView | null>(null);

  async function runHealthPing() {
    setBusy(true);
    const at = new Date().toISOString();
    const href = typeof window !== "undefined" ? window.location.href : "";
    try {
      const res = await fetch("/api/health", { credentials: "include" });
      const text = await res.text();
      setResult({
        ok: res.ok,
        status: res.status,
        at,
        href,
        detail: text.slice(0, 240),
      });
    } catch (err) {
      setResult({
        ok: false,
        status: 0,
        at,
        href,
        detail: err instanceof Error ? err.message : "Ping failed",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={cn("mx-auto flex max-w-lg flex-col gap-6 p-6")}>
      <Card>
        <CardHeader>
          <CardTitle>Workspace Pulse</CardTitle>
          <CardDescription>
            Run a health ping for this workspace. Intelligence can also call the
            workspace_pulse_ping tool.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button type="button" onClick={() => void runHealthPing()} disabled={busy}>
            {busy ? "Pinging..." : "Run health ping"}
          </Button>
          {result ? (
            <Alert>
              <AlertTitle className="flex items-center gap-2">
                Last ping
                <Badge variant={result.ok ? "default" : "destructive"}>
                  {result.ok ? "ok" : "failed"}
                </Badge>
              </AlertTitle>
              <AlertDescription>
                HTTP {result.status} at {result.at}. Page: {result.href}
                {result.detail ? `. ${result.detail}` : ""}
              </AlertDescription>
            </Alert>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}

export const registerWeb: GodModeWebPluginRegister = (api) => {
  api.pageKinds.register([{ kind: "workspace-pulse", component: PulsePage }]);
};
