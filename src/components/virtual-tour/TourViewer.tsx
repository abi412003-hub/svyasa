import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, Compass, Hand, Glasses, Map as MapIcon, Play, Loader2, ExternalLink } from "lucide-react";
import svyasaLogo from "@/assets/svyasa-logo.svg";
import { googleEmbedUrl, googleMapEmbedUrl, type VirtualTour } from "@/data/virtualTours";
import { useT, useTx } from "@/i18n/LanguageProvider";
import Icon360 from "./Icon360";
import type { TourMediaKind } from "./TourMedia";

// Gallery and videos opened from the icons inside the tour (loaded only when used).
const TourMedia = lazy(() => import("./TourMedia"));

export type ViewerMode = "tour" | "google" | "map";

type Props = { tour: VirtualTour | null; initialMode?: ViewerMode; onClose: () => void };

/**
 * Full-screen 360° viewer that stays on this site. It opens on our own start card;
 * the tour itself loads only when the visitor presses "Start the tour".
 */
const TourViewer = ({ tour, initialMode = "tour", onClose }: Props) => {
  const t = useT();
  const tx = useTx();
  const [mode, setMode] = useState<ViewerMode>(initialMode);
  const [started, setStarted] = useState(initialMode !== "tour");
  const [loaded, setLoaded] = useState(false);
  const [media, setMedia] = useState<TourMediaKind | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const mediaRef = useRef(media);
  mediaRef.current = media;

  // The tour player asks for the gallery or the videos with a message (it may be on another origin).
  useEffect(() => {
    if (!tour) return;
    const onMessage = (e: MessageEvent) => {
      if (!frameRef.current || e.source !== frameRef.current.contentWindow) return;
      const d = e.data as { source?: string; open?: string } | null;
      if (d?.source === "svyasa-tour" && (d.open === "gallery" || d.open === "video")) setMedia(d.open);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [tour]);

  useEffect(() => {
    setMode(initialMode);
    setStarted(initialMode !== "tour");
    setLoaded(false);
    setMedia(null);
  }, [tour, initialMode]);

  useEffect(() => {
    if (!tour) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mediaRef.current) setMedia(null);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [tour, onClose]);

  if (!tour) return null;

  const switchMode = (m: ViewerMode) => {
    setMode(m);
    setLoaded(false);
    setMedia(null);
    if (m !== "tour") setStarted(true);
  };

  const src = mode === "tour" ? tour.tourUrl : mode === "google" ? googleEmbedUrl(tour) : googleMapEmbedUrl(tour);
  const showIntro = mode === "tour" && !started;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${t("vt.title")} – ${tour.place}`}
      className="fixed inset-0 z-[100] flex flex-col bg-[#0b1320] text-white"
    >
      {/* Top bar */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-black/40 px-3 py-2 backdrop-blur md:px-5">
        <img src={svyasaLogo} alt="" aria-hidden className="hidden h-8 w-auto rounded bg-white px-1.5 py-1 sm:block" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold md:text-base">{tour.place}</p>
          <p className="truncate text-[11px] text-white/60">
            {tour.area} · {tour.city}, {tour.state}
          </p>
        </div>
        <div role="tablist" aria-label={t("vt.views")} className="flex rounded-full bg-white/10 p-1 text-xs font-semibold">
          {(["tour", "google", "map"] as const).map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={mode === m}
              type="button"
              onClick={() => switchMode(m)}
              className={`rounded-full px-3 py-1.5 transition-colors ${mode === m ? "bg-primary text-white" : "text-white/80 hover:text-white"}`}
            >
              {tx(`vt.mode.${m}`)}
            </button>
          ))}
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t("vt.close")}
          className="rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        {showIntro ? (
          /* Start card */
          <div className="absolute inset-0 flex items-center justify-center overflow-y-auto p-4">
            <img src={tour.cover} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-105 object-cover opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b1320]/60 via-[#0b1320]/70 to-[#0b1320]" aria-hidden />
            <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-md md:p-10">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/40 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-gold/30 blur-3xl" />
              <div className="relative">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 md:h-28 md:w-28">
                  <Icon360 className="h-14 w-24 text-[hsl(var(--saffron))] md:h-16 md:w-28" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">{tx("vt.eyebrow")}</p>
                <h2 className="mt-2 font-heading text-2xl font-bold leading-tight md:text-4xl">{tour.place}</h2>
                <p className="mt-3 text-sm text-white/80 md:text-base">
                  {tour.scenes} {tx("vt.scenesLead")}
                </p>
                <ul className="mt-5 flex flex-wrap justify-center gap-2">
                  {tour.highlights.slice(0, 8).map((h) => (
                    <li key={h} className="rounded-full bg-white/10 px-3 py-1 text-xs ring-1 ring-white/15">
                      {h}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setStarted(true)}
                  className="group relative mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-glow-saffron transition-transform hover:scale-[1.04] md:text-lg"
                >
                  <span className="absolute inset-0 animate-ping rounded-full bg-primary/40 motion-reduce:animate-none" aria-hidden />
                  <Play className="relative h-5 w-5 fill-current" aria-hidden />
                  <span className="relative">{tx("vt.start")}</span>
                </button>
                <ul className="mt-6 grid grid-cols-3 gap-2 text-[11px] text-white/70 md:text-xs">
                  <li className="flex flex-col items-center gap-1">
                    <Hand className="h-4 w-4" aria-hidden />
                    {tx("vt.hint.drag")}
                  </li>
                  <li className="flex flex-col items-center gap-1">
                    <Compass className="h-4 w-4" aria-hidden />
                    {tx("vt.hint.move")}
                  </li>
                  <li className="flex flex-col items-center gap-1">
                    <Glasses className="h-4 w-4" aria-hidden />
                    {tx("vt.hint.vr")}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <>
            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/70" aria-live="polite">
                <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden />
                <span className="text-sm">{tx("vt.loading")}</span>
              </div>
            )}
            <iframe
              ref={frameRef}
              key={src}
              src={src}
              title={`${t(`vt.mode.${mode}`)} – ${tour.place}`}
              onLoad={() => setLoaded(true)}
              allow="autoplay; fullscreen; xr-spatial-tracking; gyroscope; accelerometer; magnetometer"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
            />
            {mode !== "tour" && (
              <a
                href={mode === "google" ? tour.googleUrl : tour.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs backdrop-blur hover:bg-black/80"
              >
                <MapIcon className="h-3.5 w-3.5" aria-hidden /> {tx("vt.openMaps")} <ExternalLink className="h-3 w-3" aria-hidden />
              </a>
            )}
          </>
        )}
        {media && (
          <Suspense fallback={null}>
            <TourMedia kind={media} onClose={() => setMedia(null)} />
          </Suspense>
        )}
      </div>
    </div>,
    document.body,
  );
};

export default TourViewer;
