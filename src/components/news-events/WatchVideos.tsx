import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Instagram, Play, Volume2, Youtube } from "lucide-react";
import { newsVideos, type NewsVideo } from "./newsVideosData";

/* ------------------------------------------------------------------ */
/* YouTube IFrame API loader (loaded once, only when a YouTube slide   */
/* actually needs to play)                                             */
/* ------------------------------------------------------------------ */

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  getPlayerState: () => number;
  destroy: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getDuration: () => number;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      width?: string;
      height?: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number; target: YTPlayer }) => void;
      };
    }
  ) => YTPlayer;
  PlayerState: { ENDED: number };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

const loadYouTubeApi = (): Promise<YTNamespace> => {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        resolve(window.YT as YTNamespace);
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    });
  }
  return ytApiPromise;
};

/* ------------------------------------------------------------------ */
/* Players                                                             */
/* ------------------------------------------------------------------ */

interface PlayerControls {
  play: () => void;
  pause: () => void;
}

interface PlayerProps {
  onEnded: () => void;
  registerControls: (c: PlayerControls | null) => void;
}

/**
 * iPhone (and some Android browsers) only allow sound when the visitor taps the video
 * itself. When the next video starts automatically and sound is refused, it plays
 * muted and this button turns the sound on with one tap.
 */
const TapForSound = ({ onTap }: { onTap: () => void }) => (
  <button
    type="button"
    onClick={onTap}
    className="absolute left-1/2 top-4 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-navy shadow-lg ring-4 ring-primary/30 animate-pulse"
  >
    <Volume2 className="h-4 w-4" /> Tap for sound
  </button>
);

const FilePlayer = ({ video, onEnded, registerControls }: PlayerProps & { video: Extract<NewsVideo, { type: "file" }> }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    registerControls({ play: () => void el.play().catch(() => {}), pause: () => el.pause() });
    el.muted = false;
    el.play().catch(() => {
      // Sound refused (iPhone Safari after an automatic move): play muted instead.
      el.muted = true;
      el.play().catch(() => {});
      setNeedsTap(true);
    });
    return () => registerControls(null);
  }, [registerControls]);

  const unmute = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = false;
    void el.play().catch(() => {});
    setNeedsTap(false);
  };

  return (
    <>
    {needsTap && <TapForSound onTap={unmute} />}
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      controls
      playsInline
      preload="auto"
      onEnded={onEnded}
      className="h-full w-full bg-black object-contain"
      data-testid="watch-video-file"
      onVolumeChange={(e) => !e.currentTarget.muted && setNeedsTap(false)}
    />
    </>
  );
};

const YouTubePlayer = ({ video, onEnded, registerControls }: PlayerProps & { video: Extract<NewsVideo, { type: "youtube" }> }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    let player: YTPlayer | null = null;
    let cancelled = false;

    loadYouTubeApi().then((YT) => {
      if (cancelled || !mountRef.current) return;
      const target = document.createElement("div");
      mountRef.current.appendChild(target);
      player = new YT.Player(target, {
        videoId: video.videoId,
        width: "100%",
        height: "100%",
        playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: (e) => {
            playerRef.current = e.target;
            e.target.playVideo();
            // If the browser refused to start it with sound (iPhone), play muted + offer "Tap for sound".
            window.setTimeout(() => {
              if (cancelled) return;
              const state = e.target.getPlayerState();
              if (state !== 1 && state !== 3 && state !== 0) {
                e.target.mute();
                e.target.playVideo();
                setNeedsTap(true);
              }
            }, 2500);
            registerControls({ play: () => e.target.playVideo(), pause: () => e.target.pauseVideo() });
            if (import.meta.env.DEV) (window as unknown as { __watchVideoYT?: YTPlayer }).__watchVideoYT = e.target;
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) onEndedRef.current();
          },
        },
      });
    });

    return () => {
      cancelled = true;
      registerControls(null);
      player?.destroy();
    };
  }, [video.videoId, registerControls]);

  const unmute = () => {
    playerRef.current?.unMute();
    playerRef.current?.playVideo();
    setNeedsTap(false);
  };

  return (
    <>
      {needsTap && <TapForSound onTap={unmute} />}
      <div ref={mountRef} className="h-full w-full bg-black [&>iframe]:h-full [&>iframe]:w-full" />
    </>
  );
};

const InstagramEmbed = ({ video }: { video: Extract<NewsVideo, { type: "instagram" }> }) => (
  <div className="flex h-full w-full flex-col bg-white">
    <iframe
      src={`https://www.instagram.com/reel/${video.reelId}/embed`}
      title={video.title}
      className="w-full flex-1 border-0"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
      loading="lazy"
    />
    <a
      href={`https://www.instagram.com/reel/${video.reelId}/`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] py-2 text-xs font-semibold text-white"
    >
      <Instagram className="h-4 w-4" /> Watch on Instagram
    </a>
  </div>
);

/* ------------------------------------------------------------------ */
/* Slide preview (inactive or not-yet-started)                          */
/* ------------------------------------------------------------------ */

const posterFor = (video: NewsVideo) => {
  if (video.type === "file") return video.poster;
  if (video.type === "youtube") return `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;
  return undefined;
};

const SourceBadge = ({ video }: { video: NewsVideo }) => {
  if (video.type === "youtube")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-semibold text-white">
        <Youtube className="h-3.5 w-3.5" /> YouTube
      </span>
    );
  if (video.type === "instagram")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#833ab4] to-[#fd1d1d] px-2 py-0.5 text-[11px] font-semibold text-white">
        <Instagram className="h-3.5 w-3.5" /> Instagram
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-white">
      <Play className="h-3 w-3" /> S-VYASA
    </span>
  );
};

const SlidePreview = ({ video, isActive, onPlay }: { video: NewsVideo; isActive: boolean; onPlay: () => void }) => {
  const poster = posterFor(video);
  return (
    <button
      type="button"
      onClick={onPlay}
      className="group relative block h-full w-full overflow-hidden bg-navy text-left"
      aria-label={`${video.title} – play video`}
    >
      {poster ? (
        <img loading="lazy" decoding="async" src={poster} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] opacity-90" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />
      <div className="absolute inset-0 flex items-center justify-center">
        {isActive ? (
          <span className="flex flex-col items-center gap-3">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white shadow-2xl ring-8 ring-white/20 transition-transform group-hover:scale-110">
              <Play className="ml-1 h-9 w-9" fill="currentColor" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-sm font-semibold text-navy shadow">
              <Volume2 className="h-4 w-4" /> Watch with sound
            </span>
          </span>
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/85 text-navy shadow-lg">
            <Play className="ml-0.5 h-6 w-6" fill="currentColor" />
          </span>
        )}
      </div>
    </button>
  );
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const WatchVideos = ({ videos = newsVideos }: { videos?: NewsVideo[] }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "center", loop: true, containScroll: false, skipSnaps: false });
  const [selected, setSelected] = useState(0);
  // Becomes true after the visitor's first click: from then on videos play with sound.
  const [started, setStarted] = useState(false);
  const controlsRef = useRef<PlayerControls | null>(null);
  const pausedByScrollRef = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);

  const registerControls = useCallback((c: PlayerControls | null) => {
    controlsRef.current = c;
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  // Pause when the section leaves the screen, resume when it comes back.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (controlsRef.current) {
            controlsRef.current.pause();
            pausedByScrollRef.current = true;
          }
        } else if (pausedByScrollRef.current) {
          pausedByScrollRef.current = false;
          controlsRef.current?.play();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setStarted(true);
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  // Auto-advance only when the current video has finished.
  const handleEnded = useCallback(() => {
    if (!emblaApi) return;
    const next = emblaApi.selectedScrollSnap() + 1;
    if (next < videos.length) emblaApi.scrollTo(next);
  }, [emblaApi, videos.length]);

  return (
    <section ref={sectionRef} id="watch-video" className="relative overflow-hidden bg-navy py-16 scroll-mt-24">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />

      <div className="container relative mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Golden Jubilee · 50 Years</p>
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">Watch Video</h2>
          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-primary" />
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/70">
            Press play once — each video plays with sound and the next one starts automatically when it finishes.
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y items-center">
              {videos.map((video, index) => {
                const isActive = index === selected;
                const showPlayer = isActive && started;
                const sizeClass =
                  video.orientation === "landscape"
                    ? "w-[min(88vw,800px)] aspect-video"
                    : "h-[min(68svh,560px)] aspect-[9/16]";
                return (
                  <div
                    key={video.id}
                    className="min-w-0 shrink-0 grow-0 basis-auto px-2 md:px-3"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${videos.length}: ${video.title}`}
                  >
                    <div
                      className={`transition-all duration-500 ${isActive ? "scale-100 opacity-100" : "scale-[0.88] opacity-50 hover:opacity-80"}`}
                    >
                      <div className={`relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10 ${sizeClass}`}>
                        {showPlayer ? (
                          video.type === "file" ? (
                            <FilePlayer key={video.id} video={video} onEnded={handleEnded} registerControls={registerControls} />
                          ) : video.type === "youtube" ? (
                            <YouTubePlayer key={video.id} video={video} onEnded={handleEnded} registerControls={registerControls} />
                          ) : (
                            <InstagramEmbed video={video} />
                          )
                        ) : (
                          <SlidePreview video={video} isActive={isActive} onPlay={() => goTo(index)} />
                        )}
                      </div>
                      <div
                        className={`mt-3 flex items-start gap-2 transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
                        style={{ maxWidth: video.orientation === "landscape" ? "min(88vw,800px)" : "calc(min(68svh,560px) * 9 / 16)" }}
                      >
                        <SourceBadge video={video} />
                        <p className="line-clamp-2 text-sm font-medium text-white/90">{video.title}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => goTo((selected - 1 + videos.length) % videos.length)}
            className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition hover:bg-primary hover:text-white md:left-2"
            aria-label="Previous video"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => goTo((selected + 1) % videos.length)}
            className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition hover:bg-primary hover:text-white md:right-2"
            aria-label="Next video"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {videos.map((video, index) => (
            <button
              key={video.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to video ${index + 1}`}
              className={`box-content h-2.5 rounded-full bg-clip-content p-[7px] transition-all ${index === selected ? "w-8 bg-primary" : "w-2.5 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WatchVideos;
