import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AnnouncementsTicker from "@/components/AnnouncementsTicker";
import AdmissionPosterFlash, { POSTER_FLASH_MS } from "@/components/admissions/AdmissionPosterFlash";
import FloatingActions from "@/components/FloatingActions";

vi.mock("@elevenlabs/react", () => ({
  useConversation: () => ({
    status: "disconnected",
    isSpeaking: false,
    startSession: vi.fn(),
    endSession: vi.fn(),
  }),
}));

const BCA_FORM = "/apply/global-city-campus?category=bca#apply-form";
const BTECH_FORM = "/apply/global-city-campus?category=btech#apply-form";

beforeEach(() => {
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", Observer);
});
afterEach(() => {
  vi.unstubAllGlobals();
});

/** Shows where a click on a ticker item lands, and the router state it carries. */
const Landing = () => {
  const location = useLocation();
  return (
    <p data-testid="landing">
      {location.pathname + location.search + location.hash}|{JSON.stringify(location.state)}
    </p>
  );
};

describe("Announcements ticker", () => {
  it.each([
    ["BCA — AI, ML", BCA_FORM, "bca"],
    ["B.Tech — CSE", BTECH_FORM, "btech"],
  ])("the %s item opens its application form and asks for its poster", (text, form, slug) => {
    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<AnnouncementsTicker />} />
          <Route path="/apply/:campus" element={<Landing />} />
        </Routes>
      </MemoryRouter>,
    );
    const item = screen.getAllByRole("link").find((a) => a.textContent?.includes(text))!;
    expect(item).toHaveAttribute("href", form);
    expect(item).toHaveTextContent("ADMISSIONS 2027–28");

    fireEvent.click(item);
    expect(screen.getByTestId("landing")).toHaveTextContent(`${form}|{"admissionPoster":"${slug}"}`);
  });
});

const wait = (ms: number) => act(() => new Promise((r) => setTimeout(r, ms)));

describe("Admission poster flash", () => {
  it("shows only the programme's poster, then vanishes after two seconds", async () => {
    render(<AdmissionPosterFlash slug="btech" />);

    const flash = screen.getByTestId("admission-poster-flash");
    const poster = screen.getByRole("img");
    expect(poster).toHaveAttribute("src", expect.stringContaining("btech-2027-28"));
    expect(poster).toHaveAttribute("alt", expect.stringMatching(/B\.Tech admissions 2027–28/));
    expect(flash.querySelectorAll("a, button, p, h2")).toHaveLength(0); // the card only

    await wait(POSTER_FLASH_MS - 200);
    expect(screen.getByTestId("admission-poster-flash")).toBeInTheDocument();

    // Gone once the two seconds are up and it has faded out
    await waitFor(() => expect(screen.queryByTestId("admission-poster-flash")).toBeNull(), { timeout: 2000 });
  }, 10000);

  it("closes straight away on a tap", async () => {
    render(<AdmissionPosterFlash slug="bca" />);
    fireEvent.click(screen.getByTestId("admission-poster-flash"));
    // Gone well before the two seconds are up
    await waitFor(() => expect(screen.queryByTestId("admission-poster-flash")).toBeNull(), { timeout: 1200 });
  });
});

describe("Mobile action bar", () => {
  it("shows Apply Now as a link, Call and WhatsApp as icons, and opens Prashanthi on tap", async () => {
    render(
      <MemoryRouter>
        <FloatingActions />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: /Apply Now/ })).toHaveAttribute("href", "/apply/global-city-campus#apply-form");
    expect(screen.getByRole("link", { name: "Call us" })).toHaveAttribute("href", "tel:+919070907066");
    expect(screen.getByRole("link", { name: "Chat on WhatsApp" })).toHaveAttribute("href", "https://wa.me/919070907066");

    // The mobile stand-in is labelled "…our voice assistant" (the desktop pill is just "Talk to Prashanthi")
    const prashanthi = screen.getByRole("button", { name: /Talk to Prashanthi, our voice assistant/ });
    expect(prashanthi).toHaveTextContent("Prashanthi");
    fireEvent.click(prashanthi);

    // The assistant is lazy-loaded on first tap, which can take a few seconds on a busy machine.
    expect(await screen.findByRole("button", { name: /Start Voice Chat/ }, { timeout: 8000 })).toBeInTheDocument();
  }, 15000);
});

describe("Desktop Prashanthi", () => {
  it("is always on screen, without opening quick actions, and opens the voice panel on click", async () => {
    render(
      <MemoryRouter>
        <FloatingActions />
      </MemoryRouter>,
    );
    // Quick actions are still collapsed
    expect(screen.getByRole("button", { name: "Quick actions" })).toHaveAttribute("aria-expanded", "false");

    // Just her round portrait: a circle button, named for screen readers
    const circle = screen.getByRole("button", { name: "Talk to Prashanthi" });
    expect(circle).toHaveClass("rounded-full", "h-16", "w-16");
    fireEvent.click(circle);
    expect(await screen.findByRole("button", { name: /Start Voice Chat/ }, { timeout: 8000 })).toBeInTheDocument();
  }, 15000);
});
