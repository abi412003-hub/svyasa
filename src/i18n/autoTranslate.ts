/**
 * Machine translation for everything that is not hand-translated (page bodies,
 * course data, news, database content). Google's website translator is loaded
 * only after a visitor picks Kannada or Hindi, so English visitors pay nothing.
 * Our own language switcher drives it; Google's bar and tooltips are hidden in CSS.
 */
import type { Lang } from "./languages";

declare global {
  interface Window {
    google?: { translate?: { TranslateElement: new (opts: object, id: string) => unknown } };
    __svyasaGtInit?: () => void;
  }
}

const SCRIPT_ID = "svyasa-gt-script";
const HOLDER_ID = "google_translate_element";
let loading: Promise<void> | null = null;

const setCookie = (value: string | null) => {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`];
  // Also clear on the parent domain (e.g. .vercel.app is a public suffix, so skip it there).
  const parts = host.split(".");
  if (parts.length > 2 && !host.endsWith("vercel.app")) domains.push(`.${parts.slice(-2).join(".")}`);
  for (const d of domains) {
    const domain = d ? `;domain=${d}` : "";
    document.cookie = value
      ? `googtrans=${value};path=/${domain}`
      : `googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT${domain}`;
  }
};

const loadEngine = () => {
  if (loading) return loading;
  loading = new Promise<void>((resolve) => {
    if (!document.getElementById(HOLDER_ID)) {
      const holder = document.createElement("div");
      holder.id = HOLDER_ID;
      holder.setAttribute("aria-hidden", "true");
      holder.style.display = "none";
      document.body.appendChild(holder);
    }
    window.__svyasaGtInit = () => {
      const TE = window.google?.translate?.TranslateElement;
      if (TE) new TE({ pageLanguage: "en", includedLanguages: "kn,hi", autoDisplay: false }, HOLDER_ID);
      resolve();
    };
    const s = document.createElement("script");
    s.id = SCRIPT_ID;
    s.async = true;
    s.src = "https://translate.google.com/translate_a/element.js?cb=__svyasaGtInit";
    s.onerror = () => resolve();
    document.head.appendChild(s);
  });
  return loading;
};

/** Point Google's hidden language select at `lang` (used when switching between kn and hi). */
const selectInCombo = (lang: Lang, tries = 40) => {
  const combo = document.querySelector<HTMLSelectElement>("select.goog-te-combo");
  if (!combo) {
    if (tries > 0) window.setTimeout(() => selectInCombo(lang, tries - 1), 150);
    return;
  }
  if (combo.value !== lang) {
    combo.value = lang;
    combo.dispatchEvent(new Event("change"));
  }
};

/**
 * How long after the page's `load` event a saved Kannada/Hindi choice is applied.
 * Chrome decides a page's language once, shortly after it loads. If it already finds
 * Kannada (or `<html lang="kn">`), visitors whose Chrome is set to "Always translate
 * Kannada" get the page silently translated back into English on top of ours.
 * Letting Chrome see the English page first, then translating, avoids that.
 */
export const INITIAL_TRANSLATE_DELAY_MS = 2000;

const afterChromeLanguageCheck = (run: () => void) => {
  const later = () => window.setTimeout(run, INITIAL_TRANSLATE_DELAY_MS);
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });
};

export const applyAutoTranslate = (lang: Lang, { initial = false } = {}) => {
  if (lang === "en") {
    setCookie(null);
    document.documentElement.lang = "en";
    // Undoing Google's DOM rewrite cleanly needs a fresh page.
    if (!initial && document.getElementById(SCRIPT_ID)) window.location.reload();
    return;
  }
  setCookie(`/en/${lang}`);
  // Already translated into the other Indian language: start clean, so React and
  // Google never fight over text nodes that were rewritten for the previous language.
  if (!initial && document.getElementById(SCRIPT_ID)) {
    window.location.reload();
    return;
  }
  const start = () => {
    document.documentElement.lang = lang; // also switches on the Kannada/Hindi fonts (index.css)
    loadEngine().then(() => selectInCombo(lang));
  };
  if (initial) afterChromeLanguageCheck(start);
  else start();
};
