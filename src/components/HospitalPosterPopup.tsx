import { useRef, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import HospitalBrochure from "@/components/donate/HospitalBrochure";
import { BROCHURE_IMAGE } from "@/config/donation";
import { usePosterPopup } from "@/hooks/usePosterPopup";
import { scrollToSection } from "@/utils/scrollToSection";

const angles = (count: number) => Array.from({ length: count }, (_, i) => (360 / count) * i);

/** Gold line mandala that opens behind the poster. */
const Mandala = () => (
  <svg viewBox="-200 -200 400 400" className="poster-mandala" fill="none" stroke="#e8c476" aria-hidden>
    {angles(24).map((a) => (
      <path key={`o${a}`} d="M0-128C18-150 14-176 0-194C-14-176-18-150 0-128Z" transform={`rotate(${a})`} />
    ))}
    {angles(16).map((a) => (
      <path key={`i${a}`} d="M0-78C22-98 18-118 0-130C-18-118-22-98 0-78Z" transform={`rotate(${a})`} />
    ))}
    {angles(48).map((a) => (
      <circle key={`d${a}`} cy="-197" r="1.2" fill="#e8c476" stroke="none" transform={`rotate(${a})`} />
    ))}
    <circle r="130" strokeWidth="0.8" />
    <circle r="78" strokeWidth="0.8" />
  </svg>
);

// Sparks fly outward from behind the poster as it lands.
const SPARK_COUNT = 16;
const SPARKS = Array.from({ length: SPARK_COUNT }, (_, i) => {
  const angle = (i / SPARK_COUNT) * Math.PI * 2 + (i % 3) * 0.12;
  const reach = 34 + (i % 5) * 5;
  const size = 14 + (i % 3) * 6;
  return {
    "--spark-x": `${(Math.cos(angle) * reach).toFixed(1)}vmax`,
    "--spark-y": `${(Math.sin(angle) * reach).toFixed(1)}vmax`,
    width: size,
    height: size,
    animationDelay: `${(0.55 + (i % 6) * 0.06).toFixed(2)}s`,
  } as CSSProperties;
});

/**
 * Hospital appeal brochure: swings into the centre of the home page once per visit.
 * The X leads on to the Donate section; Esc or a click outside just closes it.
 * All motion is CSS (`.poster-*` in index.css) so it stays smooth while the page is busy;
 * Radix keeps the popup mounted until its closing animation has finished.
 */
const HospitalPosterPopup = () => {
  const { open, close } = usePosterPopup(BROCHURE_IMAGE);
  const cardRef = useRef<HTMLDivElement>(null);
  const goToDonate = useRef(false);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="poster-backdrop fixed inset-0 z-[110] overflow-hidden">
          <Mandala />
          {SPARKS.map((style, i) => (
            <span key={i} className="poster-spark" style={style} aria-hidden />
          ))}
        </Dialog.Overlay>

        <Dialog.Content
          ref={cardRef}
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            cardRef.current?.focus({ preventScroll: true });
          }}
          // Runs once the brochure has lifted away and the page can scroll again.
          onCloseAutoFocus={(e) => {
            if (!goToDonate.current) return;
            e.preventDefault();
            goToDonate.current = false;
            scrollToSection("donate");
          }}
          className="poster-card fixed inset-0 z-[111] m-auto"
        >
          <Dialog.Title className="sr-only">S-VYASA 1400-bed hospital appeal</Dialog.Title>
          <div className="poster-frame relative overflow-hidden rounded-xl">
            <HospitalBrochure />
          </div>
          <Dialog.Close
            aria-label="Close"
            onClick={() => {
              goToDonate.current = true;
            }}
            className="poster-close group absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold bg-cream text-navy-dark shadow-lg sm:-right-5 sm:-top-5 sm:h-12 sm:w-12"
          >
            <X className="h-6 w-6 transition-transform group-hover:rotate-90" strokeWidth={2.75} aria-hidden />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default HospitalPosterPopup;
