import { useEffect, useMemo, useRef, useState } from "react";
import { LocateFixed, MapPin, MapPinOff, Play, Globe2, SearchX } from "lucide-react";
import "./vtI18n";
import svyasaLogo from "@/assets/svyasa-logo.svg";
import { distanceKm, virtualTours } from "@/data/virtualTours";
import { useGeoLocation } from "@/hooks/useGeoLocation";
import { useT, useTx } from "@/i18n/LanguageProvider";
import Icon360 from "./Icon360";
import TourViewer, { type ViewerMode } from "./TourViewer";

const RADII = ["5", "10", "20", "50"] as const;
const campus = virtualTours[0]; // Prashanti Kutiram, Jigani — the University campus

/**
 * Home-page 360° tour: a single University card that hangs from a pin and gently swings.
 * The tour opens in place, in the full-screen viewer.
 */
const TourSpotlight = () => {
  const t = useT();
  const tx = useTx();
  const { pos, state, locate } = useGeoLocation();
  const [radius, setRadius] = useState("");
  const [sort, setSort] = useState<"near" | "az">("near");
  const [viewer, setViewer] = useState<ViewerMode | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Ask for location once the section comes into view (not on page load).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          locate();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [locate]);

  const distance = useMemo(() => (pos ? distanceKm(pos.lat, pos.lng, campus.lat, campus.lng) : null), [pos]);
  const outOfRange = !!radius && radius !== "50" && distance != null && distance >= Number(radius);

  const onRadius = (value: string) => {
    setRadius(value);
    if (!pos) locate();
  };

  return (
    <section ref={sectionRef} id="virtual-tour" className="scroll-mt-28 overflow-hidden bg-cream py-14 md:py-20">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{tx("vt.band.eyebrow")}</p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-navy md:text-4xl">{tx("vt.spot.title")}</h2>
          <p className="mt-3 text-muted-foreground">{tx("vt.spot.text")}</p>
        </div>

        {/* Controls */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={locate}
            aria-pressed={state === "granted"}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-primary/90"
          >
            <LocateFixed className={`h-4 w-4 ${state === "asking" ? "animate-pulse" : ""}`} aria-hidden />
            {tx("vt.current")}
          </button>
          <label className="sm:w-48">
            <span className="sr-only">{t("vt.radius")}</span>
            <select
              value={radius}
              onChange={(e) => onRadius(e.target.value)}
              className="h-full w-full rounded-md border border-border bg-white px-4 py-3 text-sm shadow-sm"
            >
              <option value="" disabled>
                {t("vt.radius")}
              </option>
              {RADII.map((r) => (
                <option key={r} value={r}>
                  {r === "50" ? "50+ Km" : `${r} Km`}
                </option>
              ))}
            </select>
          </label>
          <label className="sm:w-48">
            <span className="sr-only">{t("vt.sort")}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="h-full w-full rounded-md border border-border bg-white px-4 py-3 text-sm shadow-sm"
            >
              <option value="near">{t("vt.nearest")}</option>
              <option value="az">A-Z</option>
            </select>
          </label>
        </div>

        {(state === "denied" || state === "unsupported") && (
          <p className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900" role="status">
            <MapPinOff className="h-4 w-4 shrink-0" aria-hidden />
            {tx(state === "denied" ? "vt.denied" : "vt.unsupported")}
          </p>
        )}

        {outOfRange ? (
          <div className="mx-auto mt-12 flex max-w-md flex-col items-center rounded-3xl bg-white px-6 py-12 text-center shadow-soft">
            <SearchX className="h-12 w-12 text-muted-foreground/50" aria-hidden />
            <h3 className="mt-4 text-xl font-semibold">{tx("vt.empty.title")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {tx("vt.radiusEmpty")} ({radius} km · {distance?.toFixed(1)} km)
            </p>
            <button
              type="button"
              onClick={() => setRadius("50")}
              className="mt-5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/90"
            >
              {tx("vt.widen")}
            </button>
          </div>
        ) : (
          /* The hanging card */
          <div className="relative mx-auto mt-6 w-full max-w-[560px] pt-14">
            <div className="tour-swing relative">
              {/* Pin and cords */}
              <div className="pointer-events-none absolute -top-14 left-0 right-0 h-14" aria-hidden>
                <svg viewBox="0 0 560 56" preserveAspectRatio="none" className="h-full w-full">
                  <path d="M280 6 L60 56 M280 6 L500 56" stroke="hsl(var(--gold))" strokeWidth="2.5" fill="none" />
                </svg>
                <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-br from-gold-light to-gold shadow-md ring-2 ring-white" />
              </div>

              <article className="tour-card group relative overflow-hidden rounded-[28px] bg-navy text-white shadow-[0_30px_60px_-20px_rgba(16,36,62,0.55)] ring-1 ring-white/10 transition-transform duration-500 hover:-translate-y-1.5">
                <img
                  src={campus.cover}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-[1.5s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/55 to-navy/95" aria-hidden />
                <div className="tour-shine pointer-events-none absolute inset-0" aria-hidden />

                {/* Whole card opens the tour */}
                <button
                  type="button"
                  onClick={() => setViewer("tour")}
                  aria-label={`${t("vt.webTour")}: ${campus.place}`}
                  className="absolute inset-0 z-[1] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-gold"
                />

                <div className="pointer-events-none relative z-[2] flex flex-col p-6 sm:p-8">
                  <header className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em]">
                        {tx("vt.university")}
                      </span>
                      <h3 className="mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl">{campus.place}</h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
                        <MapPin className="h-4 w-4 text-gold-light" aria-hidden />
                        {campus.city}, {campus.state}
                      </p>
                      {distance != null && (
                        <p className="mt-2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">
                          <LocateFixed className="h-3.5 w-3.5 text-gold-light" aria-hidden />
                          {distance < 100 ? distance.toFixed(2) : Math.round(distance)} km {tx("vt.away")}
                        </p>
                      )}
                    </div>
                    <img src={svyasaLogo} alt="S-VYASA" width={300} height={63} className="h-10 w-auto shrink-0 rounded-lg bg-white px-2 py-1.5 shadow sm:h-12" />
                  </header>

                  {/* 360 mark */}
                  <div className="relative mx-auto my-6 flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
                    <span className="absolute inset-4 rounded-full bg-primary/40 blur-2xl animate-pulse-slow" aria-hidden />
                    <span className="tour-orbit absolute inset-0 rounded-full border-2 border-dashed border-gold-light/60" aria-hidden />
                    <span className="absolute inset-3 rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur-sm" aria-hidden />
                    <Icon360 className="relative h-20 w-32 text-white drop-shadow-[0_4px_12px_rgba(233,104,46,0.8)] transition-transform duration-700 group-hover:scale-110 sm:h-24 sm:w-36" />
                  </div>

                  <p className="text-center text-sm font-medium text-white/90">
                    <span className="text-lg font-bold text-gold-light">{campus.scenes}</span> {tx("vt.scenes")}
                  </p>
                  <ul className="mt-3 flex flex-wrap justify-center gap-2">
                    {campus.highlights.slice(0, 4).map((h) => (
                      <li key={h} className="rounded-full bg-white/10 px-3 py-1 text-xs ring-1 ring-white/20">
                        {h}
                      </li>
                    ))}
                  </ul>

                  <footer className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setViewer("google")}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white hover:text-navy"
                    >
                      <Globe2 className="h-4 w-4" aria-hidden /> {tx("vt.mode.google")}
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewer("tour")}
                      className="relative isolate inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold shadow-glow-saffron transition-transform hover:scale-105"
                    >
                      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/50" aria-hidden />
                      <Play className="h-4 w-4 fill-current" aria-hidden /> {tx("vt.webTour")}
                    </button>
                  </footer>
                </div>
              </article>
            </div>
          </div>
        )}
      </div>

      <TourViewer tour={viewer ? campus : null} initialMode={viewer ?? "tour"} onClose={() => setViewer(null)} />
    </section>
  );
};

export default TourSpotlight;
