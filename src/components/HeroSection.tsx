import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { APPLY_URL } from "@/lib/applyLink";
import { ArrowRight, Sparkles } from "lucide-react";
import { eventPhotos, EVENT_PHOTO_EYEBROW } from "@/data/eventPhotos";
import { usePhotoSlideshow } from "@/hooks/usePhotoSlideshow";
import { PhotoSlideshow } from "@/components/hero/PhotoSlideshow";
import { useT, useTx } from "@/i18n/LanguageProvider";

const TAGLINE_KEYS = ["hero.tagline1", "hero.tagline2", "hero.tagline3"] as const;

const HeroSection = ({ active = true }: { active?: boolean }) => {
  const t = useT();
  const tx = useTx();
  // Golden Jubilee photos, scrolling through on a loop.
  // After the last photo, the campus video plays in the same frame, then the loop starts again.
  const { photoIndex, next, onExtraSlide: showVideo } = usePhotoSlideshow(eventPhotos, active, { extraSlide: true });
  const photo = eventPhotos[Math.min(photoIndex, eventPhotos.length - 1)];
  const videoRef = useRef<HTMLVideoElement>(null);
  // Fetch the video only when its turn is close, so it never competes with the first photo.
  const videoNeeded = photoIndex >= eventPhotos.length - 2;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // iPhone Safari only autoplays when the video is muted as a property and an attribute.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    if (showVideo) {
      video.currentTime = 0;
      video.play().catch(() => next()); // if the video cannot play, carry on with the photos
    } else {
      video.pause();
    }
  }, [showVideo, next]);

  return (
    // Fills exactly the screen below the header, so the university name, tagline and
    // admission buttons are always visible without scrolling.
    <section
      className="relative h-[calc(100svh-var(--header-h,72px))] min-h-[520px] max-h-[900px] overflow-hidden bg-secondary"
      aria-label={t("hero.region")}
    >
      <div className="absolute inset-0">
        <PhotoSlideshow photos={eventPhotos} index={Math.min(photoIndex, eventPhotos.length - 1)} />
        {/* Campus video: plays after the last photo (muted, no controls), then hands back to the photos */}
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${showVideo ? "opacity-100" : "opacity-0"}`}
          poster={videoNeeded ? "/videos/campus-hero-poster.jpg" : undefined}
          muted
          playsInline
          preload={videoNeeded ? "auto" : "none"}
          onEnded={next}
          onError={() => showVideo && next()}
          aria-hidden={!showVideo}
          data-testid="hero-campus-video"
        >
          <source src="/videos/campus-hero-720.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/campus-hero-1080.mp4" type="video/mp4" />
        </video>
        {/* Shade behind the text */}
        <div className="absolute inset-x-0 bottom-0 h-3/5 md:h-1/2 bg-gradient-to-t from-black/90 via-black/55 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-black/40 to-transparent md:block pointer-events-none" />
      </div>

      {/* Content, kept at the bottom of the frame, below the faces */}
      <div className="relative h-full container mx-auto px-4 flex items-end pb-24 md:pb-10 lg:pb-12">
        {/* Every line here is hand-translated, so the automatic engine leaves it alone */}
        <div className="w-full max-w-4xl notranslate" translate="no">
          {/* University identity */}
          <h1 className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-white md:mb-3">
            <span className="font-heading text-2xl font-bold tracking-wide sm:text-3xl md:text-4xl">S-VYASA</span>
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-light sm:text-sm">
              {tx("hero.identity")}
            </span>
          </h1>

          {/* Tagline */}
          <p className="font-heading text-[1.65rem] font-bold leading-[1.15] text-white text-shadow-lg sm:text-4xl lg:text-5xl xl:text-[3.4rem]">
            {TAGLINE_KEYS.map((key, i) => (
              <span key={key} className="inline-block animate-fade-up-tagline mr-3 last:mr-0" style={{ animationDelay: `${i * 120}ms` }}>
                {tx(key)}
                <span className="text-primary">.</span>
              </span>
            ))}
          </p>

          {/* Photo caption, changing with each photo */}
          <div className="mt-3 min-h-[3.25rem] md:mt-4" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={showVideo ? "video" : `photo-${photoIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="border-l-2 border-gold pl-3 md:pl-4"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light md:text-[11px]">
                  {tx(showVideo ? "hero.videoEyebrow" : EVENT_PHOTO_EYEBROW)}
                </p>
                <p className="text-sm leading-snug text-white/90 md:text-base line-clamp-2">
                  {tx(showVideo ? "hero.videoCaption" : photo.caption)}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Admission actions */}
          <div className="mt-4 flex flex-wrap items-center gap-3 md:mt-5 md:gap-4">
            <Link
              to={APPLY_URL}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow-saffron transition-transform hover:scale-[1.03] hover:bg-primary/90 md:px-7 md:text-base"
            >
              {tx("hero.apply")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              to="/programme-finder"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 md:px-7 md:text-base"
            >
              <Sparkles className="h-4 w-4 text-gold-light" aria-hidden />
              {tx("hero.finder")}
            </Link>
            <span className="hidden rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-xs font-medium text-gold-light backdrop-blur-sm sm:inline-block md:text-sm">
              {tx("hero.naac")}
            </span>
            <span className="hidden rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-xs font-medium text-gold-light backdrop-blur-sm sm:inline-block md:text-sm">
              {tx("hero.ugc")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
