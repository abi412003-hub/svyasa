import { describe, expect, it } from "vitest";
import { APPLY_URL, CODE_APPLY_URL, getApplyPath, getApplyPathForRoute, getCategoryApplyPath, getDivisionApplyPath } from "@/lib/applyLink";

describe("Apply Now links", () => {
  it("send regular courses, categories and divisions to the official form", () => {
    expect(getApplyPath({ slug: "bachelor-of-physiotherapy", campusType: "prashanti", category: "physiotherapy" })).toBe(APPLY_URL);
    expect(getCategoryApplyPath({ slug: "bca", campusType: "gcc" })).toBe(APPLY_URL);
    expect(getDivisionApplyPath("yoga-life-sciences")).toBe(APPLY_URL);
  });

  it("send CODE (distance) programmes to the CODE form", () => {
    expect(getApplyPath({ slug: "yic-distance", campusType: "prashanti", category: "distance-learning" })).toBe(CODE_APPLY_URL);
    expect(getApplyPath({ slug: "msc-yoga-distance", campusType: "prashanti" })).toBe(CODE_APPLY_URL);
    expect(getCategoryApplyPath({ slug: "distance-learning", campusType: "prashanti" })).toBe(CODE_APPLY_URL);
    expect(getDivisionApplyPath("code")).toBe(CODE_APPLY_URL);
  });
});

describe("Site-wide Apply Now", () => {
  it("uses the CODE form only on CODE pages", () => {
    expect(getApplyPathForRoute("/courses/yic-distance")).toBe(CODE_APPLY_URL);
    expect(getApplyPathForRoute("/programs/distance-learning")).toBe(CODE_APPLY_URL);
    expect(getApplyPathForRoute("/divisions/code/schools/online-courses")).toBe(CODE_APPLY_URL);
    expect(getApplyPathForRoute("/divisions/codex")).toBe(APPLY_URL);
    expect(getApplyPathForRoute("/courses/bachelor-of-physiotherapy")).toBe(APPLY_URL);
    expect(getApplyPathForRoute("/")).toBe(APPLY_URL);
  });
});
