import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

// The Academic Council list is collapsed on the page, so read its entries from the source.
const source = fs.readFileSync(path.resolve(__dirname, "../pages/Administration.tsx"), "utf8");
const block = source.slice(source.indexOf("const academicCouncilMembers"), source.indexOf("];", source.indexOf("const academicCouncilMembers")));
const members = [...block.matchAll(/name: "([^"]+)"[\s\S]*?photo: ([^\r\n]+?),?\r?\n/g)].map((m) => ({
  name: m[1],
  photo: m[2].trim(),
}));
const photoOf = (name: string) => members.find((m) => m.name === name)?.photo;

// No photo of these three exists in the project or on svyasa.edu.in yet.
const NO_PHOTO_YET = ["Prof. Narayan Behra", "Dr. Muralidhar Kanchi", "Prof. S. Raghunathan"];

describe("Academic Council photos on /administration", () => {
  it("reads every member", () => {
    expect(members).toHaveLength(9);
  });

  it("uses real photos for Manjunath, Sridhar S and Nagarathna", () => {
    expect(photoOf("Dr. N. K. Manjunath")).toBe('AIIU("1771457392679-ig24wth6fjs.JPG")');
    expect(photoOf("Dr. Sridhar S")).toBe("ecSridharSubramanianPhoto");
    expect(photoOf("Prof. R. Nagarathna")).toBe("ecNagarathnaPhoto");
  });

  it("no longer points at the two deleted Supabase files or at initials, except where no photo exists", () => {
    expect(block).not.toMatch(/0j6fqagz5c5|v94tu13p01/);
    const initials = members.filter((m) => m.photo.includes("ui-avatars")).map((m) => m.name);
    expect(initials.sort()).toEqual([...NO_PHOTO_YET].sort());
  });
});
