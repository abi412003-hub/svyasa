import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Administration from "@/pages/Administration";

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

describe("Administration organogram", () => {
  it("shows the official academic chart instead of the old Chancellor → Registrar ladder", () => {
    render(
      <MemoryRouter>
        <Administration />
      </MemoryRouter>,
    );
    const tree = screen.getByTestId("org-tree");
    expect(within(tree).getAllByTestId("org-unit")).toHaveLength(7);
    expect(within(tree).getByText("School of Design (UID)")).toBeInTheDocument();
    expect(within(tree).getByText("Arogyadhama Health Home")).toBeInTheDocument();
    expect(within(tree).queryByText("Controller of Examinations")).toBeNull();
  });
});
