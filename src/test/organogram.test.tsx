import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Organogram from "@/pages/Organogram";

vi.mock("@/components/layout/Layout", () => ({ default: ({ children }: { children: React.ReactNode }) => <main>{children}</main> }));

beforeEach(() => {
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("IntersectionObserver", Observer);
});
afterEach(() => vi.unstubAllGlobals());

const renderPage = () =>
  render(
    <MemoryRouter>
      <Organogram />
    </MemoryRouter>,
  );

const link = (name: string) => screen.getByRole("link", { name }).getAttribute("href");

describe("Organogram", () => {
  it("shows the official chart: five divisions, then the centres and VASHI", () => {
    renderPage();
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Division of Yoga Spirituality",
      "Division of Yoga and Life Sciences",
      "Division of Yoga & Physical Sciences",
      "Division of Yoga & Management Studies",
      "Division of Yoga & Humanities",
      "Centres & Specialized Units",
      "Vasishtha School of Health Integration (VASHI)",
    ]);
  });

  it("lists every school, centre and department from the chart", () => {
    renderPage();
    [
      "School of Yogic Sciences (SYS)",
      "Varahamihira Advanced Centre of Vedic Technology Research (VMAC VTR)",
      "IKS Centre",
      "School of Yoga and Naturopathic Medicine (SSYNM)",
      "School of Physiotherapy (SoPT)",
      "School of Allied Health Sciences (AHS)",
      "Dept. of Psychology",
      "School of Computer Sciences & Applications (CSA)",
      "School of Design (UID)",
      "School of Engineering & Technology (ET)",
      "Dept. of CSE (Core)",
      "Dept. of AI & ML",
      "Dept. of Robotics & IoT, Blockchain",
      "Dept. of ECE",
      "School of Management and Commerce (SoMC)",
      "School of Performing Arts",
      "Department – Science & Humanities (S&H)",
      "ANVESANA – Advanced Research Laboratories",
      "Centre for Advanced Research in Integrative Medicine",
      "CODE – Center for Online and Distance Education",
      "Centre for Doctoral Studies",
      "Centre for Short Term Courses",
      "Arogyadhama Health Home",
    ].forEach((name) => expect(screen.getByText(name)).toBeInTheDocument());
    expect(screen.queryByText(/Sports Sciences/)).toBeNull();
  });

  it("links items that have a page and leaves the rest as plain text", () => {
    renderPage();
    expect(link("School of Computer Sciences & Applications (CSA)")).toBe("/divisions/yoga-physical-sciences/schools/school-of-computer-sciences");
    expect(link("School of Engineering & Technology (ET)")).toBe("/divisions/yoga-physical-sciences/schools/school-of-engineering");
    expect(link("ANVESANA – Advanced Research Laboratories")).toBe("/research/carim");
    const code = screen.getByText("CODE – Center for Online and Distance Education").closest("a");
    expect(code?.getAttribute("href")).toBe("https://svyasadde.com/");
    expect(code?.getAttribute("target")).toBe("_blank");
    expect(link("Centre for Doctoral Studies")).toBe("/programs/phd-programmes");
    ["IKS Centre", "School of Design (UID)", "Centre for Short Term Courses", "Arogyadhama Health Home"].forEach((name) =>
      expect(screen.queryByRole("link", { name })).toBeNull(),
    );
  }, 30_000); // role queries over the whole tree are slow in jsdom
});
