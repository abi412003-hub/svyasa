import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ResearchFaculty from "@/pages/research/ResearchFaculty";
import { researchFaculty } from "@/data/researchFaculty";

const from = vi.fn();
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from: (...a: unknown[]) => from(...a) } }));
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
      <ResearchFaculty />
    </MemoryRouter>,
  );

const names = (section: string) =>
  within(screen.getByTestId(`research-faculty-${section}`))
    .getAllByRole("heading", { level: 3 })
    .map((h) => h.textContent);

describe("Research Faculty", () => {
  it("lists the official people, section by section, in the official order", () => {
    renderPage();
    expect(names("leadership")).toEqual([
      "Dr. H R Nagendra",
      "Dr R Nagarathna",
      "Dr. Manjunatha Nandi Krishnamurthy",
      "Dr. Ramesh M N",
    ]);
    expect(names("staff")).toHaveLength(11);
    expect(names("staff")).not.toContain("Mr. Basavaraj");
    expect(names("staff")[0]).toBe("Dr Vijaya Majumdar");
    expect(names("staff").at(-1)).toBe("Mr. Rajesh N J");
    expect(names("project")).toEqual([
      "Dr Amit Somnath Kanthi",
      "Dr Pradeep S R",
      "Dr Shilpa M",
      "Mr Prosenjeet Chakraborty",
      "Ms Anbarasi P",
      "Ms Riya Dutta",
      "Dr. Ananya B S",
    ]);
    expect(screen.getByRole("heading", { name: "Academic Leadership Board" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Faculty and Staff" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Project Staff" })).toBeInTheDocument();
  });

  it("leaves out Ms Kavya Urs and Dr. N Raghuram, and reads nothing from the database", () => {
    renderPage();
    expect(screen.queryByText(/Kavya/)).toBeNull();
    expect(screen.queryByText(/Raghuram/)).toBeNull();
    expect(researchFaculty.some((p) => /Kavya|Raghuram/.test(p.name))).toBe(false);
    expect(from).not.toHaveBeenCalled();
  });

  it("shows every photo from this site", () => {
    renderPage();
    const cards = screen.getAllByTestId("research-faculty-card");
    expect(cards).toHaveLength(22);
    cards.forEach((card) => {
      expect(within(card).getByRole("img").getAttribute("src")).toMatch(/research-faculty\/[a-z-]+\.webp$/);
    });
  });

  it("opens a profile with the official details", () => {
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: /View Profile → of Dr R Nagarathna/ }));
    const dialog = screen.getByRole("dialog", { name: "Dr R Nagarathna" });
    expect(dialog).toHaveTextContent("MBBS, MD, FRCP");
    expect(within(dialog).getByRole("heading", { name: "Achievements" })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "Close profile" }));
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /View Profile → of Dr Amit Somnath Kanthi/ }));
    const amit = screen.getByRole("dialog", { name: "Dr Amit Somnath Kanthi" });
    expect(amit).toHaveTextContent("brain’s response to yogic practices");
    expect(within(amit).getByRole("heading", { name: "Publications" })).toBeInTheDocument();
  });
});
