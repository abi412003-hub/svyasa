import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { isLang, type Lang } from "./languages";
import { dictionaries } from "./dictionaries";
import { applyAutoTranslate } from "./autoTranslate";

const STORAGE_KEY = "svyasa-lang";

const FONT_HREF: Record<Exclude<Lang, "en">, string> = {
  kn: "https://fonts.googleapis.com/css2?family=Noto+Sans+Kannada:wght@400;500;600;700&display=swap",
  hi: "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap",
};

const readInitialLang = (): Lang => {
  if (typeof window === "undefined") return "en";
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isLang(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* storage blocked: fall back to English */
  }
  return "en";
};

const loadScriptFont = (lang: Lang) => {
  if (lang === "en") return;
  const id = `svyasa-font-${lang}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = FONT_HREF[lang];
  document.head.appendChild(link);
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (keyOrPhrase: string) => string };

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => undefined,
  t: (k) => dictionaries.en[k] ?? k,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  // First load: apply a saved / linked language. `<html lang>` stays "en" until the
  // translation starts (see applyAutoTranslate), so Chrome does not translate it back.
  useEffect(() => {
    loadScriptFont(lang);
    applyAutoTranslate(lang, { initial: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState((prev) => {
      if (prev === next) return prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      document.documentElement.lang = next;
      loadScriptFont(next);
      applyAutoTranslate(next);
      return next;
    });
  }, []);

  const t = useCallback(
    (k: string) => dictionaries[lang][k] ?? dictionaries.en[k] ?? k,
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);

/** `t("hero.apply")` for keyed strings, or `t("About Us")` for menu labels kept in English in the data. */
export const useT = () => useContext(LanguageContext).t;

/**
 * Same as useT, but for text placed in the page: in Kannada/Hindi the hand-written
 * translation is shielded from the automatic engine so it is never re-translated.
 */
export const useTx = () => {
  const { lang, t } = useContext(LanguageContext);
  return useCallback(
    (k: string): ReactNode =>
      lang === "en" ? t(k) : (
        <span translate="no" className="notranslate">
          {t(k)}
        </span>
      ),
    [lang, t],
  );
};
