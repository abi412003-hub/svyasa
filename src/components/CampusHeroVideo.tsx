import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const SOURCES = {
  desktop: "/videos/campus-hero-1080.mp4",
  mobile: "/videos/campus-hero-720.mp4",
  poster: "/videos/campus-hero-poster.jpg",
};

/**
 * Campus showcase video shown on the home page right after the photo slideshow.
 * Loads and plays (muted, looping) only while it is on screen; visitors can
 * turn the sound on or pause it.
 */
const CampusHeroVideo = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  // True once the visitor pauses it themselves: then scrolling never restarts it.
  const userPausedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!reduceMotion && !userPausedRef.current) {
            video.play().catch(() => setPlaying(false));
          }
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted && video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="S-VYASA campus video"
      className="relative w-full overflow-hidden bg-secondary aspect-[4/5] sm:aspect-video md:max-h-[85vh]"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={SOURCES.poster}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        data-testid="campus-hero-video"
      >
        <source src={SOURCES.mobile} type="video/mp4" media="(max-width: 767px)" />
        <source src={SOURCES.desktop} type="video/mp4" />
      </video>

      {/* Shade behind the caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

      <div className="absolute inset-x-0 bottom-0">
        <div className="container mx-auto flex items-end justify-between gap-4 px-4 pb-8 md:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl border-l-2 border-gold pl-4 md:pl-5"
          >
            <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.25em] text-gold-light text-shadow md:text-xs">
              Life at S-VYASA
            </p>
            <p className="font-heading text-2xl font-bold leading-tight text-primary-foreground text-shadow-lg sm:text-3xl lg:text-4xl">
              Prashanti Kutiram &amp; Global City Campuses
            </p>
          </motion.div>

          <div className="flex shrink-0 gap-2 md:gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause video" : "Play video"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-sm transition hover:bg-primary md:h-12 md:w-12"
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              className="flex h-11 items-center gap-2 rounded-full border border-white/30 bg-black/40 px-4 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-primary md:h-12"
            >
              {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              <span className="hidden sm:inline">{muted ? "Sound on" : "Sound off"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusHeroVideo;
