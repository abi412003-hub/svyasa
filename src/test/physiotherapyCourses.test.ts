import { describe, expect, it } from "vitest";
import { MPT_SLUGS, POSTGRADUATE_SLUGS, staticCategories, staticCourses } from "@/data/academicsContent";
import { navItems } from "@/config/navigation";

const course = (slug: string) => staticCourses.find((c) => c.slug === slug);

describe("physiotherapy courses", () => {
  it("BPT duration reads 4 years + 1 year internship", () => {
    expect(course("bachelor-of-physiotherapy")?.duration).toBe("4 Years + 1 Year Internship");
  });

  it("BPT lists the NCAHP subjects for years 1–4 and the 1-year internship", () => {
    const journey = course("bachelor-of-physiotherapy")?.learningJourney ?? [];
    expect(journey.map((y) => y.semester)).toEqual([
      "1st Year BPT",
      "2nd Year BPT",
      "3rd Year BPT",
      "4th Year BPT",
      "Internship – 1 Year",
    ]);
    expect(journey.map((y) => y.subjects.length)).toEqual([10, 9, 8, 9, 10]);
    expect(journey[0].subjects).toContain("Human Anatomy");
    expect(journey[4].subjects[0]).toMatch(/45 days$/);
  });

  it("has a page for each of the 5 MPT specialisations", () => {
    expect(MPT_SLUGS).toHaveLength(5);
    for (const slug of MPT_SLUGS) {
      const c = course(slug);
      expect(c, slug).toBeDefined();
      expect(c!.duration).toBe("2 Years");
      expect(c!.title).toMatch(/^Master of Physiotherapy in /);
      expect(c!.eligibility.primary).toMatch(/50%/);
      const journey = c!.learningJourney ?? [];
      expect(journey.map((y) => y.semester)).toEqual(["1st Year MPT", "2nd Year MPT"]);
      expect(journey.map((y) => y.subjects.length)).toEqual([7, 6]);
      expect(c!.careers.length).toBeGreaterThan(0);
    }
    expect(course("mpt-sports-sciences")!.learningJourney![0].subjects).toContain(
      "Speciality Paper I – Physical & Functional Diagnosis in Sports Physiotherapy",
    );
  });

  it("lists the specialisations on /programs/mpt and in the postgraduate listing", () => {
    expect(staticCategories.find((c) => c.slug === "mpt")?.programSlugs).toEqual(MPT_SLUGS);
    for (const slug of MPT_SLUGS) expect(POSTGRADUATE_SLUGS).toContain(slug);
  });

  it("Academics menu spells out BPT and MPT and links the 5 specialisations", () => {
    const academics = navItems.find((n) => n.label === "Academics");
    const groups = academics?.columns?.flatMap((c) => c.courseGroups ?? []) ?? [];
    const bpt = groups.find((g) => g.parent.href === "/courses/bachelor-of-physiotherapy");
    expect(bpt?.parent.label).toBe("BPT – Bachelor of Physiotherapy");
    const mpt = groups.find((g) => g.parent.href === "/programs/mpt");
    expect(mpt?.parent.label).toBe("MPT – Master of Physiotherapy");
    expect(mpt?.specializations?.map((s) => s.href)).toEqual(MPT_SLUGS.map((s) => `/courses/${s}`));
  });
});
