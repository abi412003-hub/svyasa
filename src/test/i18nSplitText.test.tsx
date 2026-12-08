import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { useSplitText } from "@/i18n/useSplitText";
import { INITIAL_TRANSLATE_DELAY_MS } from "@/i18n/autoTranslate";

const Heading = () => {
  const splitText = useSplitText();
  return (
    <h2 data-testid="heading">
      {splitText("Campus Life", "").map((c, i) => (
        <span key={i}>{c}</span>
      ))}
    </h2>
  );
};

const renderIn = (lang: "en" | "kn" | "hi") => {
  window.localStorage.setItem("svyasa-lang", lang);
  return render(
    <LanguageProvider>
      <Heading />
    </LanguageProvider>,
  );
};

describe("animated headings in other languages", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    document.getElementById("svyasa-gt-script")?.remove();
  });
  afterEach(() => vi.useRealTimers());

  it("splits letter by letter in English", () => {
    renderIn("en");
    expect(screen.getByTestId("heading").querySelectorAll("span")).toHaveLength("Campus Life".length);
  });

  it.each(["kn", "hi"] as const)("keeps the heading whole in %s so it is translated as a sentence", (lang) => {
    renderIn(lang);
    const spans = screen.getByTestId("heading").querySelectorAll("span");
    expect(spans).toHaveLength(1);
    expect(spans[0].textContent).toBe("Campus Life");
  });

  it("starts the Kannada translation only after Chrome has seen the English page", () => {
    vi.useFakeTimers();
    renderIn("kn");
    // Straight after loading, the page still says it is English and no translator is loaded.
    expect(document.documentElement.lang).toBe("en");
    expect(document.getElementById("svyasa-gt-script")).toBeNull();

    act(() => {
      vi.advanceTimersByTime(INITIAL_TRANSLATE_DELAY_MS + 10);
    });
    expect(document.documentElement.lang).toBe("kn");
    expect(document.getElementById("svyasa-gt-script")).not.toBeNull();
  });
});
