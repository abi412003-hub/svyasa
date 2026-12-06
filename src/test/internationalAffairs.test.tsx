import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import DIATeam from "@/components/international-affairs/DIATeam";
import DIAMous from "@/components/international-affairs/DIAMous";
import DIAStudents from "@/components/international-affairs/DIAStudents";
import DIAStats from "@/components/international-affairs/DIAStats";
import DIANavigation from "@/components/international-affairs/DIANavigation";
import DIABadge from "@/components/international-affairs/DIABadge";
import DirectorateInternationalAffairs from "@/pages/DirectorateInternationalAffairs";
import { globalStats, internationalMous, subNavTabs } from "@/components/international-affairs/diaData";

// The page test checks the page's own sections; the site header/footer are tested elsewhere.
// jsdom can't parse the CTA's animated background-position (browsers can), so it is left out here.
vi.mock("@/components/international-affairs/DIACTA", () => ({ default: () => null }));
vi.mock("@/components/layout/Layout", () => ({ default: ({ children }: { children: React.ReactNode }) => <main>{children}</main> }));

beforeEach(() => {
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", Observer);
  vi.stubGlobal("ResizeObserver", Observer);
});
afterEach(() => vi.unstubAllGlobals());

describe("International Affairs – team", () => {
  it("lists the Director first and all twelve coordinators, with photos and email links", () => {
    render(<DIATeam />);
    const cards = screen.getAllByTestId("dia-team-member");
    expect(cards).toHaveLength(13);
    expect(cards[0]).toHaveTextContent("Shine N A");
    expect(cards[0]).toHaveTextContent("Director, International Affairs");
    expect(within(cards[0]).getByRole("link", { name: /iad@svyasa\.edu\.in/ })).toHaveAttribute("href", "mailto:iad@svyasa.edu.in");
    expect(within(cards[0]).getByRole("link", { name: /9895403578/ })).toHaveAttribute("href", "tel:+919895403578");
    expect(within(cards[12]).getByRole("link", { name: /hod\.psy@svyasa\.edu\.in/ })).toBeInTheDocument();
    // Every portrait is a face-centred copy served from this site, with descriptive alt text
    cards.forEach((card) => {
      const img = within(card).getByRole("img");
      expect(img.getAttribute("src")).toMatch(/dia-team\/[a-z]+\.webp$/);
      expect(img).toHaveAccessibleName(/, (Director|Coordinator)/);
    });
    expect(within(cards[8]).getByRole("img")).toHaveAttribute("src", expect.stringContaining("dia-team/natesh.webp"));
  });

  it("shows initials when a photo can't be loaded", () => {
    render(<DIATeam />);
    const card = screen.getAllByTestId("dia-team-member")[1];
    fireEvent.error(within(card).getByRole("img"));
    expect(card).toHaveTextContent("VR");
  });
});

describe("International Affairs – MoUs", () => {
  it("has all 50 official MoUs, each linking to its signed PDF", () => {
    expect(internationalMous).toHaveLength(50);
    for (const m of internationalMous) {
      expect(m.pdf).toMatch(/^https:\/\/www\.svyasa\.edu\.in\/img\/pdf\/international-mous\/.+\.pdf$/);
      expect(m.pdf).not.toContain(" ");
    }
  });

  it("shows 12 at first, then all 50", () => {
    render(<DIAMous />);
    expect(screen.getAllByTestId("dia-mou")).toHaveLength(12);
    fireEvent.click(screen.getByRole("button", { name: "Show all 50 MoUs" }));
    expect(screen.getAllByTestId("dia-mou")).toHaveLength(50);
    expect(screen.getAllByRole("link", { name: /View MoU \(PDF\)/ })).toHaveLength(50);
  });

  it("filters by search and by country", async () => {
    render(<DIAMous />);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search partners" }), { target: { value: "bologna" } });
    // Rows that no longer match fade out first
    await waitFor(() => expect(screen.getAllByTestId("dia-mou")).toHaveLength(3));
    screen.getAllByTestId("dia-mou").forEach((h) => expect(h).toHaveTextContent(/Bologna/));

    fireEvent.change(screen.getByRole("searchbox", { name: "Search partners" }), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: /^Japan/ }));
    await waitFor(() => expect(screen.getAllByTestId("dia-mou")).toHaveLength(4));
    screen.getAllByTestId("dia-mou").forEach((h) => expect(h).toHaveTextContent("Japan"));
  });
});

describe("International Affairs – students", () => {
  it("shows the 22 students of 2026–27 from 16 countries", () => {
    render(<DIAStudents />);
    expect(screen.getAllByTestId("dia-student")).toHaveLength(22);
    expect(screen.getAllByTestId("dia-student-country")).toHaveLength(16);
    expect(screen.getByRole("heading", { name: "22 students from 16 countries" })).toBeInTheDocument();
  });
});

describe("International Affairs – figures", () => {
  it("only shows real figures", () => {
    render(<DIAStats />);
    expect(globalStats.map((s) => s.label)).toEqual([
      "Global Partner Institutions",
      "International MoUs",
      "Countries with MoU Partners",
      "International Students from 16 Countries",
    ]);
    expect(screen.queryByText(/Conferences|Exchange Students/)).toBeNull();
  });
});

describe("International Affairs – UNAI badge", () => {
  it("shows the whole UNAI logo, not cropped to a circle", () => {
    render(<DIABadge />);
    const logo = screen.getByRole("img", { name: "United Nations Academic Impact logo" });
    expect(logo).toHaveClass("object-contain");
    expect(logo).not.toHaveClass("rounded-full");
    expect(logo.parentElement).not.toHaveClass("rounded-full");
  });
});

describe("International Affairs page", () => {
  it("has a section for every tab in its navigation, and the enquiry form under Connect", () => {
    const { container } = render(
      <MemoryRouter>
        <DirectorateInternationalAffairs />
      </MemoryRouter>,
    );
    const nav = screen.getByRole("navigation", { name: "International Affairs sections" });
    for (const tab of subNavTabs) {
      expect(within(nav).getByRole("link", { name: tab.label })).toHaveAttribute("href", `#${tab.id}`);
      expect(container.querySelector(`#${tab.id}`)).not.toBeNull();
    }
    expect(within(container.querySelector("#contact") as HTMLElement).getByText("Connect with Us")).toBeInTheDocument();
  });

  it("scrolls to a section when its tab is clicked", () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    render(
      <>
        <DIANavigation />
        <section id="team" />
      </>,
    );
    fireEvent.click(screen.getByRole("link", { name: "Our Team" }));
    expect(scrollIntoView).toHaveBeenCalled();
    expect(screen.getByRole("link", { name: "Our Team" })).toHaveAttribute("aria-current", "true");
  });
});
