import { useMemo } from "react";
import { BookOpen, Images, PlayCircle, Sparkles } from "lucide-react";
import { eventPhotos } from "@/data/eventPhotos";
import type { GalleryPhoto } from "@/components/gallery/galleryData";
import HighlightsReel from "@/components/news-events/HighlightsReel";
import { useT, useTx } from "@/i18n/LanguageProvider";

type Props = {
  /** Opens the shared lightbox with these photos at `index`. */
  onOpen: (photos: GalleryPhoto[], index: number) => void;
  /** Switches the page to the News tab, where the full story is. */
  onShowNews?: () => void;
};

/**
 * The Prime Minister's visit to Prashanti Kutiram (13 November 2026), shown first in the
 * Events tab: a short story, a featured photo, and the same gliding photo strip as the
 * Golden Jubilee highlights.
 */
const PMVisitShowcase = ({ onOpen, onShowNews }: Props) => {
  const t = useT();
  const tx = useTx();
  const photos: GalleryPhoto[] = useMemo(
    () => eventPhotos.map((p, i) => ({ id: `pm-visit-${i}`, src: p.src, alt: t(p.caption), category: t(p.caption) })),
    [t],
  );
  const featuredIndex = 1; // PM releasing the literature series
  const featured = photos[featuredIndex];

  const scrollToVideos = () => document.getElementById("watch-video")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      aria-labelledby="pm-visit-title"
      translate="no"
      className="notranslate relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-dark via-navy to-[#3a1d2e] p-5 text-white shadow-xl md:p-6"
    >
      {/* Soft saffron and gold light */}
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-gold to-primary" />

      <div className="relative grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            {tx("pm.eyebrow")}
          </p>
          <h2 id="pm-visit-title" className="font-heading text-2xl font-bold leading-tight md:text-4xl">
            {tx("pm.title")}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">{tx("pm.lead")}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-[15px]">{tx("pm.body")}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {(["pm.chip1", "pm.chip2", "pm.chip3"] as const).map((k) => (
              <li
                key={k}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 ring-1 ring-white/15"
              >
                <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden />
                {tx(k)}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            {onShowNews && (
              <button
                type="button"
                onClick={onShowNews}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow-saffron transition-transform hover:scale-[1.03]"
              >
                <BookOpen className="h-4 w-4" aria-hidden />
                {tx("pm.story")}
              </button>
            )}
            <button
              type="button"
              onClick={scrollToVideos}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <PlayCircle className="h-4 w-4" aria-hidden />
              {tx("pm.watch")}
            </button>
          </div>
        </div>

        {/* Featured photo */}
        <button
          type="button"
          onClick={() => onOpen(photos, featuredIndex)}
          className="group relative hidden overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/20 md:block"
          aria-label={featured.alt}
        >
          <img
            src={featured.src}
            alt={featured.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-12 text-left text-sm font-medium leading-snug">
            {featured.alt}
          </span>
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-xs backdrop-blur-sm">
            <Images className="h-3.5 w-3.5" aria-hidden />
            {photos.length} {tx("pm.photos")}
          </span>
        </button>
      </div>

      <div className="relative mt-6">
        <p className="mb-1 text-xs text-white/60">{tx("pm.hint")}</p>
        <HighlightsReel
          photos={photos}
          onOpen={(i) => onOpen(photos, i)}
          tileClassName="w-64 h-44 md:w-80 md:h-56"
        />
      </div>
    </section>
  );
};

export default PMVisitShowcase;
