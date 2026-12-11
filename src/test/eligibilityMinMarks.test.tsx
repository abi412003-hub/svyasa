import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import EligibilitySection from "@/components/course/EligibilitySection";
import { staticCourses } from "@/data/academicsContent";
import { splitMinMarks } from "@/lib/minMarks";

describe("splitMinMarks", () => {
  it("keeps only the first percentage for the ring and moves the rest beside it", () => {
    expect(splitMinMarks("50% in PCB (40% for SC/ST/OBC-NCL/PwBD)")).toEqual({
      headline: "50%",
      percent: 50,
      detail: "in PCB",
      relaxation: "40% for SC/ST/OBC-NCL/PwBD",
    });
    expect(splitMinMarks("55% (50% for SC/ST/OBC-NCL/Differently-Abled)")).toEqual({
      headline: "55%",
      percent: 55,
      detail: "",
      relaxation: "50% for SC/ST/OBC-NCL/Differently-Abled",
    });
    expect(splitMinMarks("45% aggregate")).toMatchObject({ headline: "45%", detail: "aggregate", relaxation: null });
    expect(splitMinMarks("50%")).toMatchObject({ headline: "50%", percent: 50, detail: "", relaxation: null });
  });

  it("shows text without a percentage as plain text", () => {
    expect(splitMinMarks("Pass in the qualifying examination")).toEqual({
      headline: null,
      percent: 0,
      detail: "Pass in the qualifying examination",
      relaxation: null,
    });
  });
});

describe("EligibilitySection minimum marks", () => {
  beforeEach(() => {
    class Observer {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal("IntersectionObserver", Observer);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("puts only 50% in the BPT ring and the relaxation in its own line", () => {
    const bpt = staticCourses.find((c) => c.slug === "bachelor-of-physiotherapy")!;
    render(
      <MemoryRouter>
        <EligibilitySection course={bpt} />
      </MemoryRouter>,
    );
    expect(screen.getByTestId("min-marks-ring").textContent).toBe("50%");
    const card = screen.getByTestId("min-marks");
    expect(card.textContent).toContain("50% in PCB");
    expect(card.textContent).toContain("40% for SC/ST/OBC-NCL/PwBD");
  });
});
