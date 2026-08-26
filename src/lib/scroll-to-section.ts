/**
 * Smooth-scrolls to a section by hash. Sections below the fold are lazily
 * mounted, so the target may not exist yet — we scroll toward the page end to
 * force the placeholder into view, then retry until the real node mounts.
 */
export function scrollToSection(hash: string) {
  const id = hash.replace("#", "");
  if (!id) return;

  const attempt = (tries: number) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, "", `#${id}`);
      }
      // Lazy content can shift layout after mounting; settle once more.
      if (tries < 6) window.setTimeout(() => attempt(tries + 1), 220);
      return;
    }
    if (tries === 0) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
    if (tries < 20) window.setTimeout(() => attempt(tries + 1), 120);
  };

  attempt(0);
}
