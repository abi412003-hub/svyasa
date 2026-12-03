import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HospitalPosterPopup from "@/components/HospitalPosterPopup";
import DonateSection from "@/components/donate/DonateSection";
import { POSTER_DELAY_MS } from "@/hooks/usePosterPopup";

// jsdom never loads images, so stand in for one that loads (or fails) straight away.
let imageLoads = true;
class FakeImage {
  sizes = "";
  srcset = "";
  src = "";
  decode = () => (imageLoads ? Promise.resolve() : Promise.reject(new Error("broken image")));
}

const scrollIntoView = vi.fn();
const wait = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
const poster = () => screen.queryByRole("dialog", { name: /1400-bed hospital/i });
const qrCard = () => screen.queryByRole("dialog", { name: /scan to donate/i });
const openPoster = async () => {
  await wait(POSTER_DELAY_MS + 100);
  return poster()!;
};

describe("hospital brochure and donations", () => {
  beforeEach(() => {
    imageLoads = true;
    sessionStorage.clear();
    vi.useFakeTimers();
    vi.stubGlobal("Image", FakeImage);
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    scrollIntoView.mockClear();
    Element.prototype.scrollIntoView = scrollIntoView;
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

  it("stays away for the visit once closed, and returns on the next one", async () => {
    const first = render(<HospitalPosterPopup />);
    fireEvent.click(within(await openPoster()).getByRole("button", { name: "Close" }));
    await wait(1000);
    expect(poster()).toBeNull();
    first.unmount();

    const second = render(<HospitalPosterPopup />);
    await wait(POSTER_DELAY_MS * 3);
    expect(poster()).toBeNull();
    second.unmount();

    sessionStorage.clear(); // a new visit
    render(<HospitalPosterPopup />);
    expect(await openPoster()).toBeInTheDocument();
  });

  it("leads to the Donate section from the X, but not from Esc", async () => {
    const page = (
      <>
        <DonateSection />
        <HospitalPosterPopup />
      </>
    );
    const first = render(page);
    fireEvent.keyDown(await openPoster(), { key: "Escape" });
    await wait(2000);
    expect(poster()).toBeNull();
    expect(scrollIntoView).not.toHaveBeenCalled();
    first.unmount();

    sessionStorage.clear();
    render(page);
    fireEvent.click(within(await openPoster()).getByRole("button", { name: "Close" }));
    await wait(2000);
    expect(poster()).toBeNull();
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById("donate"));
  });

  it("shows the QR code only after Donate Now, and closing it returns to the brochure", async () => {
    render(<HospitalPosterPopup />);
    const brochure = await openPoster();
    expect(screen.queryByAltText(/QR code/i)).toBeNull();
    fireEvent.click(within(brochure).getByRole("button", { name: "Donate Now" }));
    await wait(100);
    expect(within(qrCard()!).getByAltText(/QR code to donate/i)).toHaveAttribute("src", expect.stringContaining("donation-qr"));
    expect(within(qrCard()!).queryByRole("link")).toBeNull(); // the QR code only, no phone or email
    fireEvent.keyDown(qrCard()!, { key: "Escape" });
    await wait(500);
    expect(qrCard()).toBeNull();
    expect(poster()).toBeInTheDocument();
  });

  it("opens the QR card from the Donate section too", async () => {
    render(<DonateSection />);
    // The only button is beside the brochure, not on it (getByRole fails if there are two)
    const button = screen.getByRole("button", { name: "Donate Now" });
    expect(button.closest(".brochure")).toBeNull();
    fireEvent.click(button);
    await wait(100);
    expect(qrCard()).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close QR code" }));
    await wait(500);
    expect(qrCard()).toBeNull();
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
