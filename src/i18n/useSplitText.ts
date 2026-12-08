import { useCallback } from "react";
import { useLanguage } from "./LanguageProvider";

/**
 * Animated headings split their text into letters or words. In English that is fine,
 * but the automatic translator then translates every fragment on its own and the result
 * is gibberish ("Campus Life" → letter-by-letter Kannada). In Kannada/Hindi we hand back
 * the whole sentence as one piece so it is translated as a sentence.
 */
export const useSplitText = () => {
  const { lang } = useLanguage();
  return useCallback(
    (text: string, separator: string): string[] => (lang === "en" ? text.split(separator) : [text]),
    [lang],
  );
};
