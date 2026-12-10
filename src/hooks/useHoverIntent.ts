import { useCallback, useEffect, useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

type Point = { x: number; y: number };

/** How long after the last scroll event hover is ignored. */
const SCROLL_QUIET_MS = 200;

/** Marks the element (the header) a click must land outside of to close a pinned menu. */
export const NAV_ROOT_ATTR = "data-nav-root";

/**
 * Hover-intent for navigation dropdowns.
 *
 * Hovering a trigger previews its menu, which closes again when the pointer
 * leaves. Clicking a trigger pins the menu open (as on manipal.edu): it then
 * stays open when the pointer leaves or the page scrolls, and closes only on
 * a click outside the nav root, Escape, a second click on the same trigger,
 * a link click (`close`) or a click on another trigger (which pins that one).
 *
 * Menus open on hover only when a real mouse pointer is moved onto a trigger.
 * When the page scrolls under a resting cursor, browsers fire enter events as
 * the (sticky) header slides beneath it — those are ignored until the pointer
 * has genuinely moved. Touch and keyboard users open menus via `toggle`.
 */
export function useHoverIntent(
  activeKey: string | null,
  setActiveKey: (key: string | null) => void,
  { openDelay = 120, closeDelay = 150 }: { openDelay?: number; closeDelay?: number } = {},
) {
  const openTimer = useRef<ReturnType<typeof setTimeout>>();
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const pendingKey = useRef<string | null>(null);
  const pinned = useRef(false);
  const lastScrollAt = useRef(0);
  const needsMove = useRef(false);
  const anchor = useRef<Point | null>(null);
  const lastPointer = useRef<Point | null>(null);
  const lastPointerType = useRef<string>("mouse");

  const activeRef = useRef(activeKey);
  activeRef.current = activeKey;
  const setRef = useRef(setActiveKey);
  setRef.current = setActiveKey;

  // A menu closed from outside (e.g. on route change) is no longer pinned.
  if (activeKey === null) pinned.current = false;

  const clearTimers = useCallback(() => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    pendingKey.current = null;
  }, []);

  const close = useCallback(() => {
    clearTimers();
    pinned.current = false;
    setRef.current(null);
  }, [clearTimers]);

  /** Returns true once the pointer has really moved since the last scroll. */
  const registerMove = useCallback((p: Point) => {
    if (!needsMove.current) return true;
    if (!anchor.current) {
      anchor.current = p;
      return false;
    }
    if (Math.abs(p.x - anchor.current.x) + Math.abs(p.y - anchor.current.y) > 2) {
      needsMove.current = false;
      anchor.current = null;
      return true;
    }
    return false;
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const p = { x: e.clientX, y: e.clientY };
      lastPointer.current = p;
      registerMove(p);
    };
    const onScroll = () => {
      lastScrollAt.current = Date.now();
      needsMove.current = true;
      anchor.current = lastPointer.current;
      if (pinned.current) return;
      clearTimers();
      if (activeRef.current !== null) setRef.current(null);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      clearTimers();
    };
  }, [clearTimers, registerMove]);

  // While a menu is open: a click outside the nav or Escape closes it.
  const isOpen = activeKey !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target && typeof target.closest === "function" && target.closest(`[${NAV_ROOT_ATTR}]`)) return;
      close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  const requestOpen = useCallback(
    (key: string, e: ReactPointerEvent) => {
      lastPointerType.current = e.pointerType;
      if (e.pointerType !== "mouse") return;
      clearTimeout(closeTimer.current);
      // A pinned menu is switched only by a click.
      if (pinned.current) return;
      if (Date.now() - lastScrollAt.current < SCROLL_QUIET_MS) return;
      if (!registerMove({ x: e.clientX, y: e.clientY })) return;
      if (activeRef.current === key || pendingKey.current === key) return;
      clearTimeout(openTimer.current);
      pendingKey.current = key;
      // Switching between already-open menus is instant; a fresh open waits briefly.
      const delay = activeRef.current !== null ? 0 : openDelay;
      openTimer.current = setTimeout(() => {
        pendingKey.current = null;
        setRef.current(key);
      }, delay);
    },
    [openDelay, registerMove],
  );

  const requestClose = useCallback(
    (e?: ReactPointerEvent) => {
      if (e && e.pointerType !== "mouse") return;
      clearTimeout(openTimer.current);
      pendingKey.current = null;
      clearTimeout(closeTimer.current);
      if (pinned.current) return;
      closeTimer.current = setTimeout(() => setRef.current(null), closeDelay);
    },
    [closeDelay],
  );

  const keepOpen = useCallback((e?: ReactPointerEvent) => {
    if (e && e.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
  }, []);

  /**
   * Click / tap on a trigger. A click pins its menu open; a click on the menu
   * that is already pinned closes it. A mouse click on a menu that hover has
   * just opened pins it rather than closing it.
   */
  const toggle = useCallback(
    (key: string) => {
      clearTimers();
      if (activeRef.current === key && pinned.current) {
        close();
        return;
      }
      pinned.current = true;
      setRef.current(key);
    },
    [clearTimers, close],
  );

  const triggerProps = useCallback(
    (key: string) => ({
      onPointerDown: (e: ReactPointerEvent) => {
        lastPointerType.current = e.pointerType;
      },
      onPointerEnter: (e: ReactPointerEvent) => requestOpen(key, e),
      onPointerMove: (e: ReactPointerEvent) => requestOpen(key, e),
      onPointerLeave: (e: ReactPointerEvent) => requestClose(e),
    }),
    [requestOpen, requestClose],
  );

  const panelProps = useCallback(
    () => ({
      onPointerEnter: (e: ReactPointerEvent) => keepOpen(e),
      onPointerLeave: (e: ReactPointerEvent) => requestClose(e),
    }),
    [keepOpen, requestClose],
  );

  return { triggerProps, panelProps, toggle, close, keepOpen, requestClose };
}
