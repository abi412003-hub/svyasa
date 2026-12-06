import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import bcaPoster from "@/assets/admissions/bca-2027-28.webp";
import bcaPosterSmall from "@/assets/admissions/bca-2027-28-600.webp";
import btechPoster from "@/assets/admissions/btech-2027-28.webp";
import btechPosterSmall from "@/assets/admissions/btech-2027-28-600.webp";

/** How long the poster stays fully on screen before it goes. */
export const POSTER_FLASH_MS = 2000;

export const admissionPosters = {
  bca: {
    src: bcaPoster,
    srcSet: `${bcaPosterSmall} 600w, ${bcaPoster} 1170w`,
    alt: "BCA admissions 2027–28: The future is digital, be the one who shapes it. Specialisations in Cyber Security, Ethical Hacking & Digital Forensics, and Artificial Intelligence, Machine Learning & Data Science.",
  },
  btech: {
    src: btechPoster,
    srcSet: `${btechPosterSmall} 600w, ${btechPoster} 1170w`,
    alt: "B.Tech admissions 2027–28: Engineering isn't one field, it's many possibilities. Specialisations in Computer Science and Engineering, AI and Machine Learning, AI & ML – Robotics, Electronics and Communication, and Electrical & Electronics.",
  },
} as const;

export type AdmissionPosterSlug = keyof typeof admissionPosters;

export const isAdmissionPosterSlug = (value: unknown): value is AdmissionPosterSlug =>
  typeof value === "string" && value in admissionPosters;

/**
 * Shows a programme's admission poster over the application form for two seconds,
 * then lets it go. A tap, click or Esc closes it straight away.
 */
const AdmissionPosterFlash = ({ slug }: { slug: AdmissionPosterSlug }) => {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();
  const poster = admissionPosters[slug];

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), POSTER_FLASH_MS);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setVisible(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="admission-poster"
          role="dialog"
          aria-label="Admissions 2027–28"
          data-testid="admission-poster-flash"
          onClick={() => setVisible(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[120] flex cursor-pointer items-center justify-center bg-secondary/70 p-4 backdrop-blur-sm"
        >
          <motion.img
            src={poster.src}
            srcSet={poster.srcSet}
            sizes="(min-width: 768px) 520px, 90vw"
            width={1170}
            height={1463}
            alt={poster.alt}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: -12 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="h-auto max-h-[85vh] w-auto max-w-[min(90vw,520px)] rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-gold/40"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdmissionPosterFlash;
