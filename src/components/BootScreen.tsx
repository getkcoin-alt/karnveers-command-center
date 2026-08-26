import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export const GLYPHS = ["🧬", "🕳️", "⚙️"] as const;

const LINES = [
  "Initializing...",
  "Loading Knowledge...",
  "Connecting Patterns...",
  "Building Possibilities...",
  "Welcome.",
];

/** Cinematic boot: glowing glyphs, then an AI boot log, then hands off the site. */
export function BootScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"glyphs" | "boot" | "out">("glyphs");
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onDone();
      return;
    }
    const t = setTimeout(() => setPhase("boot"), 2400);
    return () => clearTimeout(t);
  }, [onDone]);

  useEffect(() => {
    if (phase !== "boot") return;
    if (line >= LINES.length) {
      const t = setTimeout(() => setPhase("out"), 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setLine((n) => n + 1), line === 0 ? 250 : 520);
    return () => clearTimeout(t);
  }, [phase, line]);

  useEffect(() => {
    if (phase !== "out") return;
    const t = setTimeout(onDone, 900);
    return () => clearTimeout(t);
  }, [phase, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      animate={phase === "out" ? { opacity: 0, scale: 1.06, filter: "blur(14px)" } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="pointer-events-none absolute inset-0 grid-veil opacity-60" />
      <div className="flex items-center gap-6 sm:gap-10">
        {GLYPHS.map((g, i) => (
          <motion.span
            key={g}
            className="text-5xl sm:text-7xl"
            style={{ filter: "drop-shadow(0 0 22px oklch(0.7 0.17 240 / 70%))" }}
            initial={{ opacity: 0, y: 24, scale: 0.7, rotate: -12 }}
            animate={{
              opacity: 1,
              y: [0, -10, 0],
              scale: 1,
              rotate: 0,
            }}
            transition={{
              opacity: { duration: 0.6, delay: i * 0.28 },
              scale: { duration: 0.7, delay: i * 0.28, ease: [0.16, 1, 0.3, 1] },
              rotate: { duration: 0.7, delay: i * 0.28 },
              y: { duration: 3 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.28 },
            }}
          >
            {g}
          </motion.span>
        ))}
      </div>

      <div className="mt-12 h-40 w-[min(90vw,26rem)] font-mono text-sm">
        <AnimatePresence>
          {phase !== "glyphs" &&
            LINES.slice(0, line).map((l, i) => (
              <motion.p
                key={l}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className={
                  i === LINES.length - 1 ? "py-1 text-aurora font-semibold" : "py-1 text-muted-foreground"
                }
              >
                <span className="text-accent">›</span> {l}
              </motion.p>
            ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
