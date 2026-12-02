import type { PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import type { Alumnus } from "@/data/alumni";

const MAX_TILT_DEG = 9;
const SPRING = { stiffness: 180, damping: 18 };

/**
 * One alumnus. The card turns into place in 3D as it scrolls into view; with a mouse it
 * also tilts towards the pointer, with a soft light following it.
 */
const AlumniCard = ({ person, index }: { person: Alumnus; index: number }) => {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const lightX = useMotionValue(50);
  const lightY = useMotionValue(0);
  const light = useMotionTemplate`radial-gradient(260px circle at ${lightX}% ${lightY}%, hsl(var(--saffron) / 0.28), transparent 70%)`;

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    rotateX.set((0.5 - y) * 2 * MAX_TILT_DEG);
    rotateY.set((x - 0.5) * 2 * MAX_TILT_DEG);
    lightX.set(x * 100);
    lightY.set(y * 100);
  };
  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.li
      className="h-full"
      initial={reduced ? false : { opacity: 0, y: 70, rotateY: index % 2 ? 35 : -35, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.article
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-medium transition-shadow duration-300 hover:shadow-large"
      >
        <div className="relative aspect-square overflow-hidden bg-navy">
          <img
            src={person.image}
            alt={person.name}
            width={390}
            height={390}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/20 to-transparent" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <h3 className="font-heading text-xl font-bold leading-tight">{person.name}</h3>
            <p className="mt-1 flex items-start gap-1.5 text-xs text-white/85">
              <GraduationCap className="mt-px h-3.5 w-3.5 shrink-0 text-gold-light" aria-hidden />
              {person.degrees}
            </p>
          </div>
        </div>
        {/* Gold line that draws across under the photo */}
        <span
          aria-hidden
          className="h-1 origin-left scale-x-[0.2] bg-gradient-to-r from-primary to-gold transition-transform duration-500 group-hover:scale-x-100"
        />
        <div className="flex flex-1 flex-col p-5">
          <span className="self-start rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-[hsl(25_84%_30%)]">
            {person.field}
          </span>
          <p className="mt-3 flex items-start gap-2 text-sm font-semibold leading-snug text-foreground">
            <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            {person.role}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{person.achievement}</p>
        </div>
        <motion.div
          aria-hidden
          style={{ background: light }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.article>
    </motion.li>
  );
};

export default AlumniCard;
