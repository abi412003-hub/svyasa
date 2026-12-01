export type Lang = "en" | "kn" | "hi";

export const LANGUAGES: { code: Lang; label: string; short: string; english: string }[] = [
  { code: "en", label: "English", short: "EN", english: "English" },
  { code: "kn", label: "ಕನ್ನಡ", short: "ಕ", english: "Kannada" },
  { code: "hi", label: "हिंदी", short: "हि", english: "Hindi" },
];

export const isLang = (v: unknown): v is Lang => v === "en" || v === "kn" || v === "hi";
