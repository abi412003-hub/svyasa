// One photo per programme category (src/assets/program-cards/<slug>.jpg).
// Used by the homepage programme cards and as the hero background on /programs/<slug>.
const programCardImages = import.meta.glob<string>("/src/assets/program-cards/*.jpg", {
  eager: true,
  import: "default",
});

export const programCardImageMap: Record<string, string> = Object.fromEntries(
  Object.entries(programCardImages).map(([path, src]) => [path.split("/").pop()!.replace(/\.jpg$/, ""), src]),
);

export const getProgramCardImage = (slug: string): string | undefined => programCardImageMap[slug];

// Where the people (or the subject) are in each photo, as a CSS position, so crops keep faces in frame.
const programCardFocus: Record<string, string> = {
  bca: "65% 25%",
  bba: "35% 20%",
  bcom: "75% 30%",
  bsc: "50% 30%",
  btech: "60% 28%",
  mba: "50% 40%",
  mca: "50% 30%",
  msc: "45% 30%",
  "phd-programmes": "50% 45%",
  "dsc-dlitt": "50% 60%",
  "yoga-programmes": "50% 45%",
  "allied-sciences": "55% 40%",
};

export const getProgramCardFocus = (slug: string): string => programCardFocus[slug] ?? "50% 35%";
