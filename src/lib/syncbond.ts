export const SYNCBOND_VERSION = "5.0.0" as const;

export type ResolutionState =
  | "known"
  | "unknown"
  | "pending"
  | "conflicted"
  | "unauthorized"
  | "unavailable";

export type ActorKind = "human" | "service" | "node" | "agent";

export type SyncEventType =
  | "objective.requested"
  | "objective.completed"
  | "world.observed"
  | "world.entity.changed"
  | "action.proposed"
  | "action.result"
  | "approval.requested"
  | "approval.resolved"
  | "experience.recorded"
  | "experiment.requested"
  | "experiment.result"
  | "node.status";

export interface ProvenanceRef {
  source: string;
  observed_at: string;
  confidence?: number | null;
  reference?: string | null;
}

export interface SyncEnvelope<T extends Record<string, unknown> = Record<string, unknown>> {
  protocol: "SYNCBOND";
  schema_version: typeof SYNCBOND_VERSION;
  event_id: string;
  correlation_id: string;
  actor_id: string;
  actor_kind: ActorKind;
  event_type: SyncEventType;
  source: string;
  created_at: string;
  resolution: ResolutionState;
  confidence?: number | null;
  provenance: ProvenanceRef[];
  payload: T;
}

export interface NodeStatusPayload extends Record<string, unknown> {
  node_id: string;
  component: "vault-zeta" | "scrappy-os" | "scrappy-forge" | "command-center";
  healthy: boolean | null;
  detail?: string;
  latency_ms?: number;
}

export function nodeStatusEnvelope(args: {
  correlationId: string;
  nodeId: string;
  component: NodeStatusPayload["component"];
  resolution: ResolutionState;
  healthy: boolean | null;
  detail?: string;
  latencyMs?: number;
}): SyncEnvelope<NodeStatusPayload> {
  return {
    protocol: "SYNCBOND",
    schema_version: SYNCBOND_VERSION,
    event_id: crypto.randomUUID(),
    correlation_id: args.correlationId,
    actor_id: "service:karnveer-command-center",
    actor_kind: "service",
    event_type: "node.status",
    source: "karnveer-command-center",
    created_at: new Date().toISOString(),
    resolution: args.resolution,
    confidence: args.resolution === "known" ? 1 : null,
    provenance: [],
    payload: {
      node_id: args.nodeId,
      component: args.component,
      healthy: args.healthy,
      detail: args.detail,
      latency_ms: args.latencyMs,
    },
  };
}
