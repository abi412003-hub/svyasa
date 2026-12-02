import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HospitalPosterPopup from "@/components/HospitalPosterPopup";
import { POSTER_DELAY_MS } from "@/hooks/usePosterPopup";

// jsdom never loads images, so stand in for one that loads (or fails) straight away.
let imageLoads = true;
class FakeImage {
  sizes = "";
  srcset = "";
  src = "";
  decode = () => (imageLoads ? Promise.resolve() : Promise.reject(new Error("broken image")));
}

const wait = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
const poster = () => screen.queryByRole("dialog", { name: /1400-bed hospital/i });

describe("hospital poster popup", () => {
  beforeEach(() => {
    imageLoads = true;
    sessionStorage.clear();
    vi.useFakeTimers();
    vi.stubGlobal("Image", FakeImage);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("appears three seconds after the page opens, not before", async () => {
    render(<HospitalPosterPopup />);
    await wait(POSTER_DELAY_MS - 100);
    expect(poster()).toBeNull();
    await wait(200);
    expect(poster()).toBeInTheDocument();
    expect(screen.getByAltText(/1000 beds for charitable care/i)).toBeInTheDocument();
  });

  it("goes away with the X, stays away for the visit, and returns on the next one", async () => {
    const first = render(<HospitalPosterPopup />);
    await wait(POSTER_DELAY_MS + 100);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    await wait(1000);
    expect(poster()).toBeNull();
    first.unmount();

    const second = render(<HospitalPosterPopup />);
    await wait(POSTER_DELAY_MS * 3);
    expect(poster()).toBeNull();
    second.unmount();

    sessionStorage.clear(); // a new visit
    render(<HospitalPosterPopup />);
    await wait(POSTER_DELAY_MS + 100);
    expect(poster()).toBeInTheDocument();
  });

  it("waits while search, the menu or the 360° tour is open", async () => {
    const other = document.createElement("div");
    other.setAttribute("role", "dialog");
    document.body.append(other);
    render(<HospitalPosterPopup />);
    await wait(POSTER_DELAY_MS + 5000);
    expect(poster()).toBeNull();
    other.remove();
    await wait(1100);
    expect(poster()).toBeInTheDocument();
  });

  it("never shows an empty frame when the image fails to load", async () => {
    imageLoads = false;
    render(<HospitalPosterPopup />);
    await wait(POSTER_DELAY_MS * 3);
    expect(poster()).toBeNull();
  });
});
