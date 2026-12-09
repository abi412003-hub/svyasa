import { describe, expect, it, vi } from "vitest";
import { mapCourseRow, mapOverview } from "@/hooks/useSupabaseCourses";
import { APPLY_URL, getApplyPath } from "@/lib/applyLink";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

describe("course campus", () => {
  it("puts BNYS at the Prashanti campus, whatever its database record says", () => {
    const bnys = mapCourseRow({ slug: "bnys", campus_type: "gcc" });
    expect(bnys.campusType).toBe("prashanti");
    expect(getApplyPath(bnys)).toBe(APPLY_URL);
  });

  it("leaves other courses at their own campus", () => {
    expect(mapCourseRow({ slug: "bachelor-of-occupational-therapy", campus_type: "gcc" }).campusType).toBe("gcc");
    expect(mapCourseRow({ slug: "doctor-of-medicine-yoga", campus_type: "prashanti" }).campusType).toBe("prashanti");
  });
});

describe("course overview text", () => {
  it("drops enquiry-form leftovers copied from the old website", () => {
    const body =
      "**Healing Through Harmony.**\n\nThe BNYS program is a 5.5-year degree.\n\nGet Detailed information about the BNYS Program\n\nFill this form\n\n__\n\n__\n\n__\n\n__\n\nSubmit";
    expect(mapOverview([{ heading: "Overview", body }])).toEqual([
      "**Healing Through Harmony.**",
      "The BNYS program is a 5.5-year degree.",
    ]);
  });

  it("keeps ordinary paragraphs, including ones that mention submitting", () => {
    const text = ["Students submit a dissertation in the final year.", "Fill your passion with purpose."];
    expect(mapOverview(text)).toEqual(text);
  });
});
