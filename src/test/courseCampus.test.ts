import { describe, expect, it, vi } from "vitest";
import { mapCourseRow } from "@/hooks/useSupabaseCourses";
import { getApplyPath } from "@/lib/applyLink";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

describe("course campus", () => {
  it("puts BNYS at the Prashanti campus, whatever its database record says", () => {
    const bnys = mapCourseRow({ slug: "bnys", campus_type: "gcc" });
    expect(bnys.campusType).toBe("prashanti");
    expect(getApplyPath(bnys)).toBe("/apply/prashanti-campus?course=bnys#apply-form");
  });

  it("leaves other courses at their own campus", () => {
    expect(mapCourseRow({ slug: "bachelor-of-occupational-therapy", campus_type: "gcc" }).campusType).toBe("gcc");
    expect(mapCourseRow({ slug: "doctor-of-medicine-yoga", campus_type: "prashanti" }).campusType).toBe("prashanti");
  });
});
