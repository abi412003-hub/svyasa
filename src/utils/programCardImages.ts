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
