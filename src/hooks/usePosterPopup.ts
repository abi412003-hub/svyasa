import { useCallback, useEffect, useState } from "react";

const SEEN_KEY = "svyasa:hospital-poster-closed";
export const POSTER_DELAY_MS = 3000;

// Storage can throw in private windows; the popup then simply shows again on the next load.
const wasClosed = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};
const rememberClosed = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* not available */
  }
};

/** The visitor is in search, the menu, the 360° tour, or typing in a form. */
const visitorIsBusy = () =>
  !!document.querySelector('[role="dialog"], [role="alertdialog"]') ||
  !!document.activeElement?.matches("input, textarea, select, iframe");

type PosterImage = { src: string; srcSet: string; sizes: string };

/**
 * Opens the poster once per visit: after a short delay, when its image is ready
 * and nothing else is open. Closing it keeps it away until the next visit.
 */
export const usePosterPopup = ({ src, srcSet, sizes }: PosterImage) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (wasClosed()) return;
    let timer = 0;
    let cancelled = false;

    const tryOpen = () => {
      if (cancelled) return;
      if (visitorIsBusy()) timer = window.setTimeout(tryOpen, 1000);
      else setOpen(true);
    };

    const imageReady = new Promise<void>((resolve) => {
      const img = new Image();
      img.sizes = sizes;
      img.srcset = srcSet;
      img.src = src;
      // Decoded up front so the entrance starts smoothly. On error the poster never opens,
      // rather than showing an empty frame.
      img.decode().then(resolve, () => {});
    });
    const delay = new Promise<void>((resolve) => {
      timer = window.setTimeout(resolve, POSTER_DELAY_MS);
    });
    Promise.all([imageReady, delay]).then(tryOpen);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [src, srcSet, sizes]);

  const close = useCallback(() => {
    rememberClosed();
    setOpen(false);
  }, []);

  return { open, close };
};
