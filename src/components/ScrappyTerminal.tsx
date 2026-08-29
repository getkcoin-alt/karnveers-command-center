import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { NodeStatusPayload, SyncEnvelope } from "@/lib/syncbond";

const ARCHITECTURE = [
  { label: "Protocol", value: "SYNCBOND v5" },
  { label: "Role", value: "Human governance / read model" },
  { label: "Telemetry", value: "use /status" },
];

const COMMANDS: Record<string, string[]> = {
  "/help": [
    "Available: /about /scrappy /projects /research /observe /patterns /vision",
    "           /startup /roadmap /lab /contact /resume /status /boot /clear",
    "/status reads live SYNCBOND node telemetry; unknown stays unknown.",
    "Some commands are not listed. Keep looking.",
  ],
  "/about": [
    "Karnveer Singh — Tech startup helper, market researcher, AI systems builder.",
    "6+ years engineering automation, fintech and autonomous agents.",
  ],
  "/scrappy": [
    "Scrappy Singh — continuity architecture, not a single model process.",
    "Vault Zeta = continuity · Scrappy OS = execution · Forge = evolution.",
  ],
  "/projects": [
    "01 Scrappy OS — machine control plane",
    "02 Vault Zeta — identity, memory and continuity",
    "03 Scrappy Forge — bounded coding/evolution engine",
    "04 Command Center — human governance/read model",
  ],
  "/research": [
    "Focus: agent memory, world models, verifiable execution, multimodal HCI and Neural Canopy research.",
  ],
  "/observe": [
    "Observation Mode engaged.",
    "Rule: evidence, provenance and uncertainty before conclusions.",
  ],
  "/patterns": [
    "Pattern engine: observations → relationships → hypotheses → verification.",
    "Unverified patterns remain hypotheses, not truth.",
  ],
  "/vision": [
    "Build intelligence that remembers, understands changing state, acts through scoped tools, verifies outcomes and learns.",
  ],
  "/startup": ["Open to consulting, AI collaborations, startup advisory and product architecture."],
  "/roadmap": [
    "Now  → SYNCBOND v5 + cross-system contracts",
    "Next → Vault Objective → Scrappy OS → verified Experience",
    "Then → Omni-City v0 machine-readable simulation benchmark",
  ],
  "/lab": ["EPN Labs — independent research lab. https://epnlabs.com"],
  "/contact": [
    "kssonigara@gmail.com · +91 73000 03101",
    "x.com/karrnveer · github.com/getkcoin-alt · Udaipur, Rajasthan",
  ],
  "/resume": ["Dossier available in the Resume section — download the PDF there."],
  "/boot": ["🧬 🕳️ ⚙️  interface reset complete. Continuity state is owned outside this UI."],
  "/awaken_scrappy": ["◤ SCRAPPY INTERFACE ONLINE ◢ — use /status for evidence-backed node state."],
  "/init_memory": ["Memory is owned by Vault Zeta; this UI does not fabricate memory state."],
  "/enter_lab": ["Access granted. Welcome to EPN Labs. https://epnlabs.com"],
  "/pattern_scan": [
    "Pattern scan requires connected evidence sources; no synthetic anomaly count emitted.",
  ],
  "/observe_world": [
    "World Model rule: observations carry source, freshness, confidence and provenance.",
  ],
  "/future": ["The future isn't predicted. It's engineered — and benchmarked."],
  "/epnlabs": ["EPN Labs — research and experimentation layer."],
};

type StatusResponse = {
  protocol: "SYNCBOND";
  schema_version: string;
  correlation_id: string;
  nodes: SyncEnvelope<NodeStatusPayload>[];
};

function formatNode(node: SyncEnvelope<NodeStatusPayload>): string {
  const { payload, resolution } = node;
  const state =
    resolution === "known"
      ? payload.healthy === true
        ? "HEALTHY"
        : payload.healthy === false
          ? "UNHEALTHY"
          : "UNKNOWN"
      : resolution.toUpperCase();
  const latency = typeof payload.latency_ms === "number" ? ` · ${payload.latency_ms}ms` : "";
  const detail = payload.detail ? ` · ${payload.detail}` : "";
  return `${payload.component.padEnd(14)} ${state}${latency}${detail}`;
}

async function readLiveStatus(): Promise<string[]> {
  try {
    const response = await fetch("/scrappy-status.json", {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) {
      return [`status read failed: HTTP ${response.status} — no health claim made`];
    }
    const body = (await response.json()) as StatusResponse;
    if (body.protocol !== "SYNCBOND" || !Array.isArray(body.nodes)) {
      return ["status response failed contract validation — no health claim made"];
    }
    return [
      `SYNCBOND ${body.schema_version} · correlation ${body.correlation_id}`,
      ...body.nodes.map(formatNode),
    ];
  } catch {
    return ["status endpoint unavailable — no health claim made"];
  }
}

/** Hidden easter-egg interface unlocked by clicking the glyph cluster five times. */
export function ScrappyTerminal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [typed, setTyped] = useState("");
  const [history, setHistory] = useState<{ cmd: string; out: string[] }[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [history]);

  const run = async (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "/clear" || cmd === "clear") {
      setHistory([]);
      return;
    }
    const key = cmd.startsWith("/") ? cmd : `/${cmd}`;
    const out =
      key === "/status"
        ? await readLiveStatus()
        : (COMMANDS[key] ?? [`command not found: ${cmd} — try /help`]);
    setHistory((h) => [...h, { cmd, out }]);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background/80 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Scrappy Terminal"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass neon-border w-full max-w-2xl rounded-2xl p-6 font-mono text-sm shadow-[var(--shadow-elevated)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-accent">Scrappy Terminal</p>
              <button
                onClick={onClose}
                aria-label="Close terminal"
                className="rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              {ARCHITECTURE.map((s, i) => (
                <motion.p
                  key={s.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 * i + 0.2 }}
                  className="flex flex-wrap items-center gap-2 text-muted-foreground"
                >
                  <span className="text-accent">›</span> {s.label}:
                  <span className="text-aurora font-semibold">{s.value}</span>
                </motion.p>
              ))}
            </div>

            <div
              ref={logRef}
              className="mt-5 max-h-56 space-y-3 overflow-y-auto pr-1 text-xs leading-relaxed"
            >
              {history.length === 0 ? (
                <p className="text-muted-foreground/70">type /help to list commands</p>
              ) : null}
              {history.map((h, i) => (
                <div key={`${h.cmd}-${i}`}>
                  <p className="text-accent">scrappy@karnveer:~$ {h.cmd}</p>
                  {h.out.map((line, j) => (
                    <p key={j} className="whitespace-pre-wrap text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const command = typed;
                setTyped("");
                void run(command);
              }}
              className="mt-6 flex items-center gap-2 border-t border-border pt-4"
            >
              <span className="text-accent">scrappy@karnveer:~$</span>
              <input
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                aria-label="Terminal command input"
                className="flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/60"
                placeholder="type a command"
                autoFocus
              />
              <span className="inline-block h-4 w-2 animate-blink bg-accent" />
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
