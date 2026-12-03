/**
 * Scrolls to a section of the current page by id, waiting for it if it loads late.
 * Returns a function that cancels the scroll.
 */
export const scrollToSection = (id: string) => {
  const timers: number[] = [];
  let tries = 0;
  const go = () => {
    const el = document.getElementById(id);
    if (!el) {
      if (tries++ < 50) timers.push(window.setTimeout(go, 100));
      return;
    }
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    el.scrollIntoView({ behavior, block: "start" });
    // Sections above may still grow as their images load; settle once more.
    timers.push(window.setTimeout(() => el.scrollIntoView({ behavior, block: "start" }), 900));
  };
  timers.push(window.setTimeout(go, 60));
  return () => timers.forEach(clearTimeout);
};
