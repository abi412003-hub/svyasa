import { useCallback, useEffect, useState } from "react";
import { PHOTO_DURATION } from "@/data/eventPhotos";

/**
 * Loops through `photos` forever, PHOTO_DURATION each.
 * Nothing advances until `active` is true (e.g. after the page loader is gone).
 *
 * With `extraSlide`, one more slide follows the last photo (index === photos.length,
 * e.g. a video). The timer does not advance past it; call `next()` when it is done.
 */
export function usePhotoSlideshow(
  photos: { src: string }[],
  active = true,
  { extraSlide = false }: { extraSlide?: boolean } = {}
) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const photoCount = photos.length;
  const slideCount = photoCount + (extraSlide ? 1 : 0);
  const onExtraSlide = extraSlide && photoIndex === photoCount;

  // Preload the photos so every slide is ready when its turn comes.
  useEffect(() => {
    photos.forEach(({ src }) => {
      const img = new Image();
      img.src = src;
    });
  }, [photos]);

  const next = useCallback(() => setPhotoIndex((i) => (i + 1) % slideCount), [slideCount]);

  useEffect(() => {
    if (!active || slideCount < 2 || onExtraSlide) return;
    const timer = window.setTimeout(next, PHOTO_DURATION);
    return () => window.clearTimeout(timer);
  }, [active, photoIndex, slideCount, onExtraSlide, next]);

  return { photoIndex, next, onExtraSlide };
}
