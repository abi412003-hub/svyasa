import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import Layout from "@/components/layout/Layout";
import AlumniCard from "@/components/alumni/AlumniCard";
import { alumni, type Alumnus } from "@/data/alumni";

const featured = alumni.find((a) => a.featured)!;
const others = alumni.filter((a) => !a.featured);

/** Where each portrait floats around the hero title on large screens (size in px). */
const FLOATING = [
  { left: "5%", top: "14%", size: 128 },
  { left: "19%", top: "48%", size: 104 },
  { left: "4%", top: "62%", size: 96 },
  { left: "22%", top: "8%", size: 84 },
  { right: "5%", top: "12%", size: 116 },
  { right: "20%", top: "46%", size: 108 },
  { right: "4%", top: "60%", size: 100 },
  { right: "22%", top: "9%", size: 80 },
];

const Hero = () => {
  const reduced = useReducedMotion();
  return (
    <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-navy py-16 text-white lg:min-h-[500px]">
      <div aria-hidden className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primary/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />

      {/* Portraits floating around the title (decorative: everyone is listed below) */}
      <div aria-hidden className="absolute inset-0 hidden lg:block">
        {others.map((a, i) => {
          const { size, ...position } = FLOATING[i];
          return (
            <motion.div
              key={a.id}
              className="absolute"
              style={{ ...position, width: size, height: size }}
              initial={reduced ? false : { opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.2 + i * 0.1 }}
            >
              <motion.img
                src={a.image}
                alt=""
                className="h-full w-full rounded-full object-cover shadow-large ring-4 ring-gold/70"
                animate={reduced ? undefined : { y: [0, i % 2 ? 14 : -14, 0] }}
                transition={{ duration: 5 + (i % 4), repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="relative z-10 px-6 text-center">
        {/* Phones and tablets: a row of overlapping portraits above the title */}
        <div aria-hidden className="mb-8 flex justify-center -space-x-3 lg:hidden">
          {others.slice(0, 6).map((a, i) => (
            <motion.img
              key={a.id}
              src={a.image}
              alt=""
              className="h-14 w-14 rounded-full object-cover ring-2 ring-gold sm:h-16 sm:w-16"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            />
          ))}
        </div>
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-5xl font-bold leading-none md:text-7xl"
        >
          Our <span className="italic text-gold-light">Alumni</span>
        </motion.h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-white/85 md:text-lg">
          Distinguished graduates who have shaped the world of yoga science, research, and wellness.
        </p>
      </div>
    </section>
  );
};

const FeaturedCard = ({ person }: { person: Alumnus }) => {
  const reduced = useReducedMotion();
  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 60, rotateX: 18 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200 }}
      className="group relative mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-navy text-white shadow-large md:grid-cols-[2fr_3fr]"
    >
      <div className="relative min-h-[260px] overflow-hidden md:min-h-[320px]">
        <img
          src={person.image}
          alt={person.name}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[42%_center] transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
        />
      </div>
      <div className="relative flex flex-col justify-center p-6 md:p-10">
        <Award aria-hidden className="absolute right-6 top-6 h-12 w-12 text-gold/50 md:h-16 md:w-16" />
        <span className="self-start rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gold-light ring-1 ring-white/20">
          {person.field}
        </span>
        <h2 className="mt-4 font-heading text-3xl font-bold leading-tight md:text-4xl">{person.name}</h2>
        <p className="mt-2 flex items-center gap-2 text-sm text-white/80">
          <GraduationCap className="h-4 w-4 text-gold-light" aria-hidden /> {person.degrees}
        </p>
        <p className="mt-4 text-lg font-semibold text-gold-light">{person.role}</p>
        <p className="mt-3 leading-relaxed text-white/85">{person.achievement}</p>
      </div>
    </motion.article>
  );
};

const Alumni = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = "Our Alumni | S-VYASA";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <Layout>
      <Hero />
      <section aria-label="Alumni" className="overflow-hidden bg-cream py-14 md:py-20">
        <div className="container mx-auto px-4">
          <FeaturedCard person={featured} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-14 xl:grid-cols-4">
            {others.map((a, i) => (
              <AlumniCard key={a.id} person={a} index={i} />
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
};

export default Alumni;
