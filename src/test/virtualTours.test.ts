import { describe, expect, it } from "vitest";
import { distanceKm, googleEmbedUrl, virtualTours } from "@/data/virtualTours";

describe("virtual tours", () => {
  it("measures distance between the Jigani campus and the Bengaluru city centre", () => {
    const [campus, city] = virtualTours;
    const d = distanceKm(campus.lat, campus.lng, city.lat, city.lng);
    expect(d).toBeGreaterThan(20);
    expect(d).toBeLessThan(26);
  });

  it("is zero at the same point and ~1,750 km from Bengaluru to New Delhi", () => {
    const [campus, , delhi] = virtualTours;
    expect(distanceKm(campus.lat, campus.lng, campus.lat, campus.lng)).toBe(0);
    const d = distanceKm(campus.lat, campus.lng, delhi.lat, delhi.lng);
    expect(d).toBeGreaterThan(1650);
    expect(d).toBeLessThan(1850);
  });

  it("builds a Google embed URL for every photosphere", () => {
    for (const t of virtualTours) {
      const url = googleEmbedUrl(t);
      expect(url).toMatch(/^https:\/\/www\.google\.com\/maps\/embed\?pb=!4v\d+!6m8!1m7!1sCAoS/);
      expect(url).toContain(`!1d${t.googlePano.lat}`);
    }
  });
});
