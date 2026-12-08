import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import DivisionPage from "@/pages/DivisionPage";
import { divisionsData, getSchoolBySlug } from "@/data/divisionsData";
import { navItems } from "@/config/navigation";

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

const renderDivision = (slug: string) =>
  render(
    <MemoryRouter initialEntries={[`/divisions/${slug}`]}>
      <Routes>
        <Route path="/divisions/:slug" element={<DivisionPage />} />
      </Routes>
    </MemoryRouter>,
  );

const menuDivisions = navItems.find((i) => i.label === "Divisions")!.divisions!;
const menuSchools = (division: string) => menuDivisions.find((d) => d.name === division)!.schools!.map((s) => s.name);

describe("Divisions follow the official organogram", () => {
  it("drops the School of Sports Sciences everywhere", () => {
    expect(getSchoolBySlug("yoga-humanities", "school-of-sports-sciences")).toBeUndefined();
    expect(JSON.stringify(divisionsData)).not.toMatch(/Sports Sciences|school-of-sports-sciences/);
    expect(JSON.stringify(menuDivisions)).not.toMatch(/school-of-sports-sciences|Sports Sciences/);
  });

  it("uses the organogram's school names in the menu", () => {
    expect(menuSchools("Division of Yoga Spirituality")).toEqual(["School of Yogic Sciences (SYS)", "VMAC VTR", "IKS Centre"]);
    expect(menuSchools("Division of Yoga and Life Sciences")).toEqual([
      "School of Yoga & Naturopathic Medicine (SSYNM)",
      "School of Physiotherapy (SoPT)",
      "School of Allied Health Sciences (AHS)",
    ]);
    expect(menuSchools("Division of Yoga & Physical Sciences")).toEqual([
      "School of Computer Sciences & Applications (CSA)",
      "School of Design (UID)",
      "School of Engineering & Technology (ET)",
    ]);
    expect(menuSchools("Division of Yoga & Management Studies")).toEqual(["School of Management & Commerce (SoMC)"]);
    expect(menuSchools("Division of Yoga & Humanities")).toEqual(["School of Performing Arts", "Dept. of Science & Humanities (S&H)"]);
    expect(menuSchools("Other Centres & Units")).toEqual([
      "Centre for Doctoral Studies",
      "Centre for Short Term Courses",
      "Vasishtha School of Health Integration (VASHI)",
    ]);
  });

  it("shows the Engineering departments and the School of Design on the Physical Sciences page", () => {
    renderDivision("yoga-physical-sciences");
    expect(screen.getByRole("heading", { name: "School of Engineering & Technology (ET)" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "School of Computer Sciences & Applications (CSA)" })).toBeInTheDocument();
    expect(within(screen.getByTestId("school-departments")).getAllByRole("listitem").map((li) => li.textContent)).toEqual([
      "Dept. of CSE (Core)",
      "Dept. of AI & ML",
      "Dept. of Robotics & IoT, Blockchain",
      "Dept. of ECE",
    ]);
    expect(within(screen.getByTestId("division-other-unit")).getByText("School of Design (UID)")).toBeInTheDocument();
  });

  it("shows only Performing Arts and the common S&H department on the Humanities page", () => {
    renderDivision("yoga-humanities");
    expect(screen.getByRole("heading", { name: "School of Performing Arts" })).toBeInTheDocument();
    expect(screen.getByText("Department – Science & Humanities (S&H)")).toBeInTheDocument();
    expect(screen.queryByText(/Sports/)).toBeNull();
  });
});
