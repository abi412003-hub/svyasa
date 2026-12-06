import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { coordinators, director, type TeamMember } from "./diaData";

const initials = (name: string) =>
  name
    .replace(/\b(Dr|Prof|Mr|Mrs|Ms|Smt)\.?\s+/g, "")
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/** Staff photo from the official site; falls back to initials if it can't be loaded. */
const Portrait = ({ member, className }: { member: TeamMember; className: string }) => {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`${className} flex items-center justify-center bg-gradient-to-br from-navy to-primary font-display text-3xl text-white`}>
      {initials(member.name)}
    </div>
  ) : (
    <img
      src={member.photo}
      alt={`${member.name}, ${member.role}`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`${className} object-cover object-top`}
    />
  );
};

const DIATeam = () => (
  <section id="team" className="scroll-mt-6 py-16 md:py-20 bg-white">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="text-center max-w-2xl mx-auto mb-12"
      >
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold">Our Team</span>
        <h2 className="mt-2 text-3xl md:text-4xl font-display text-navy">The people behind our global partnerships</h2>
        <div className="w-16 h-1 bg-gold rounded-full mx-auto my-4" />
        <p className="text-muted-foreground">
          A Director and coordinators from every school work together on exchanges, joint research, student support
          and global events, so that each discipline at S-VYASA has a door to the world.
        </p>
      </motion.div>

      {/* Director */}
      <motion.article
        data-testid="dia-team-member"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="relative mx-auto mb-12 max-w-3xl overflow-hidden rounded-3xl bg-navy text-white shadow-xl md:flex"
      >
        <Portrait member={director} className="h-72 w-full md:h-auto md:w-64 shrink-0" />
        <div className="relative p-7 md:p-9 flex flex-col justify-center">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10" aria-hidden />
          <span className="inline-flex w-fit rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">
            Director
          </span>
          <h3 className="mt-3 text-2xl md:text-3xl font-display">{director.name}</h3>
          <p className="text-white/75">{director.role}</p>
          <div className="mt-5 space-y-2 text-sm">
            {director.emails.map((email) => (
              <a key={email} href={`mailto:${email}`} className="flex items-center gap-2 hover:text-gold transition-colors">
                <Mail className="h-4 w-4 text-gold" aria-hidden /> {email}
              </a>
            ))}
            {director.phone && (
              <a href={`tel:${director.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone className="h-4 w-4 text-gold" aria-hidden /> {director.phone}
              </a>
            )}
          </div>
        </div>
      </motion.article>

      {/* Coordinators */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {coordinators.map((member, i) => (
          <motion.article
            key={member.name}
            data-testid="dia-team-member"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: (i % 4) * 0.08 }}
            whileHover={{ y: -6 }}
            className="group overflow-hidden rounded-2xl border border-border bg-cream shadow-sm hover:shadow-xl transition-shadow"
          >
            <div className="relative overflow-hidden">
              <Portrait member={member} className="h-64 w-full transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/70 to-transparent" aria-hidden />
              {member.area && (
                <span className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white drop-shadow">
                  {member.area}
                </span>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg text-navy leading-snug">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
              {member.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="mt-3 flex items-center gap-2 text-sm text-primary hover:underline break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden /> {email}
                </a>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default DIATeam;
