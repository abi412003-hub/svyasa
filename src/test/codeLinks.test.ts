import { describe, expect, it } from "vitest";
import { navItems } from "@/config/navigation";
import { CODE_ONLINE_COURSES, CODE_SITE } from "@/config/links";

describe("CODE in the Divisions menu", () => {
  const code = navItems.flatMap((n) => n.divisions ?? []).find((d) => d.name.startsWith("CODE"));

  it("opens svyasadde.com", () => {
    expect(code?.href).toBe(CODE_SITE);
    expect(code?.external).toBe(true);
  });

  it("lists only Online Courses, linking to svyasadde.com/online-courses", () => {
    expect(code?.courses).toEqual([{ label: "Online Courses", href: CODE_ONLINE_COURSES, external: true }]);
    expect(CODE_ONLINE_COURSES).toBe("https://svyasadde.com/online-courses/");
  });
});
