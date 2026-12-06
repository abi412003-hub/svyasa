import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { coordinators, director, type TeamMember } from "./diaData";
import { revealViewport, useSideReveal } from "@/components/motion/SideReveal";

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

/**
 * Portrait in an arch-shaped frame (a temple-arch top) with a gold border.
 * The photos are already cropped to the frame's 4:5 shape around each face,
 * so nothing important is cut off. Falls back to initials if the image fails.
 */
const ArchPortrait = ({ member, size }: { member: TeamMember; size: "md" | "lg" }) => {
  const [failed, setFailed] = useState(false);
  const { photo } = useSideReveal();
  // Explicit radii: half the width makes the top an exact semicircle.
  const frame =
    size === "lg"
      ? "w-[240px] h-[300px] rounded-t-[120px] rounded-b-[24px]"
      : "w-[200px] h-[250px] rounded-t-[100px] rounded-b-[20px]";
  const inner = size === "lg" ? "rounded-t-[114px] rounded-b-[19px]" : "rounded-t-[95px] rounded-b-[16px]";

  return (
    <div
      className={`${frame} relative shrink-0 bg-gradient-to-b from-gold via-gold/80 to-gold/40 p-[5px] shadow-[0_18px_40px_-16px_rgba(15,30,60,0.55)] transition-shadow duration-500 group-hover:shadow-[0_22px_50px_-14px_hsl(var(--gold)/0.65)]`}
    >
      <motion.div variants={photo} className={`${inner} h-full w-full overflow-hidden bg-cream ring-2 ring-white`}>
        {failed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy to-primary font-display text-4xl text-white">
            {initials(member.name)}
          </div>
        ) : (
          <img
            src={member.photo}
            alt={`${member.name}, ${member.role}${member.area ? ` (${member.area})` : ""}`}
            width={480}
            height={600}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        )}
      </motion.div>
    </div>
  );
};

const EmailLink = ({ email, light = false }: { email: string; light?: boolean }) => (
  <a
    href={`mailto:${email}`}
    className={`inline-flex max-w-full items-center gap-1.5 rounded-full text-[13px] font-medium transition-colors ${
      light
        ? "bg-white/10 px-3.5 py-1.5 text-white hover:bg-gold hover:text-navy"
        : "text-primary underline-offset-4 hover:underline"
    }`}
  >
    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden />
    <span className="break-all">{email}</span>
  </a>
);

const DIATeam = () => {
  const reveal = useSideReveal();
  return (
  <section id="team" className="scroll-mt-6 py-16 md:py-24 bg-gradient-to-b from-white to-cream">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="text-center max-w-2xl mx-auto mb-14"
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
        variants={reveal.card(0, { side: "left" })}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="group relative mx-auto mb-16 max-w-4xl overflow-hidden rounded-[2rem] bg-navy p-8 md:p-12 text-white shadow-2xl"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-gold/20" aria-hidden />
        <div className="pointer-events-none absolute -right-4 -top-4 h-40 w-40 rounded-full border border-gold/15" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/25 blur-3xl" aria-hidden />

        <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:gap-12 md:text-left">
          <ArchPortrait member={director} size="lg" />
          <motion.div variants={reveal.card(1, { side: "right", stagger: 0.15 })} className="min-w-0">
            <span className="inline-flex rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">
              Director
            </span>
            <h3 className="mt-4 text-3xl md:text-4xl font-display">{director.name}</h3>
            <p className="mt-1 text-white/75">{director.role}</p>
            <div className="my-5 h-px w-24 bg-gold/60 mx-auto md:mx-0" />
            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
              {director.emails.map((email) => (
                <EmailLink key={email} email={email} light />
              ))}
              {director.phone && (
                <a
                  href={`tel:${director.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium hover:bg-gold hover:text-navy transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden /> {director.phone}
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </motion.article>

      {/* Coordinators */}
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {coordinators.map((member, i) => (
          <motion.article
            key={member.name}
            data-testid="dia-team-member"
            variants={reveal.card(i)}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            whileHover={{ y: -8 }}
            className="group relative flex flex-col items-center overflow-hidden rounded-3xl border border-border/70 bg-white px-5 pb-6 pt-7 text-center shadow-sm hover:shadow-xl transition-shadow"
          >
            {/* Navy band behind the portrait */}
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-br from-navy via-navy to-primary/80" aria-hidden>
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-gold/25" />
              <div className="absolute -left-6 bottom-2 h-16 w-16 rounded-full bg-gold/15 blur-xl" />
            </div>

            <div className="relative">
              <ArchPortrait member={member} size="md" />
            </div>

            <div className="relative mt-5 flex flex-1 flex-col items-center">
              {member.area && (
                <span className="rounded-full bg-gold/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-navy">
                  {member.area}
                </span>
              )}
              <h3 className="mt-3 font-display text-xl text-navy leading-snug">{member.name}</h3>
              <p className="mt-0.5 mb-4 text-sm text-muted-foreground">{member.role}</p>
              <div className="mt-auto w-full border-t border-border/70 pt-4">
                {member.emails.map((email) => (
                  <EmailLink key={email} email={email} />
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
  );
};

export default DIATeam;
