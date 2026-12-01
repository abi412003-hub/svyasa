import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Images, Pause, Play, PlayCircle, X } from "lucide-react";
import "./vtI18n";
import { EVENT_PHOTO_EYEBROW, eventPhotos } from "@/data/eventPhotos";
import { jubileePhotos } from "@/data/jubileeEvents";
import { newsVideos } from "@/components/news-events/newsVideosData";
import { useT, useTx } from "@/i18n/LanguageProvider";

export type TourMediaKind = "gallery" | "video";

/** How long each photo stays on screen in the auto-scrolling gallery (ms). */
const SLIDE_MS = 3500;

/** Every event photo on the website: the Prime Minister's visit first, then the Golden Jubilee events. */
const photos = [
  ...eventPhotos.map((p) => ({ src: p.src, caption: p.caption, event: EVENT_PHOTO_EYEBROW })),
  ...jubileePhotos.map((p) => ({ src: p.src, caption: p.caption, event: p.event })),
];

/** The Prime Minister's videos from the News & Events page. */
const pmVideos = newsVideos.flatMap((v) =>
  v.type === "youtube" && /\bPM\b|Prime Minister/.test(v.title) ? [{ id: v.videoId, title: v.title }] : [],
);

type Props = { kind: TourMediaKind | null; onClose: () => void };

/** Gallery and video panels opened from the icons inside the 360° tour. */
const TourMedia = ({ kind, onClose }: Props) => {
  if (!kind) return null;
  return (
    <div className="absolute inset-0 z-20 flex flex-col bg-[#0b1320]/95 text-white backdrop-blur-md animate-fade-in">
      {kind === "gallery" ? <Gallery onClose={onClose} /> : <Videos onClose={onClose} />}
    </div>
  );
};

const Header = ({ icon, title, text, onClose }: { icon: React.ReactNode; title: React.ReactNode; text?: React.ReactNode; onClose: () => void }) => {
  const t = useT();
  return (
    <div className="flex items-center gap-3 px-4 pb-2 pt-3 md:px-6">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary">{icon}</span>
      <div className="min-w-0 flex-1">
        <h2 className="truncate font-heading text-base font-bold md:text-xl">{title}</h2>
        {text && <p className="truncate text-xs text-white/60">{text}</p>}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label={t("vt.m.close")}
        className="rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
    </div>
  );
};

const Gallery = ({ onClose }: { onClose: () => void }) => {
  const t = useT();
  const tx = useTx();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const count = photos.length;

  const go = useCallback((d: number) => setIndex((i) => (i + d + count) % count), [count]);

  // Auto-scroll through the photos.
  useEffect(() => {
    if (!playing || hold) return;
    const id = window.setTimeout(() => go(1), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [playing, hold, index, go]);

  // Keep the current thumbnail in view, and preload the next photo.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (strip && thumb) {
      strip.scrollTo({ left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2, behavior: "smooth" });
    }
    const next = new Image();
    next.src = photos[(index + 1) % count].src;
  }, [index, count]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const photo = photos[index];

  return (
    <>
      <Header icon={<Images className="h-4 w-4" aria-hidden />} title={tx("vt.m.gallery")} text={tx("vt.m.galleryText")} onClose={onClose} />

      {/* Current photo */}
      <div
        className="relative mx-3 flex-1 overflow-hidden rounded-2xl bg-black/40 md:mx-6"
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onTouchStart={() => setHold(true)}
        onTouchEnd={() => setHold(false)}
      >
        <img
          key={photo.src}
          src={photo.src}
          alt={t(photo.caption)}
          className="absolute inset-0 h-full w-full object-contain animate-fade-in"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-4 pb-4 pt-12 md:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light line-clamp-1">{photo.event}</p>
          <p className="mt-1 text-sm font-medium md:text-base">{tx(photo.caption)}</p>
        </div>
        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold tabular-nums">
          {index + 1} / {count}
        </span>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t("vt.m.prev")}
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 transition-colors hover:bg-primary md:left-4 md:p-3"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t("vt.m.next")}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 transition-colors hover:bg-primary md:right-4 md:p-3"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>

        {/* Time until the next photo */}
        {playing && !hold && (
          <span
            key={`bar-${index}`}
            aria-hidden
            className="absolute left-0 top-0 h-1 bg-primary"
            style={{ animation: `tour-progress ${SLIDE_MS}ms linear forwards` }}
          />
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex items-center gap-2 px-3 py-3 md:px-6">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={t(playing ? "vt.m.pause" : "vt.m.play")}
          aria-pressed={playing}
          className="shrink-0 rounded-full bg-primary p-2.5 shadow-glow-saffron transition-transform hover:scale-105"
        >
          {playing ? <Pause className="h-4 w-4 fill-current" aria-hidden /> : <Play className="h-4 w-4 fill-current" aria-hidden />}
        </button>
        <div ref={stripRef} className="scrollbar-hide relative flex flex-1 gap-2 overflow-x-auto">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${i + 1}. ${t(p.caption)}`}
              aria-current={i === index}
              className={`h-12 w-[4.5rem] shrink-0 overflow-hidden rounded-lg ring-2 transition md:h-14 md:w-20 ${
                i === index ? "opacity-100 ring-primary" : "opacity-50 ring-transparent hover:opacity-90"
              }`}
            >
              <img src={p.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

const Videos = ({ onClose }: { onClose: () => void }) => {
  const tx = useTx();
  const [current, setCurrent] = useState(0);
  const video = pmVideos[current];
  const src = useMemo(() => {
    // The playlist must start with the chosen video, or YouTube starts on the second one.
    const queue = [...pmVideos.slice(current), ...pmVideos.slice(0, current)].map((v) => v.id).join(",");
    return `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&playlist=${queue}`;
  }, [current, video.id]);

  return (
    <>
      <Header icon={<PlayCircle className="h-4 w-4" aria-hidden />} title={tx("vt.m.videos")} text={video.title} onClose={onClose} />
      <div className="flex min-h-0 flex-1 flex-col gap-3 px-3 pb-3 md:flex-row md:px-6 md:pb-5">
        <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-2xl bg-black">
          <iframe
            key={src}
            src={src}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
        <ul className="scrollbar-hide flex shrink-0 gap-2 overflow-x-auto md:w-80 md:flex-col md:overflow-y-auto md:overflow-x-hidden">
          {pmVideos.map((v, i) => (
            <li key={v.id} className="w-56 shrink-0 md:w-auto">
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-current={i === current}
                className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors ${
                  i === current ? "bg-primary/90" : "bg-white/5 hover:bg-white/15"
                }`}
              >
                <span className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-black">
                  <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
                  <Play className="absolute inset-0 m-auto h-5 w-5 fill-white text-white drop-shadow" aria-hidden />
                </span>
                <span className="line-clamp-3 text-xs font-medium leading-snug">{v.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default TourMedia;
