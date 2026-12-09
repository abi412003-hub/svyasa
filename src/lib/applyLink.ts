import type { Category, Course } from "@/data/courses";

/** The university's official online application form. Every "Apply Now" on the site opens it… */
export const APPLY_URL = "https://applynow.svyasa.edu.in/application-form-ug-pg-2026";

/** …except for CODE (Centre for Open & Distance Education) programmes, which have their own form. */
export const CODE_APPLY_URL =
  "https://svyasauniversity.dhi-edu.com/svyasa_online/#/pre-admission-angular/instructionPage;formName=pre_admission_registration;tenantId=svyasa_online";

const CODE_CATEGORY = "distance-learning";
const CODE_DIVISION = "code";

export type ApplyCampusSlug = "global-city-campus" | "prashanti-campus";

/** Campus slug for a course or category. */
export const campusSlugFor = (campusType: Course["campusType"] | Category["campusType"]): ApplyCampusSlug =>
  campusType === "gcc" ? "global-city-campus" : "prashanti-campus";

const isCodeCourse = (course: { slug: string; category?: string }) =>
  course.category === CODE_CATEGORY || course.slug.endsWith("-distance");

/** Where "Apply Now" goes for this course: the CODE form for distance programmes, else the official form. */
export const getApplyPath = (course: Pick<Course, "slug" | "campusType"> & { category?: string }) =>
  isCodeCourse(course) ? CODE_APPLY_URL : APPLY_URL;

/** Where "Apply Now" goes for this programme category. */
export const getCategoryApplyPath = (category: Pick<Category, "slug" | "campusType">) =>
  category.slug === CODE_CATEGORY ? CODE_APPLY_URL : APPLY_URL;

/** Where "Apply Now" goes on a division or school page. */
export const getDivisionApplyPath = (divisionSlug: string | undefined) =>
  divisionSlug === CODE_DIVISION ? CODE_APPLY_URL : APPLY_URL;

/** Where a site-wide "Apply Now" (e.g. the mobile action bar) goes on the current page. */
export const getApplyPathForRoute = (pathname: string) =>
  /^\/divisions\/code(\/|$)|^\/programs\/distance-learning(\/|$)|^\/courses\/[^/]+-distance\/?$/.test(pathname)
    ? CODE_APPLY_URL
    : APPLY_URL;
