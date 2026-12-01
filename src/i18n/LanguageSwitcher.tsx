import { useEffect, useRef, useState } from "react";
import { Check, Languages } from "lucide-react";
import { LANGUAGES } from "./languages";
import { useLanguage } from "./LanguageProvider";

/**
 * Small globe-style button that switches the whole site between English, Kannada and Hindi.
 * Marked `notranslate` so the language names always stay in their own script.
 */
const LanguageSwitcher = ({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) => {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const btnTone =
    tone === "dark"
      ? "border-white/30 text-white hover:bg-white/10"
      : "border-border text-foreground hover:border-primary hover:text-primary";

  return (
    <div ref={ref} className={`relative notranslate ${className}`} translate="no">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${current.short} – ${t("header.language")} (${current.english})`}
        className={`flex h-9 min-w-[2.25rem] items-center justify-center gap-1 rounded-full border px-2 text-xs font-semibold transition-colors ${btnTone}`}
      >
        <Languages className="h-4 w-4" aria-hidden />
        <span>{current.short}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t("lang.title")}
          className="absolute right-0 top-full z-[60] mt-2 w-44 overflow-hidden rounded-xl border border-border bg-card py-1 text-foreground shadow-large"
        >
          {LANGUAGES.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                type="button"
                lang={l.code}
                onClick={() => {
                  setOpen(false);
                  setLang(l.code);
                }}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-muted ${
                  l.code === lang ? "font-semibold text-primary" : ""
                }`}
              >
                <span>
                  {l.label}
                  {l.code !== "en" && <span className="ml-2 text-xs text-muted-foreground">{l.english}</span>}
                </span>
                {l.code === lang && <Check className="h-4 w-4" aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher;
