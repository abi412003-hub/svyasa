import { useState } from "react";
import { motion } from "framer-motion";
import { flagFor, internationalStudents, studentCountries } from "./diaData";

/** Country flag from the official site; shows the country's initials if it can't be loaded. */
const Flag = ({ country, className }: { country: string; className: string }) => {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className={`${className} flex items-center justify-center bg-navy/80 text-[10px] font-bold text-white`}>
      {country.slice(0, 2).toUpperCase()}
    </span>
  ) : (
    <img
      src={flagFor(country)}
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    />
  );
};

const DIAStudents = () => (
  <section id="students" className="scroll-mt-6 relative overflow-hidden py-16 md:py-20 bg-navy text-white">
    <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl" aria-hidden />
    <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" aria-hidden />

    <div className="container relative mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="text-center max-w-2xl mx-auto mb-10"
      >
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold">International Students 2026–27</span>
        <h2 className="mt-2 text-3xl md:text-4xl font-display">
          {internationalStudents.length} students from {studentCountries.length} countries
        </h2>
        <div className="w-16 h-1 bg-gold rounded-full mx-auto my-4" />
        <p className="text-white/75">
          This year's international cohort brings together learners from Africa, Asia, Europe and the Americas.
        </p>
      </motion.div>

      {/* Countries */}
      <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8" aria-label="Countries represented">
        {studentCountries.map((c, i) => (
          <motion.li
            key={c.country}
            data-testid="dia-student-country"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -4 }}
            className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur-sm"
          >
            <Flag country={c.country} className="h-9 w-14 rounded-md shadow-md ring-1 ring-white/20" />
            <span className="text-sm font-medium leading-tight">{c.country}</span>
            {c.count > 1 && <span className="text-[11px] font-semibold text-gold">{c.count} students</span>}
          </motion.li>
        ))}
      </ul>

      {/* Roster */}
      <motion.ol
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto mt-10 grid max-w-5xl gap-x-6 gap-y-2 rounded-3xl bg-white p-5 md:p-8 text-navy shadow-2xl sm:grid-cols-2 lg:grid-cols-3"
      >
        {internationalStudents.map((s, i) => (
          <li key={s.name} data-testid="dia-student" className="flex items-center gap-3 border-b border-border/70 py-2.5">
            <span className="w-6 text-xs font-semibold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            <Flag country={s.country} className="h-4 w-6 rounded-sm ring-1 ring-black/10" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium" title={s.name}>{s.name}</span>
              <span className="block text-xs text-muted-foreground">{s.country}</span>
            </span>
          </li>
        ))}
      </motion.ol>
    </div>
  </section>
);

export default DIAStudents;
