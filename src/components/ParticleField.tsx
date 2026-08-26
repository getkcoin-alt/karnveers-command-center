import { useEffect, useRef } from "react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

/** Canvas particle field + faint connecting network. Purely decorative. */
export function ParticleField({ density = 0.00009 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { ready, lowPower, reducedMotion, richEffects } = usePerfProfile();

  useEffect(() => {
    if (!ready) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Low-power devices get fewer particles, no link web, and a lower frame cap.
    const effDensity = lowPower ? density * 0.45 : density;
    const maxCount = lowPower ? 45 : 140;
    const minCount = lowPower ? 14 : 40;
    const drawLinks = richEffects;
    const frameInterval = lowPower ? 1000 / 30 : 0;

    let raf = 0;
    let last = 0;
    let paused = document.hidden;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2);

    type P = { x: number; y: number; vx: number; vy: number; r: number; hue: number };
    let parts: P[] = [];

    const hues = [225, 195, 285];

    const seed = () => {
      const count = Math.max(minCount, Math.min(maxCount, Math.floor(w * h * effDensity)));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.6 + 0.5,
        hue: hues[Math.floor(Math.random() * hues.length)],
      }));
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
        }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, 0.7)`;
        ctx.fill();

        if (!drawLinks) continue;
        for (let j = i + 1; j < parts.length; j++) {
          const q = parts[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 18000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `hsla(${p.hue}, 90%, 70%, ${0.14 * (1 - d2 / 18000)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (paused) return;
      if (frameInterval && t - last < frameInterval) return;
      last = t;
      render();
    };

    // Static devices (reduced motion): paint one frame, no rAF loop at all.
    resize();
    if (reducedMotion) {
      render();
    } else {
      raf = requestAnimationFrame(loop);
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        if (reducedMotion) render();
      }, 150);
    };
    const onVisibility = () => {
      paused = document.hidden;
    };

    // Pause when the hero scrolls out of view.
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            paused = document.hidden || !entries.some((e) => e.isIntersecting);
          })
        : null;
    io?.observe(canvas);

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      io?.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density, ready, lowPower, reducedMotion, richEffects]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
    />
  );
}
