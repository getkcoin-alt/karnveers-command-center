import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/scroll-to-section";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
  strength?: number;
  ariaLabel?: string;
};

/** Button with magnetic hover physics. Renders an anchor when href is set. */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  strength = 0.35,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * strength);
    my.set((e.clientY - (r.top + r.height / 2)) * strength);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground shadow-[var(--shadow-glow)] hover:bg-accent hover:text-accent-foreground"
      : "glass text-foreground hover:border-accent/50";

  const inner = (
    <motion.div ref={ref} style={{ x, y }} onMouseMove={onMove} onMouseLeave={reset} className="inline-flex">
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          onClick={(e) => {
            if (href.startsWith("#")) {
              e.preventDefault();
              scrollToSection(href);
            }
            onClick?.();
          }}
          className={cn(base, styles, className)}
        >
          {children}
        </a>
      ) : (
        <button type="button" onClick={onClick} aria-label={ariaLabel} className={cn(base, styles, className)}>
          {children}
        </button>
      )}
    </motion.div>
  );

  return inner;
}
