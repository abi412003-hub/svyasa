/**
 * One normalised list of every S-VYASA programme for the Programme Finder.
 *
 * - Catalogue (names, level, campus, duration): src/components/admissions/programsData.ts
 * - Eligibility, careers, study areas: src/data/courses.ts and src/data/academicsContent.ts
 * - Fees: ONLY the official "S-VYASA Fee Structure 2025-26" (Global City Campus) and the
 *   published fee tables in academicsContent.ts. Anything else says "fee on request" —
 *   no figure is ever guessed.
 */
import { programs, type Program } from "@/components/admissions/programsData";
import { courses, type Course } from "@/data/courses";
import { staticCourses } from "@/data/academicsContent";
import type { ScholarshipId } from "@/data/scholarships";

export type Level = Program["level"];
export type Campus = Program["campus"];
export type Interest = "tech" | "business" | "yoga" | "health" | "psychology" | "science" | "research";
export type Qualification = "any" | "12th" | "diploma" | "bachelors" | "masters" | "medical";
export type Stream = "pcm" | "pcb";
export type Mode = "campus" | "distance" | "short";

export type FeeInfo = {
  /** Year-by-year tuition in ₹ (official figures only). */
  years: number[] | null;
  /** Lower fee that applies with a merit rank, per year. */
  meritPerYear?: number;
  /** Whole-programme amount in ₹ when published. */
  total: number | null;
  /** Shown under the figures. */
  note?: string;
  /** Published table to show as-is (Prashanti programmes). */
  table?: { headers: string[]; rows: string[][]; totalRow?: string[] };
  source: "official-2025-26" | "published-table" | "on-request";
};

export type FinderProgramme = {
  id: string;
  name: string;
  level: Level;
  campus: Campus;
  mode: Mode;
  discipline: string;
  course: string;
  duration: string;
  years: number | null;
  interests: Interest[];
  minQualification: Qualification;
  stream?: Stream;
  lateral?: boolean;
  eligibility: { primary: string; minMarks: string | null; extras: string[] };
  fees: FeeInfo;
  syllabus: { title: string; subjects: string[] }[];
  studyAreas: string[];
  careers: { title: string; description: string; demand?: string }[];
  scholarships: ScholarshipId[];
  brochure?: string;
  slug: string | null;
  detailUrl: string;
  applyUrl: string;
};

const BROCHURES = "/documents/mandatory-disclosure/compliance-2025-26";
const REGISTRATION_NOTE = "Plus one-time registration ₹24,000 (incl. ₹10,000 non-refundable) and application ₹1,000.";

/** Old URLs in the catalogue → current course slug. */
const SLUG_BY_ID: Record<string, string> = {
  "bca-cyber": "bca-cybersecurity-ethical-hacking-digital-forensics",
  "bca-ai-cloud": "bca-artificial-intelligence-cloud-computing-devops",
  "bba-sports": "bba-in-sports-management",
  "bba-aviation": "bba-logistics-and-aviation",
  "bba-intl": "bba-business-management-digital-marketing-business-analytics",
  "bsc-cs": "bsc-computer-science",
  "bcom-acca": "bcom-international-accounting-finance-acca",
  "btech-cse": "btech-computer-science-engineering",
  "btech-cse-le": "btech-computer-science-engineering",
  "btech-aiml-le": "btech-artificial-intelligence-machine-learning",
  "btech-ds-le": "btech-computer-science-engineering-data-science",
  "btech-csit": "btech-computer-science-information-technology",
  "btech-se": "btech-computer-science-software-engineering",
  "btech-aiml": "btech-artificial-intelligence-machine-learning",
  "btech-ds": "btech-computer-science-engineering-data-science",
  "btech-cyber": "btech-computer-science-engineering-cyber-security",
  bot: "bachelor-of-occupational-therapy",
  "bsc-clinical-psych": "bsc-clinical-psychology",
  "mca-cloud": "mca-cloud-computing-devops",
  "mca-cyber": "mca-cybersecurity-ethical-hacking-cyber-forensics",
  "mca-aiml": "mca-artificial-intelligence-machine-learning-data-science",
  "mca-ds": "mca-data-science",
  "mba-dual": "mba-dual-specialisation",
  "mba-marketing": "mba-marketing-finance-business-analytics",
  "mba-hospital": "mba-hospital-administration-medical-tourism",
  "mba-logistics": "mba-logistics-supply-chain-management",
  "mba-digital": "mba-digital-business-management-data-analytics",
  "mba-ai": "mba-pro-ai-data-analytics",
  "mba-dm": "mba-digital-marketing-ai",
  "msc-cyber": "msc-cybersecurity-ethical-hacking-cyber-forensics",
  "msc-ds": "msc-data-science",
  "msc-clinical": "msc-clinical-psychology",
  "msc-neuro": "msc-neuropsychology",
  "msc-counselling": "msc-counselling-psychology",
  "msc-health": "msc-health-psychology",
  "phd-cs": "phd-computer-science",
  "phd-cse": "phd-computer-science-engineering",
  "phd-mgmt": "phd-commerce-management",
  "phd-applied": "phd-applied-sciences",
  "phd-allied": "phd-allied-sciences",
  bpt: "bachelor-of-physiotherapy",
  yic: "yoga-instructor-course",
  "bsc-yoga-wellness": "bsc-yoga-vedic-therapy",
  "bsc-yoga-therapy": "bsc-yoga-therapy",
  "bsc-yoga-distance": "bsc-yoga-distance",
  bnys: "bachelor-of-naturopathy-yogic-sciences",
  "msc-yoga-therapy": "msc-yoga-therapy",
  "ma-yoga": "master-of-arts-yoga-darshanam",
  "msc-yoga-wellness": "msc-yoga-vedic-therapy",
  "msc-yoga-distance": "msc-yoga-distance",
  "md-yoga": "doctor-of-medicine-yoga",
  "phd-yoga": "phd-yoga",
  "phd-naturopathy": "phd-yoga",
  "phd-dance": "phd-yoga",
  smet: "self-management-excessive-tension",
  "ayurveda-lifestyle": "ayurveda-lifestyle-management",
  "yoga-humanities": "division-yoga-humanities",
  "nr-yic": "non-residential-yic",
  anttc: "aerial-yoga-teacher-training",
  "dyt-distance": "dyt-distance",
  "yic-distance": "yic-distance",
  "pgdyt-distance": "pgdyt-distance",
  "pgdytd-distance": "pgdytd-distance",
  mpt: "master-of-physiotherapy",
};

/** Official Fee Structure 2025-26 (Global City Campus), tuition per year in ₹. */
const OFFICIAL_FEES: Record<string, { years: number[]; meritPerYear?: number; total?: number; note?: string }> = {
  "btech-cse": { years: [500000, 500000, 500000, 500000], meritPerYear: 300000 },
  "btech-se": { years: [500000, 500000, 500000, 500000], meritPerYear: 300000 },
  "btech-aiml": { years: [500000, 500000, 500000, 500000], meritPerYear: 300000 },
  "btech-ds": { years: [500000, 500000, 500000, 500000], meritPerYear: 300000 },
  "btech-cyber": { years: [500000, 500000, 500000, 500000], meritPerYear: 300000 },
  "bca-cyber": { years: [196000, 196000, 196000] },
  "bca-ai-cloud": { years: [196000, 196000, 196000] },
  "bsc-cs": { years: [196000, 196000, 196000], note: "As published for B.Sc AI, Data Science & Software Systems." },
  "mca-cloud": { years: [200000, 200000] },
  "mca-cyber": { years: [200000, 200000] },
  "mca-aiml": { years: [200000, 200000] },
  "mca-ds": { years: [200000, 200000], note: "As published for MCA Data Science & Big Data Analytics." },
  "msc-cyber": { years: [200000, 200000] },
  bot: { years: [225000, 150000, 150000], note: "Years 1–3 as published; clinical training with Cadabam's Hospitals." },
  "bsc-clinical-psych": { years: [200000, 200000, 200000], note: "B.Sc Clinical Psychology (Hons.): ₹2,50,000 + ₹2,00,000 + ₹2,00,000." },
  "msc-clinical": { years: [225000, 225000] },
  "bba-aviation": { years: [190000, 190000, 190000] },
  "bba-intl": { years: [190000, 190000, 190000] },
  "bba-sports": { years: [190000, 190000, 190000] },
  "bcom-acca": { years: [190000, 190000, 190000] },
  ...Object.fromEntries(
    ["mba-dual", "mba-marketing", "mba-hospital", "mba-logistics", "mba-digital"].map((id) => [
      id,
      {
        years: [300000, 300000],
        total: 625000,
        note: "Karnataka students ₹6,25,000 in total (4 instalments, incl. registration & application); other states, NRI & SAARC ₹7,00,000.",
      },
    ]),
  ),
};

const parseRupees = (s: string | undefined) => {
  if (!s) return null;
  const m = s.replace(/,/g, "").match(/(\d{3,})/);
  return m ? Number(m[1]) : null;
};

const tableTotal = (t: FeeInfo["table"]) => {
  if (!t) return null;
  if (t.totalRow) return parseRupees(t.totalRow[t.totalRow.length - 1]);
  const totalRow = t.rows.find((r) => /^total/i.test(r[0]));
  if (totalRow) return parseRupees(totalRow[totalRow.length - 1]);
  if (/total/i.test(t.headers[t.headers.length - 1] ?? "")) return parseRupees(t.rows[0]?.[t.rows[0].length - 1]);
  return null;
};

const yearsFrom = (duration: string) => {
  const m = duration.match(/([\d.]+)\s*(?:-\s*[\d.]+\s*)?years?/i);
  if (m) return Number(m[1]);
  const months = duration.match(/(\d+)\s*months?/i);
  if (months) return Number(months[1]) / 12;
  return null;
};

const interestsFor = (p: Program): Interest[] => {
  const set = new Set<Interest>();
  const d = p.discipline.toLowerCase();
  const n = p.name.toLowerCase();
  if (d.includes("computer")) set.add("tech");
  if (d.includes("management")) set.add("business");
  if (d.includes("yoga")) set.add("yoga");
  if (d.includes("allied") || /physio|occupational|naturopathy|md yoga/.test(n)) set.add("health");
  if (d.includes("psychology")) set.add("psychology");
  if (d === "science" || /data science|ai|artificial/.test(n)) set.add("science");
  if (/data|ai |artificial|cyber|cloud/.test(n)) set.add("tech");
  if (p.level === "phd") set.add("research");
  return [...set];
};

const minQualificationFor = (p: Program, lateral: boolean): Qualification => {
  const n = p.name.toLowerCase();
  if (lateral) return "diploma";
  if (/md yoga|for doctors/.test(n)) return "medical";
  if (p.level === "phd") return "masters";
  if (p.level === "postgraduate") return "bachelors";
  if (p.level === "undergraduate") return "12th";
  if (p.level === "distance") return /msc|pgdyt/i.test(p.name) ? "bachelors" : "12th";
  return "any";
};

const streamFor = (c: Course | undefined): Stream | undefined => {
  const e = c?.eligibility.primary.toLowerCase() ?? "";
  if (/physics.*chemistry.*math/.test(e)) return "pcm";
  if (/physics.*chemistry.*biology/.test(e)) return "pcb";
  return undefined;
};

const scholarshipsFor = (p: Program): ScholarshipId[] => {
  const ids: ScholarshipId[] = [];
  if (p.course === "B.TECH." && !p.id.endsWith("-le") && OFFICIAL_FEES[p.id]?.meritPerYear) ids.push("btech-merit");
  if (["undergraduate", "postgraduate", "phd"].includes(p.level)) ids.push("karnataka-ssp", "nsp");
  if (p.level === "phd") ids.push("net-jrf");
  return ids;
};

const brochureFor = (p: Program): string | undefined => {
  switch (p.course) {
    case "B.TECH.": return `${BROCHURES}/BTech_Brochure_2025-26.pdf`;
    case "BCA": return `${BROCHURES}/BCA_Brochure_2025-26.pdf`;
    case "BBA": case "BCOM": return `${BROCHURES}/BBA_Brochure_2025-26.pdf`;
    case "MBA": return `${BROCHURES}/MBA_Brochure_2025-26.pdf`;
    case "MCA": return `${BROCHURES}/MCA_Brochure_2025-26.pdf`;
  }
  if (p.discipline === "Clinical Psychology") return `${BROCHURES}/Psychology_Brochure_2025-26.pdf`;
  if (p.id === "bsc-cs" || p.id === "msc-ds") return `${BROCHURES}/BSc_Brochure_2025-26.pdf`;
  if (p.campus === "global") return `${BROCHURES}/S-VYASA_All-in-One_Brochure_2025-26.pdf`;
  return undefined;
};

const courseBySlug = new Map<string, Course>([
  ...courses.map((c) => [c.slug, c] as const),
  ...staticCourses.map((c) => [c.slug, c] as const), // fuller published data wins
]);

const build = (p: Program): FinderProgramme => {
  const lateral = p.id.endsWith("-le");
  const slug = SLUG_BY_ID[p.id] ?? null;
  const c = slug ? courseBySlug.get(slug) : undefined;
  const official = OFFICIAL_FEES[p.id.replace(/-le$/, "")];
  const publishedTable = staticCourses.some((s) => s.slug === slug) ? c?.fee.fullTable : undefined;

  let fees: FeeInfo;
  if (official) {
    const years = lateral ? official.years.slice(1) : official.years;
    fees = {
      years,
      meritPerYear: official.meritPerYear,
      total: official.total ?? years.reduce((a, b) => a + b, 0),
      note: [lateral ? "Lateral entry joins in the second year." : "", official.note ?? "", official.total ? "" : REGISTRATION_NOTE]
        .filter(Boolean)
        .join(" "),
      source: "official-2025-26",
    };
  } else if (publishedTable) {
    fees = { years: null, total: tableTotal(publishedTable), table: publishedTable, note: c?.fee.perks, source: "published-table" };
  } else {
    fees = { years: null, total: null, source: "on-request" };
  }

  const detailUrl = slug && !/personality|olympiad/.test(p.href) ? `/courses/${slug}` : "/contact-us";

  return {
    id: p.id,
    name: p.name,
    level: p.level,
    campus: p.campus,
    mode: p.level === "distance" ? "distance" : p.level === "certificate" ? "short" : "campus",
    discipline: p.discipline,
    course: p.course,
    duration: lateral ? "3 Years (Lateral Entry)" : p.duration,
    years: lateral ? 3 : yearsFrom(p.duration),
    interests: interestsFor(p),
    minQualification: minQualificationFor(p, lateral),
    stream: streamFor(c),
    lateral,
    eligibility: lateral
      ? {
          primary: "Diploma in Engineering (or B.Sc. with Mathematics) from a recognised board/university",
          minMarks: null,
          extras: ["Admitted directly to the second year of B.Tech."],
        }
      : c?.eligibility ?? { primary: "Please contact admissions for eligibility.", minMarks: null, extras: [] },
    fees,
    syllabus: c?.learningJourney?.map((j) => ({ title: `${j.semester} · ${j.title}`, subjects: j.subjects })) ?? [],
    studyAreas: c?.highlights?.map((h) => h.title).filter(Boolean) ?? [],
    careers: c?.careers?.map((k) => ({ title: k.title, description: k.description, demand: k.demand })) ?? [],
    scholarships: scholarshipsFor(p),
    brochure: brochureFor(p),
    slug,
    detailUrl,
    applyUrl: p.campus === "global" ? "/apply/global-city-campus#apply-form" : "/apply/prashanti-campus#apply-form",
  };
};

export const finderProgrammes: FinderProgramme[] = programs.map(build);

// ---------------------------------------------------------------------------
// Matching
// ---------------------------------------------------------------------------

const QUAL_RANK: Record<Qualification, number> = { any: 0, "12th": 1, diploma: 1.5, bachelors: 2, masters: 3, medical: 2.5 };

export type MatchInput = {
  qualification?: Qualification;
  stream?: Stream | "commerce" | "arts";
  interests?: Interest[];
  campus?: Campus | "any";
  mode?: Mode | "any";
  /** Max tuition per year in ₹. */
  budget?: number | null;
};

export const isEligible = (p: FinderProgramme, q?: Qualification, stream?: MatchInput["stream"]) => {
  if (!q) return null;
  if (p.minQualification === "medical") return q === "medical";
  if (p.minQualification === "diploma") return q === "diploma";
  if (QUAL_RANK[q] < QUAL_RANK[p.minQualification]) return false;
  // A stream requirement only matters at the 12th level.
  if (p.stream && (q === "12th") && stream && stream !== p.stream) return false;
  return true;
};

/** The level a person would normally study next. */
const nextLevel = (q?: Qualification): Level[] => {
  switch (q) {
    case "12th": return ["undergraduate"];
    case "diploma": return ["undergraduate"];
    case "bachelors": return ["postgraduate", "distance"];
    case "medical": return ["postgraduate", "distance"];
    case "masters": return ["phd"];
    case "any": return ["certificate", "distance"];
    default: return [];
  }
};

export const annualFee = (p: FinderProgramme) => {
  if (p.fees.meritPerYear) return p.fees.meritPerYear;
  if (p.fees.years?.length) return Math.min(...p.fees.years);
  if (p.fees.total && p.years) return Math.round(p.fees.total / Math.max(1, p.years));
  return p.fees.total;
};

export type Scored = { programme: FinderProgramme; score: number; eligible: boolean | null; reasons: string[] };

export const scoreProgrammes = (input: MatchInput): Scored[] => {
  const wanted = nextLevel(input.qualification);
  return finderProgrammes
    .map((p) => {
      let score = 0;
      const reasons: string[] = [];
      const eligible = isEligible(p, input.qualification, input.stream);
      if (eligible) score += 40;
      if (eligible === false) score -= 60;
      if (wanted.includes(p.level)) {
        score += 25;
        reasons.push("match.reason.level");
      }
      const overlap = (input.interests ?? []).filter((i) => p.interests.includes(i));
      if (overlap.length) {
        score += 30 + overlap.length * 4;
        reasons.push("match.reason.interest");
      }
      if (input.campus && input.campus !== "any" && p.campus === input.campus) {
        score += 12;
        reasons.push("match.reason.campus");
      }
      if (input.mode && input.mode !== "any") {
        if (p.mode === input.mode) {
          score += 12;
          reasons.push("match.reason.mode");
        } else score -= 8;
      }
      const fee = annualFee(p);
      if (input.budget && fee != null) {
        if (fee <= input.budget) {
          score += 10;
          reasons.push("match.reason.budget");
        } else score -= 25;
      }
      return { programme: p, score, eligible, reasons };
    })
    .sort((a, b) => b.score - a.score);
};

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;
