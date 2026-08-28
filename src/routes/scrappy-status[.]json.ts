import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import {
  SYNCBOND_VERSION,
  nodeStatusEnvelope,
  type NodeStatusPayload,
  type SyncEnvelope,
} from "@/lib/syncbond";

interface ProbeConfig {
  nodeId: string;
  component: NodeStatusPayload["component"];
  url?: string;
  token?: string;
}

async function probe(
  config: ProbeConfig,
  correlationId: string,
): Promise<SyncEnvelope<NodeStatusPayload>> {
  if (!config.url) {
    return nodeStatusEnvelope({
      correlationId,
      nodeId: config.nodeId,
      component: config.component,
      resolution: "unknown",
      healthy: null,
      detail: "health endpoint is not configured",
    });
  }

  const started = performance.now();
  try {
    const headers = new Headers({ Accept: "application/json" });
    if (config.token) headers.set("Authorization", `Bearer ${config.token}`);

    const response = await fetch(config.url, {
      method: "GET",
      headers,
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });

    return nodeStatusEnvelope({
      correlationId,
      nodeId: config.nodeId,
      component: config.component,
      resolution: "known",
      healthy: response.ok,
      detail: `health probe returned HTTP ${response.status}`,
      latencyMs: Math.round(performance.now() - started),
    });
  } catch {
    return nodeStatusEnvelope({
      correlationId,
      nodeId: config.nodeId,
      component: config.component,
      resolution: "unavailable",
      healthy: null,
      detail: "health probe could not reach the configured endpoint",
      latencyMs: Math.round(performance.now() - started),
    });
  }
}

export const Route = createFileRoute("/scrappy-status.json")({
  server: {
    handlers: {
      GET: async () => {
        const correlationId = crypto.randomUUID();
        const nodes = await Promise.all([
          probe(
            {
              nodeId: "vault-zeta",
              component: "vault-zeta",
              url: process.env.KCC_VAULT_HEALTH_URL,
              token: process.env.KCC_VAULT_TOKEN,
            },
            correlationId,
          ),
          probe(
            {
              nodeId: "scrappy-os",
              component: "scrappy-os",
              url: process.env.KCC_SCRAPPY_OS_HEALTH_URL,
              token: process.env.KCC_SCRAPPY_OS_TOKEN,
            },
            correlationId,
          ),
          probe(
            {
              nodeId: "scrappy-forge",
              component: "scrappy-forge",
              url: process.env.KCC_FORGE_HEALTH_URL,
              token: process.env.KCC_FORGE_TOKEN,
            },
            correlationId,
          ),
          Promise.resolve(
            nodeStatusEnvelope({
              correlationId,
              nodeId: "karnveer-command-center",
              component: "command-center",
              resolution: "known",
              healthy: true,
              detail: "status route is serving",
            }),
          ),
        ]);

        return Response.json(
          {
            protocol: "SYNCBOND",
            schema_version: SYNCBOND_VERSION,
            correlation_id: correlationId,
            nodes,
          },
          {
            headers: {
              "Cache-Control": "no-store",
              "Access-Control-Allow-Origin": "*",
            },
          },
        );
      },
    },
  },
});
