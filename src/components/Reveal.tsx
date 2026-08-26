import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { usePerfProfile } from "@/hooks/use-perf-profile";

/** Scroll-triggered reveal wrapper. Drops blur + shortens travel on low-power devices. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const { lowPower, reducedMotion } = usePerfProfile();

  if (reducedMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  const offset = lowPower ? Math.min(y, 12) : y;

  return (
    <motion.div
      className={cn(className)}
      initial={
        lowPower ? { opacity: 0, y: offset } : { opacity: 0, y: offset, filter: "blur(8px)" }
      }
      whileInView={
        lowPower ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: lowPower ? 0.45 : 0.8,
        delay: lowPower ? Math.min(delay, 0.15) : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <span className="font-mono text-xs uppercase tracking-[0.35em] text-accent">{eyebrow}</span>
      <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </Reveal>
  );
}
