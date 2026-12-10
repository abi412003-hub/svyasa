import { act, renderHook } from "@testing-library/react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NAV_ROOT_ATTR, useHoverIntent } from "@/hooks/useHoverIntent";

const mouse = (x = 10, y = 10) => ({ pointerType: "mouse", clientX: x, clientY: y }) as ReactPointerEvent;

const setup = () =>
  renderHook(() => {
    const [active, setActive] = useState<string | null>(null);
    return { active, hover: useHoverIntent(active, setActive) };
  });

const pointerDownOn = (el: Element) => {
  act(() => {
    el.dispatchEvent(new Event("pointerdown", { bubbles: true }));
  });
};

describe("useHoverIntent", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("a hover-opened menu still closes after the pointer leaves", () => {
    const { result } = setup();
    act(() => {
      result.current.hover.triggerProps("About").onPointerEnter(mouse());
      vi.advanceTimersByTime(200);
    });
    expect(result.current.active).toBe("About");
    act(() => {
      result.current.hover.requestClose(mouse());
      vi.advanceTimersByTime(200);
    });
    expect(result.current.active).toBeNull();
  });

  it("a click pins the menu open when the pointer leaves", () => {
    const { result } = setup();
    act(() => result.current.hover.toggle("Academics"));
    expect(result.current.active).toBe("Academics");
    act(() => {
      result.current.hover.requestClose(mouse());
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.active).toBe("Academics");
  });

  it("hovering another trigger does not switch a pinned menu; clicking it does", () => {
    const { result } = setup();
    act(() => result.current.hover.toggle("Academics"));
    act(() => {
      result.current.hover.triggerProps("About").onPointerEnter(mouse(50, 10));
      vi.advanceTimersByTime(500);
    });
    expect(result.current.active).toBe("Academics");
    act(() => result.current.hover.toggle("About"));
    expect(result.current.active).toBe("About");
  });

  it("a second click on the pinned trigger closes it", () => {
    const { result } = setup();
    act(() => result.current.hover.toggle("Academics"));
    act(() => result.current.hover.toggle("Academics"));
    expect(result.current.active).toBeNull();
  });

  it("clicking a hover-opened menu's trigger pins it instead of closing it", () => {
    const { result } = setup();
    act(() => {
      result.current.hover.triggerProps("About").onPointerEnter(mouse());
      vi.advanceTimersByTime(200);
    });
    act(() => result.current.hover.toggle("About"));
    expect(result.current.active).toBe("About");
    act(() => {
      result.current.hover.requestClose(mouse());
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.active).toBe("About");
  });

  it("Escape closes a pinned menu", () => {
    const { result } = setup();
    act(() => result.current.hover.toggle("Academics"));
    act(() => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(result.current.active).toBeNull();
  });

  it("a click outside the nav closes a pinned menu; a click inside does not", () => {
    const nav = document.createElement("header");
    nav.setAttribute(NAV_ROOT_ATTR, "");
    const inside = document.createElement("a");
    nav.appendChild(inside);
    const outside = document.createElement("div");
    document.body.append(nav, outside);

    const { result } = setup();
    act(() => result.current.hover.toggle("Academics"));
    pointerDownOn(inside);
    expect(result.current.active).toBe("Academics");
    pointerDownOn(outside);
    expect(result.current.active).toBeNull();
  });

  it("scrolling keeps a pinned menu open", () => {
    const { result } = setup();
    act(() => result.current.hover.toggle("Academics"));
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    expect(result.current.active).toBe("Academics");
  });

  it("scrolling closes a hover-opened menu", () => {
    const { result } = setup();
    act(() => {
      result.current.hover.triggerProps("About").onPointerEnter(mouse());
      vi.advanceTimersByTime(200);
    });
    expect(result.current.active).toBe("About");
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    expect(result.current.active).toBeNull();
  });
});
