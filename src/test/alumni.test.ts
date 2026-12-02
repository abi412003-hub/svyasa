import { describe, expect, it } from "vitest";
import { alumni } from "@/data/alumni";
import { navItems } from "@/config/navigation";

describe("alumni", () => {
  it("lists all nine alumni with the details each card needs", () => {
    expect(alumni).toHaveLength(9);
    for (const a of alumni) {
      for (const value of [a.name, a.degrees, a.role, a.field, a.image, a.achievement]) expect(value).toBeTruthy();
    }
    expect(new Set(alumni.map((a) => a.id)).size).toBe(9);
    expect(alumni.filter((a) => a.featured)).toHaveLength(1);
  });

  it("is in the desktop nav bar, right after Guests", () => {
    // The desktop header shows the first seven items.
    const labels = navItems.slice(0, 7).map((i) => i.label);
    expect(labels.indexOf("Alumni")).toBe(labels.indexOf("Guests") + 1);
  });
});
