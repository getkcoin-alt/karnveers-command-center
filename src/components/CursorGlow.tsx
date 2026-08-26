import { useEffect, useRef, useState } from "react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

/** Soft cursor-following glow. Disabled on touch / low-power / reduced motion. */
export function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [enabled, setEnabled] = useState(false);
  const { ready, richEffects } = usePerfProfile();
  const raf = useRef(0);

  useEffect(() => {
    if (!ready || !richEffects) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    let next = { x: -500, y: -500 };
    const flush = () => {
      raf.current = 0;
      setPos(next);
    };
    const onMove = (e: MouseEvent) => {
      next = { x: e.clientX, y: e.clientY };
      if (!raf.current) raf.current = requestAnimationFrame(flush);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [ready, richEffects]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-[60] h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
      style={{
        left: 0,
        top: 0,
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        willChange: "transform",
        background:
          "radial-gradient(circle, oklch(0.65 0.19 258 / 22%), oklch(0.83 0.14 196 / 8%) 45%, transparent 70%)",
      }}
    />
  );
}
