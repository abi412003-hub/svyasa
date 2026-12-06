import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap } from "lucide-react";
import { categories } from "@/data/courses";
import { getCategoryApplyPath } from "@/lib/applyLink";
import bcaPoster from "@/assets/admissions/bca-2027-28.webp";
import bcaPosterSmall from "@/assets/admissions/bca-2027-28-600.webp";
import btechPoster from "@/assets/admissions/btech-2027-28.webp";
import btechPosterSmall from "@/assets/admissions/btech-2027-28-600.webp";

/** Box around the poster's printed button, in % of the poster (1170 × 1463). */
type Hotspot = { left: number; top: number; width: number; height: number };

interface AdmissionPoster {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  imageSmall: string;
  alt: string;
  hotspot: Hotspot;
  cta: string;
}

export const admissionPosters: AdmissionPoster[] = [
  {
    slug: "bca",
    name: "BCA",
    tagline: "AI, ML & Data Science · Cyber Security & Digital Forensics",
    image: bcaPoster,
    imageSmall: bcaPosterSmall,
    alt: "BCA admissions 2027–28 poster: The future is digital, be the one who shapes it. Specialisations in Cyber Security, Ethical Hacking & Digital Forensics, and Artificial Intelligence, Machine Learning & Data Science.",
    hotspot: { left: 67.5, top: 84.5, width: 27, height: 7 },
    cta: "Apply for BCA",
  },
  {
    slug: "btech",
    name: "B.Tech",
    tagline: "CSE · AI & ML · Robotics · ECE · EEE",
    image: btechPoster,
    imageSmall: btechPosterSmall,
    alt: "B.Tech admissions 2027–28 poster: Engineering isn't one field, it's many possibilities. Specialisations in Computer Science and Engineering, Artificial Intelligence and Machine Learning, AI & ML – Robotics, Electronics and Communication, and Electrical & Electronics.",
    hotspot: { left: 6, top: 89.5, width: 31.5, height: 6 },
    cta: "Register for B.Tech",
  },
];

const applyPathFor = (slug: string) => {
  const category = categories.find((c) => c.slug === slug);
  return category ? getCategoryApplyPath(category) : "/apply/global-city-campus#apply-form";
};

const AdmissionsShowcase = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();

  return (
    <section
      ref={ref}
      id="admissions-2027"
      aria-labelledby="admissions-2027-title"
      className="relative overflow-hidden bg-gradient-to-b from-secondary via-secondary to-[#13283f] py-14 md:py-20"
    >
      {/* Soft gold glow behind the posters */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[900px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="container relative mx-auto px-4">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <GraduationCap className="h-4 w-4" aria-hidden />
            Admissions Open 2027–28
          </span>
          <h2
            id="admissions-2027-title"
            className="mt-4 font-heading text-3xl font-bold text-secondary-foreground md:text-4xl lg:text-5xl"
          >
            Shape your future at S‑VYASA
          </h2>
          <p className="mt-3 text-secondary-foreground/75">
            Industry-focused undergraduate programmes with future-ready specialisations. Pick your programme and apply online in minutes.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          {admissionPosters.map((poster, index) => {
            const to = applyPathFor(poster.slug);
            const { left, top, width, height } = poster.hotspot;
            return (
              <motion.article
                key={poster.slug}
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.15 }}
                className="mx-auto w-full min-w-0 max-w-[440px]"
              >
                <Link
                  to={to}
                  aria-label={`${poster.cta} 2027–28`}
                  data-testid={`admission-poster-${poster.slug}`}
                  className="group relative block overflow-hidden rounded-2xl shadow-[0_25px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-15px_rgba(232,196,118,0.35)] hover:ring-gold/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold"
                >
                  <img
                    src={poster.image}
                    srcSet={`${poster.imageSmall} 600w, ${poster.image} 1170w`}
                    sizes="(min-width: 768px) 440px, 92vw"
                    width={1170}
                    height={1463}
                    alt={poster.alt}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  {/* Light sweep on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                  />
                  {/* The poster's own Apply / Register button, made live */}
                  <span
                    aria-hidden
                    data-testid={`admission-hotspot-${poster.slug}`}
                    className="absolute rounded-xl ring-2 ring-white/0 transition-all duration-300 group-hover:ring-white/80"
                    style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                  >
                    {!reduceMotion && (
                      <span className="absolute inset-0 animate-ping rounded-xl ring-2 ring-white/60 [animation-duration:2.2s]" />
                    )}
                  </span>
                </Link>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
                  <div className="min-w-0">
                    <p className="font-heading text-lg font-semibold text-secondary-foreground">{poster.name}</p>
                    <p className="text-sm text-secondary-foreground/65">{poster.tagline}</p>
                  </div>
                  <Link
                    to={to}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:gap-3 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
                  >
                    {poster.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AdmissionsShowcase;
