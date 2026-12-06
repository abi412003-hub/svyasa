import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import CategoryHero from "@/components/category/CategoryHero";
import { categories } from "@/data/courses";
import { getProgramCardFocus, getProgramCardImage } from "@/utils/programCardImages";

describe("programme page hero background", () => {
  it("has a card photo for every programme category", () => {
    const missing = categories.filter((c) => !getProgramCardImage(c.slug)).map((c) => c.slug);
    expect(missing).toEqual([]);
  });

  it.each(["bca", "bba"])("uses the %s card photo behind the hero", (slug) => {
    const category = categories.find((c) => c.slug === slug)!;
    render(
      <MemoryRouter>
        <CategoryHero category={category} programCount={5} onExploreClick={() => {}} />
      </MemoryRouter>,
    );
    const bg = screen.getByTestId("category-hero-bg");
    const image = getProgramCardImage(slug)!;
    expect(image).toContain(`${slug}`);
    expect(bg.style.backgroundImage).toContain(image);
    // Positioned on the people in the photo, not just centred
    expect(bg.style.backgroundPosition).toBe(getProgramCardFocus(slug));
  });

  it("frames the BCA hero on the student's face", () => {
    expect(getProgramCardFocus("bca")).toBe("65% 25%");
  });
});
