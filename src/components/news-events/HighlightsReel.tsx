import React, { useEffect, useRef } from "react";
import type { GalleryPhoto } from "@/components/gallery/galleryData";

/** Auto-scrolling, seamlessly looping photo strip. Pauses on hover/touch, supports drag and swipe. */
export const HighlightsReel = ({
  photos,
  onOpen,
  tileClassName = "w-56 h-36 md:w-72 md:h-48",
}: {
  photos: GalleryPhoto[];
  onOpen: (index: number) => void;
  /** Tile size classes; the gliding, looping and pausing behaviour is the same for every size. */
  tileClassName?: string;
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const resumeTimer = useRef<number>();

  useEffect(() => {
    const el = trackRef.current;
    if (!el || photos.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const SPEED = 45; // px per second
    let pos = el.scrollLeft;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const first = el.children[0] as HTMLElement | undefined;
      const clone = el.children[photos.length] as HTMLElement | undefined;
      const loop = first && clone ? clone.offsetLeft - first.offsetLeft : 0;

      if (paused.current || drag.current) {
        pos = el.scrollLeft;
      } else {
        pos += (SPEED * dt) / 1000;
      }
      if (loop > 0) {
        if (pos >= loop) pos -= loop;
        else if (pos < 0) pos += loop;
      }
      if (!paused.current && !drag.current) el.scrollLeft = pos;
      else if (loop > 0 && Math.abs(el.scrollLeft - pos) > 1) el.scrollLeft = pos; // wrap during manual scroll
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [photos.length]);

  const pause = () => {
    window.clearTimeout(resumeTimer.current);
    paused.current = true;
  };
  const resumeSoon = (ms = 0) => {
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => (paused.current = false), ms);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: trackRef.current?.scrollLeft ?? 0, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = trackRef.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) d.moved = true;
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    if (drag.current?.moved) suppressClick.current = true;
    drag.current = null;
  };

  const loopPhotos = [...photos, ...photos];

  return (
    <div className="relative -mx-5 md:-mx-6">
      <div
        ref={trackRef}
        onMouseEnter={pause}
        onMouseLeave={() => {
          endDrag();
          resumeSoon();
        }}
        onTouchStart={pause}
        onTouchEnd={() => resumeSoon(2500)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onFocus={pause}
        onBlur={() => resumeSoon()}
        className="scrollbar-hide flex gap-4 overflow-x-auto px-5 md:px-6 py-5 cursor-grab active:cursor-grabbing select-none [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
      >
        {loopPhotos.map((p, i) => {
          const isClone = i >= photos.length;
          return (
            <button
              key={`${p.id}-${i}`}
              type="button"
              tabIndex={isClone ? -1 : 0}
              aria-hidden={isClone || undefined}
              onClick={() => {
                if (suppressClick.current) {
                  suppressClick.current = false;
                  return;
                }
                onOpen(i % photos.length);
              }}
              onDragStart={(e) => e.preventDefault()}
              className={`no-scale group relative shrink-0 ${tileClassName} rounded-xl overflow-hidden bg-muted shadow-md ring-0 ring-primary/0 transition-all duration-500 ease-out hover:z-10 hover:scale-[1.07] hover:shadow-2xl hover:ring-2 hover:ring-primary/70 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-primary`}
              aria-label={`Open photo: ${p.alt}`}
            >
              <img
                src={p.src}
                alt={isClone ? "" : p.alt}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-125"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-2.5 pt-8 text-left text-xs leading-tight text-white line-clamp-2 transition-transform duration-500 group-hover:-translate-y-0.5">
                {p.alt}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HighlightsReel;
