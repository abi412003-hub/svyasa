import { motion, Variants } from "framer-motion";
import { ChevronDown, GraduationCap } from "lucide-react";
import { FacultyProfileModal, type FacultyProfile } from "@/components/faculty/FacultyProfileModal";
import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import ResearchSubNav from "@/components/research/ResearchSubNav";
import { revealViewport, useSideReveal } from "@/components/motion/SideReveal";
import {
  researchFaculty,
  researchFacultySections,
  type ResearchFacultyMember,
} from "@/data/researchFaculty";

/* ── Variants ── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const groupLabels = { leadership: "Academic Leadership Board", staff: "Faculty and Staff", project: "Project Staff" } as const;

/** The shape the shared profile window understands. */
const toProfile = (m: ResearchFacultyMember): FacultyProfile => ({
  id: m.id,
  name: m.name,
  designation: m.designation,
  photo: m.photo,
  roundPhoto: true,
  section: m.section,
  groupLabel: groupLabels[m.section],
  department: "Anvesana Research Labs",
  bio: m.bio,
  qualificationsList: m.qualifications,
  profileSections: m.sections,
});

const initials = (name: string) =>
  name
    .replace(/^(Dr|Mr|Ms|Mrs)\.?\s+/i, "")
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/* ── Round portrait: zooms in as its card arrives; initials if the photo can't load ── */
function Portrait({ member, className }: { member: ResearchFacultyMember; className: string }) {
  const [failed, setFailed] = useState(false);
  const { photo } = useSideReveal();
  return (
    <div className={`${className} relative shrink-0 overflow-hidden rounded-full bg-cream`}>
      <motion.div variants={photo} className="h-full w-full">
        {failed ? (
          <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy to-primary font-display text-2xl text-white">
            {initials(member.name)}
          </span>
        ) : (
          <img
            src={member.photo}
            alt={`${member.name}, ${member.designation}`}
            width={400}
            height={400}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          />
        )}
      </motion.div>
    </div>
  );
}

/* ── Leadership Card (large) ── */
function LeadershipCard({ member, index, onOpen }: { member: ResearchFacultyMember; index: number; onOpen: () => void }) {
  const { card } = useSideReveal();
  return (
    <motion.article
      data-testid="research-faculty-card"
      variants={card(index)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col items-center overflow-hidden rounded-3xl border border-border bg-white px-6 pb-7 pt-8 text-center shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-[hsl(var(--saffron))] hover:shadow-xl"
    >
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-br from-[hsl(var(--navy))] via-[hsl(var(--navy))] to-[hsl(var(--teal))]" aria-hidden>
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-[hsl(var(--saffron))]/30" />
      </div>
      <div className="relative rounded-full bg-gradient-to-b from-[hsl(var(--saffron))] to-[hsl(var(--saffron))]/40 p-[4px] shadow-[0_16px_36px_-14px_rgba(15,30,60,0.55)] mb-5">
        <Portrait member={member} className="h-40 w-40 ring-4 ring-white" />
      </div>
      <h3 className="font-['Playfair_Display',serif] text-xl text-[hsl(var(--navy))] font-bold leading-tight mb-1.5">{member.name}</h3>
      <p className="text-[hsl(var(--teal))] text-sm font-medium mb-3">{member.designation}</p>
      {member.qualifications[0] && (
        <p className="text-muted-foreground text-xs mb-5 leading-snug line-clamp-2">{member.qualifications.join(" · ")}</p>
      )}
      <button
        type="button"
        onClick={onOpen}
        className="mt-auto text-xs font-semibold text-[hsl(var(--saffron))] border border-[hsl(var(--saffron))]/40 px-4 py-1.5 rounded-full group-hover:bg-[hsl(var(--saffron))] group-hover:text-white transition-all duration-200"
      >
        View Profile →<span className="sr-only"> of {member.name}</span>
      </button>
    </motion.article>
  );
}

/* ── Staff Card (standard) ── */
function StaffCard({ member, index, onOpen }: { member: ResearchFacultyMember; index: number; onOpen: () => void }) {
  const { card } = useSideReveal();
  return (
    <motion.article
      data-testid="research-faculty-card"
      variants={card(index)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      whileHover={{ y: -4 }}
      className="group relative flex items-center gap-5 rounded-2xl border border-border bg-white p-5 transition-[box-shadow,border-color] duration-200 hover:border-[hsl(var(--teal))]/50 hover:shadow-lg"
    >
      <div className="rounded-full bg-gradient-to-b from-[hsl(var(--saffron))] to-[hsl(var(--teal))]/60 p-[3px] shrink-0">
        <Portrait member={member} className="h-24 w-24 ring-2 ring-white" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-[hsl(var(--navy))] text-base leading-tight">{member.name}</h3>
        <p className="text-[hsl(var(--teal))] text-sm mt-1">{member.designation}</p>
        {member.qualifications[0] && (
          <p className="mt-1.5 flex items-start gap-1 text-xs text-muted-foreground leading-snug">
            <GraduationCap size={13} className="mt-px shrink-0" aria-hidden />
            <span className="line-clamp-2">{member.qualifications.join(" · ")}</span>
          </p>
        )}
        <button
          type="button"
          onClick={onOpen}
          className="mt-2.5 text-xs font-semibold text-[hsl(var(--saffron))] hover:underline underline-offset-4 after:absolute after:inset-0 after:content-['']"
        >
          View Profile →<span className="sr-only"> of {member.name}</span>
        </button>
      </div>
    </motion.article>
  );
}

/* ── Section Heading ── */
function SectionHeading({ id, label, title, count }: { id: string; label: string; title: string; count: number }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end gap-3 mb-10">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-[3px] w-8 bg-[hsl(var(--saffron))]" />
          <span className="text-[hsl(var(--teal))] text-xs font-semibold uppercase tracking-widest">{label}</span>
        </div>
        <h2 id={id} className="font-['Playfair_Display',serif] text-2xl md:text-3xl text-[hsl(var(--navy))] font-bold">{title}</h2>
      </div>
      <span className="inline-flex items-center bg-[hsl(var(--cream))] text-[hsl(var(--navy))] text-sm font-semibold px-3 py-1 rounded-full border border-border">
        {count} Members
      </span>
    </div>
  );
}

/* ── Page ── */
export default function ResearchFaculty() {
  const [selected, setSelected] = useState<FacultyProfile | null>(null);
  const bySection = (id: ResearchFacultyMember["section"]) => researchFaculty.filter((f) => f.section === id);
  const leadership = bySection("leadership");
  const staff = bySection("staff");
  const project = bySection("project");
  const open = (m: ResearchFacultyMember) => setSelected(toProfile(m));

  return (
    <Layout>
      <ResearchSubNav />
      {/* Hero */}
      <section
        className="relative flex flex-col items-center justify-center h-[45vh] sm:h-[38vh] overflow-hidden"
        style={{ background: "linear-gradient(160deg, hsl(210 60% 12%) 0%, hsl(210 52% 23%) 50%, hsl(180 45% 25%) 100%)" }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute top-6 left-6 md:left-8 flex items-center gap-2 text-white/60 text-xs z-10">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link to="/research" className="hover:text-white transition-colors">Research</Link>
          <span>/</span>
          <span className="text-white/40">Research Faculty</span>
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[hsl(var(--saffron-light))] text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Anvesana Research
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-['Playfair_Display',serif] text-4xl md:text-6xl text-white font-bold mb-4"
          >
            Research Faculty
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mx-auto h-[2px] w-16 bg-[hsl(var(--saffron))]"
          />
        </div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40"
        >
          <ChevronDown size={24} />
        </motion.div>
      </section>

      {/* Stats bar */}
      <div className="bg-[hsl(var(--navy))] py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-wrap gap-8 items-center justify-center sm:justify-start">
          {[
            { n: leadership.length, label: "Academic Leadership" },
            { n: staff.length, label: "Faculty & Staff" },
            { n: project.length, label: "Project Staff" },
            { n: researchFaculty.length, label: "Total Members" },
          ].map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <p className="text-[hsl(var(--saffron))] font-['DM_Mono',monospace] text-2xl font-bold">{s.n}</p>
              <p className="text-white/60 text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="py-16 max-w-7xl mx-auto px-6 lg:px-10 space-y-20 overflow-x-clip">
        {researchFacultySections.map((sec, si) => {
          const members = bySection(sec.id);
          return (
            <div key={sec.id} className="space-y-20">
              {si > 0 && <div className="border-t border-dashed border-border" />}
              <section aria-labelledby={`rf-${sec.id}`} data-testid={`research-faculty-${sec.id}`}>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeUp}>
                  <SectionHeading id={`rf-${sec.id}`} label={sec.label} title={sec.title} count={members.length} />
                </motion.div>
                <div
                  className={
                    sec.id === "leadership"
                      ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6"
                      : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                  }
                >
                  {members.map((m, i) =>
                    sec.id === "leadership" ? (
                      <LeadershipCard key={m.id} member={m} index={i} onOpen={() => open(m)} />
                    ) : (
                      <StaffCard key={m.id} member={m} index={i} onOpen={() => open(m)} />
                    ),
                  )}
                </div>
              </section>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <section
        className="py-20 text-center"
        style={{ background: "linear-gradient(160deg, hsl(210 60% 12%) 0%, hsl(210 52% 23%) 60%, hsl(180 45% 25%) 100%)" }}
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="max-w-2xl mx-auto px-6"
        >
          <motion.h2 variants={fadeUp} className="font-['Playfair_Display',serif] text-3xl md:text-4xl text-white font-bold mb-4">
            Collaborate with Our Researchers
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/75 text-lg mb-8">
            Partner with world-class scientists and yogic scholars to advance integrative health research.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/research/facility"
              className="inline-flex items-center justify-center gap-2 bg-[hsl(var(--saffron))] text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-[hsl(var(--saffron-dark))] transition-colors"
            >
              Explore Research Labs →
            </Link>
            <Link
              to="/research/ongoing-projects"
              className="inline-flex items-center justify-center gap-2 border border-white text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-white/10 transition-colors"
            >
              View Ongoing Projects →
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Modal */}
      {selected && <FacultyProfileModal member={selected} onClose={() => setSelected(null)} />}
    </Layout>
  );
}
