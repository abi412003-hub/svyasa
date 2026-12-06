import { useEffect, useState } from "react";
import { useReducedMotion, type Variants } from "framer-motion";

const PHONE_QUERY = "(max-width: 767px)";

/**
 * Phone or not, known on the very first render (the card's hidden pose is set then,
 * so it must already be the right one), and kept up to date when the window is resized.
 */
function useIsPhone() {
  const [phone, setPhone] = useState(() => typeof window !== "undefined" && window.matchMedia(PHONE_QUERY).matches);
  useEffect(() => {
    const mql = window.matchMedia(PHONE_QUERY);
    const onChange = () => setPhone(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return phone;
}

/**
 * Scroll-in animation for cards in a grid: alternate cards come in from the left
 * and from the right (in a two-column grid, the left column from the left and the
 * right column from the right).
 *
 * - Phones: a springy slide with a small scale-up.
 * - Larger screens: a 3D swing-in — the card turns in from the side while it
 *   slides, and goes from blurred to sharp.
 * - Visitors who ask for less motion get a plain fade.
 *
 * Use with initial="hidden" whileInView="visible". A child using the returned `photo`
 * variants (no initial/animate of its own) zooms its photo in at the same time.
 */
export function useSideReveal() {
  const mobile = useIsPhone();
  const reduced = useReducedMotion();

  const card = (index: number, opts: { side?: "left" | "right"; stagger?: number } = {}): Variants => {
    const dir = opts.side ? (opts.side === "left" ? -1 : 1) : index % 2 === 0 ? -1 : 1;
    const delay = (opts.stagger ?? 0.06) * (index % 4);

    if (reduced) {
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1, x: 0, rotateY: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.4 } },
      };
    }
    if (mobile) {
      return {
        hidden: { opacity: 0, x: dir * 60, scale: 0.94 },
        // Also clears the desktop pose, in case the window was resized while the card was hidden.
        visible: {
          opacity: 1,
          x: 0,
          scale: 1,
          rotateY: 0,
          filter: "blur(0px)",
          transition: { type: "spring", stiffness: 140, damping: 18, delay, filter: { duration: 0.3, delay } },
        },
      };
    }
    return {
      hidden: { opacity: 0, x: dir * 120, rotateY: dir * -28, filter: "blur(8px)", transformPerspective: 1200 },
      visible: {
        opacity: 1,
        x: 0,
        rotateY: 0,
        filter: "blur(0px)",
        transformPerspective: 1200,
        transition: {
          type: "spring",
          stiffness: 70,
          damping: 14,
          mass: 0.9,
          delay,
          opacity: { duration: 0.5, delay },
          filter: { duration: 0.6, delay },
        },
      },
    };
  };

  const photo: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { scale: mobile ? 1.08 : 1.18 },
        visible: { scale: 1, transition: { duration: mobile ? 0.8 : 1.2, ease: [0.22, 1, 0.36, 1] } },
      };

  return { card, photo };
}

/** Viewport settings shared by every side reveal. */
export const revealViewport = { once: true, margin: "-60px" } as const;
