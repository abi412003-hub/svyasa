import { useEffect, useMemo, useRef, useState } from "react";
import { LocateFixed, MapPin, Play, Globe2 } from "lucide-react";
import "./vtI18n";
import svyasaLogo from "@/assets/svyasa-logo.svg";
import { distanceKm, virtualTours } from "@/data/virtualTours";
import { useGeoLocation } from "@/hooks/useGeoLocation";
import { useT, useTx } from "@/i18n/LanguageProvider";
import Icon360 from "./Icon360";
import TourViewer, { type ViewerMode } from "./TourViewer";

const campus = virtualTours[0]; // Prashanti Kutiram, Jigani — the University campus

/**
 * Home-page 360° tour: one small University card that hangs from a pin and gently swings.
 * The tour opens in place, in the full-screen viewer.
 */
const TourSpotlight = () => {
  const t = useT();
  const tx = useTx();
  const { pos, locate } = useGeoLocation();
  const [viewer, setViewer] = useState<ViewerMode | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Ask for location once the section comes into view (not on page load), to show the distance.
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

  return (
    <section ref={sectionRef} id="virtual-tour" className="scroll-mt-28 overflow-hidden bg-cream py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{tx("vt.band.eyebrow")}</p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-navy md:text-4xl">{tx("vt.spot.title")}</h2>
          <p className="mt-3 text-muted-foreground">{tx("vt.spot.text")}</p>
        </div>

        {/* The hanging card */}
        <div className="relative mx-auto mt-4 w-full max-w-[320px] pt-10">
          <div className="tour-swing relative">
            {/* Pin and cords */}
            <div className="pointer-events-none absolute -top-10 left-0 right-0 h-10" aria-hidden>
              <svg viewBox="0 0 320 40" preserveAspectRatio="none" className="h-full w-full">
                <path d="M160 5 L40 40 M160 5 L280 40" stroke="hsl(var(--gold))" strokeWidth="2" fill="none" />
              </svg>
              <span className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-gradient-to-br from-gold-light to-gold shadow-md ring-2 ring-white" />
            </div>

            <article className="group relative overflow-hidden rounded-3xl bg-navy text-white shadow-[0_24px_48px_-18px_rgba(16,36,62,0.6)] ring-1 ring-white/10 transition-transform duration-500 hover:-translate-y-1">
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

              <div className="pointer-events-none relative z-[2] flex flex-col p-5">
                <header className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em]">
                    {tx("vt.university")}
                  </span>
                  <img src={svyasaLogo} alt="S-VYASA" width={300} height={63} className="h-8 w-auto rounded-md bg-white px-1.5 py-1 shadow" />
                </header>
                <h3 className="mt-3 font-heading text-xl font-bold leading-tight">{campus.place}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                  <MapPin className="h-3.5 w-3.5 text-gold-light" aria-hidden />
                  {campus.city}, {campus.state}
                  {distance != null && (
                    <span className="ml-auto inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white/15 px-2 py-0.5 font-semibold text-white">
                      <LocateFixed className="h-3 w-3 text-gold-light" aria-hidden />
                      {distance < 100 ? distance.toFixed(1) : Math.round(distance)} km
                    </span>
                  )}
                </p>

                {/* 360 mark */}
                <div className="relative mx-auto my-4 flex h-28 w-28 items-center justify-center">
                  <span className="absolute inset-3 rounded-full bg-primary/40 blur-xl animate-pulse-slow" aria-hidden />
                  <span className="tour-orbit absolute inset-0 rounded-full border-2 border-dashed border-gold-light/60" aria-hidden />
                  <span className="absolute inset-2 rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur-sm" aria-hidden />
                  <Icon360 className="relative h-12 w-20 text-white drop-shadow-[0_3px_10px_rgba(233,104,46,0.8)] transition-transform duration-700 group-hover:scale-110" />
                </div>

                <p className="text-center text-xs font-medium text-white/90">
                  <span className="text-base font-bold text-gold-light">{campus.scenes}</span> {tx("vt.scenes")}
                </p>

                <footer className="pointer-events-auto mt-4 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewer("google")}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-white/70 px-3.5 py-1.5 text-xs font-semibold transition-colors hover:bg-white hover:text-navy"
                  >
                    <Globe2 className="h-3.5 w-3.5" aria-hidden /> {tx("vt.mode.google")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewer("tour")}
                    className="relative isolate inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-1.5 text-xs font-semibold shadow-glow-saffron transition-transform hover:scale-105"
                  >
                    <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/50" aria-hidden />
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden /> {tx("vt.webTour")}
                  </button>
                </footer>
              </div>
            </article>
          </div>
        </div>
      </div>

      <TourViewer tour={viewer ? campus : null} initialMode={viewer ?? "tour"} onClose={() => setViewer(null)} />
    </section>
  );
};

export default TourSpotlight;
