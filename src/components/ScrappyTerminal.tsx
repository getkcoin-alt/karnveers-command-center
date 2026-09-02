import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { PERSON } from "@/lib/site";

const STATUS = [
  { label: "Pattern Recognition", value: "Active" },
  { label: "Market Intelligence", value: "Online" },
  { label: "Opportunity Scanner", value: "Running..." },
];

const COMMANDS: Record<string, string[]> = {
  "/help": [
    "Available: /about /scrappy /projects /research /observe /patterns /vision",
    "           /startup /roadmap /lab /contact /resume /status /boot /clear",
    "Some commands are not listed. Keep looking.",
  ],
  "/about": [
    "Karnveer Singh — Tech startup helper, market researcher, AI systems builder.",
    "6+ years engineering automation, fintech and autonomous agents.",
  ],
  "/scrappy": [
    "Scrappy Singh — personal AI operating system.",
    "Long-term memory · pattern recognition · persona switching · Observation Mode.",
    "Not a public product.",
  ],
  "/projects": [
    "01 Scrappy Singh — active build",
    "02 EPN Labs — research initiative, raising funds",
    "03 AI Voice Companion — prototyping",
    "04 Autonomous Trading Agent — hibernating",
  ],
  "/research": [
    "Focus: agent memory, autonomous execution, market pattern discovery, HCI.",
  ],
  "/observe": [
    "Observation Mode engaged.",
    "Scanning for hidden opportunities, contradictions and missing information...",
  ],
  "/patterns": [
    "Pattern engine: markets → behaviour → timing → leverage.",
    "The rare skill is seeing patterns before everyone else.",
  ],
  "/vision": ["Building AI that thinks, remembers, and helps humans build faster."],
  "/startup": ["Open to consulting, AI collaborations, startup advisory and product architecture."],
  "/roadmap": [
    "Now  → Scrappy Singh memory core",
    "Next → EPN Labs funding + research charter",
    "Then → Voice companion public alpha",
  ],
  "/lab": ["EPN Labs — independent research lab. https://epnlabs.com"],
  "/contact": [
    `${PERSON.email} · ${PERSON.phones.map((phone) => phone.replace(/-/g, " ")).join(" · ")}`,
    "x.com/karrnveer · github.com/getkcoin-alt · Udaipur, Rajasthan",
  ],
  "/resume": ["Dossier available in the Resume section — download the PDF there."],
  "/status": ["Systems nominal. Memory warm. Coffee: critical."],
  "/boot": ["🧬 🕳️ ⚙️  rebooting persona kernel... done."],
  "/awaken_scrappy": ["◤ SCRAPPY ONLINE ◢ — persona kernel loaded, memory attached."],
  "/init_memory": ["Memory lattice initialized. Context threads: ∞."],
  "/enter_lab": ["Access granted. Welcome to EPN Labs. https://epnlabs.com"],
  "/pattern_scan": ["Scanning 14 signal streams... 3 anomalies flagged. Interesting."],
  "/observe_world": ["The world is louder than it is informative. Filtering..."],
  "/future": ["The future isn't predicted. It's engineered."],
  "/epnlabs": ["EPN Labs — funding tomorrow's research. Status: raising."],
};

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

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "/clear" || cmd === "clear") {
      setHistory([]);
      return;
    }
    const key = cmd.startsWith("/") ? cmd : `/${cmd}`;
    const out = COMMANDS[key] ?? [`command not found: ${cmd} — try /help`];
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
              {STATUS.map((s, i) => (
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
                run(typed);
                setTyped("");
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
