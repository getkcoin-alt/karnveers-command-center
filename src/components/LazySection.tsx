import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mounts (and therefore downloads) its lazy children only when the section is
 * close to the viewport. Keeps the initial bundle + first paint light.
 */
export function LazySection({
  children,
  minHeight = 480,
  rootMargin = "400px",
}: {
  children: ReactNode;
  minHeight?: number;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible, rootMargin]);

  return (
    <div ref={ref} style={{ minHeight: visible ? undefined : minHeight }}>
      {visible ? <Suspense fallback={<SectionSkeleton />}>{children}</Suspense> : null}
    </div>
  );
}

function SectionSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-24" aria-hidden="true">
      <div className="h-4 w-28 animate-pulse rounded-full bg-muted/40" />
      <div className="mt-6 h-10 w-2/3 animate-pulse rounded-lg bg-muted/30" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="h-40 animate-pulse rounded-2xl bg-muted/20" />
        <div className="h-40 animate-pulse rounded-2xl bg-muted/20" />
      </div>
    </div>
  );
}
