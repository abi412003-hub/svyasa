import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AdmissionsShowcase from "@/components/AdmissionsShowcase";
import AnnouncementsTicker from "@/components/AnnouncementsTicker";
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

const inRouter = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

beforeEach(() => {
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", Observer);
});

describe("Admissions 2027–28 posters", () => {
  it("links each poster, its printed button and its caption to the right application form", () => {
    inRouter(<AdmissionsShowcase />);

    for (const [slug, form] of [["bca", BCA_FORM], ["btech", BTECH_FORM]] as const) {
      const poster = screen.getByTestId(`admission-poster-${slug}`);
      expect(poster).toHaveAttribute("href", form);
      // The hotspot over the poster's own Apply / Register button sits inside that link
      expect(within(poster).getByTestId(`admission-hotspot-${slug}`)).toBeInTheDocument();
      expect(within(poster).getByRole("img")).toHaveAttribute("alt", expect.stringMatching(slug === "bca" ? /BCA/ : /B\.Tech/));
    }

    expect(screen.getByRole("link", { name: /^Apply for BCA$/ })).toHaveAttribute("href", BCA_FORM);
    expect(screen.getByRole("link", { name: /^Register for B\.Tech$/ })).toHaveAttribute("href", BTECH_FORM);
  });
});

describe("Announcements ticker", () => {
  it("leads with the BCA and B.Tech admissions, linking to their forms", () => {
    inRouter(<AnnouncementsTicker />);
    const bca = screen.getAllByRole("link").find((a) => a.textContent?.includes("BCA — AI, ML"));
    const btech = screen.getAllByRole("link").find((a) => a.textContent?.includes("B.Tech — CSE"));
    expect(bca).toHaveAttribute("href", BCA_FORM);
    expect(btech).toHaveAttribute("href", BTECH_FORM);
    expect(bca).toHaveTextContent("ADMISSIONS 2027–28");
  });
});

describe("Mobile action bar", () => {
  it("shows Apply Now as a link, Call and WhatsApp as icons, and opens Prashanthi on tap", async () => {
    inRouter(<FloatingActions />);

    expect(screen.getByRole("link", { name: /Apply Now/ })).toHaveAttribute("href", "/apply/global-city-campus#apply-form");
    expect(screen.getByRole("link", { name: "Call us" })).toHaveAttribute("href", "tel:+919070907066");
    expect(screen.getByRole("link", { name: "Chat on WhatsApp" })).toHaveAttribute("href", "https://wa.me/919070907066");

    const prashanthi = screen.getByRole("button", { name: /Talk to Prashanthi/ });
    expect(prashanthi).toHaveTextContent("Prashanthi");
    fireEvent.click(prashanthi);

    // The assistant is lazy-loaded on first tap, which can take a few seconds on a busy machine.
    expect(await screen.findByRole("button", { name: /Start Voice Chat/ }, { timeout: 8000 })).toBeInTheDocument();
  }, 15000);
});
