import { motion, useReducedMotion, type MotionProps } from "framer-motion";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  FlaskConical,
  Heart,
  HeartPulse,
  Library,
  Monitor,
} from "lucide-react";

// The official organogram (svyasa.edu.in › Mandatory Disclosure › UGC › administration.pdf, page 2),
// drawn as a tree the way the PDF draws it. An item with `href` links to its page on this site;
// one without is shown as plain text.

type OrgItem = { name: string; href?: string; children?: OrgItem[] };
type Theme = "orange" | "blue";
type OrgUnit = {
  name: string;
  href?: string;
  icon: LucideIcon;
  theme: Theme;
  /** "chain": boxes stacked under each other with stems (as in the PDF's division columns);
   *  "rail": boxes hanging off one side line (as in the PDF's Centres bus). */
  layout: "chain" | "rail";
  items: OrgItem[];
  /** The common department drawn under the Management column in the PDF */
  common?: { name: string; note: string };
};

const school = (division: string, slug: string) => `/divisions/${division}/schools/${slug}`;

export const orgUnits: OrgUnit[] = [
  {
    name: "Division of Yoga Spirituality",
    href: "/divisions/yoga-spirituality",
    icon: Heart,
    theme: "orange",
    layout: "chain",
    items: [
      { name: "School of Yogic Sciences (SYS)", href: school("yoga-spirituality", "school-of-yogic-sciences") },
      { name: "Varahamihira Advanced Centre of Vedic Technology Research (VMAC VTR)", href: school("yoga-spirituality", "vmac") },
      { name: "IKS Centre" },
    ],
  },
  {
    name: "Division of Yoga and Life Sciences",
    href: "/divisions/yoga-life-sciences",
    icon: FlaskConical,
    theme: "orange",
    layout: "chain",
    items: [
      { name: "School of Yoga and Naturopathic Medicine (SSYNM)", href: school("yoga-life-sciences", "school-of-yoga-and-naturopathic-medicine") },
      { name: "School of Physiotherapy (SoPT)", href: school("yoga-life-sciences", "school-of-physiotherapy") },
      {
        name: "School of Allied Health Sciences (AHS)",
        href: school("yoga-life-sciences", "school-of-allied-and-healthcare"),
        children: [{ name: "Dept. of Psychology" }],
      },
    ],
  },
  {
    name: "Division of Yoga & Physical Sciences",
    href: "/divisions/yoga-physical-sciences",
    icon: Monitor,
    theme: "orange",
    layout: "chain",
    items: [
      { name: "School of Computer Sciences & Applications (CSA)", href: school("yoga-physical-sciences", "school-of-computer-sciences") },
      { name: "School of Design (UID)" },
      {
        name: "School of Engineering & Technology (ET)",
        href: school("yoga-physical-sciences", "school-of-engineering"),
        children: [
          { name: "Dept. of CSE (Core)" },
          { name: "Dept. of AI & ML" },
          { name: "Dept. of Robotics & IoT, Blockchain" },
          { name: "Dept. of ECE" },
        ],
      },
    ],
  },
  {
    name: "Division of Yoga & Management Studies",
    href: "/divisions/yoga-management-studies",
    icon: Briefcase,
    theme: "orange",
    layout: "chain",
    items: [{ name: "School of Management and Commerce (SoMC)", href: school("yoga-management-studies", "school-of-commerce-and-management") }],
    common: { name: "Department – Science & Humanities (S&H)", note: "Common department serving all Schools" },
  },
  {
    name: "Division of Yoga & Humanities",
    href: "/divisions/yoga-humanities",
    icon: BookOpen,
    theme: "orange",
    layout: "chain",
    items: [{ name: "School of Performing Arts", href: school("yoga-humanities", "school-of-performing-arts") }],
  },
  {
    name: "Centres & Specialized Units",
    icon: Brain,
    theme: "blue",
    layout: "rail",
    items: [
      {
        name: "ANVESANA – Advanced Research Laboratories",
        href: "/research/carim",
        children: [{ name: "Centre for Advanced Research in Integrative Medicine" }],
      },
      { name: "CODE – Center for Online and Distance Education", href: "/divisions/code" },
      { name: "Centre for Doctoral Studies", href: "/programs/phd-programmes" },
      { name: "Centre for Short Term Courses" },
    ],
  },
  {
    name: "Vasishtha School of Health Integration (VASHI)",
    icon: HeartPulse,
    theme: "blue",
    layout: "chain",
    items: [{ name: "Arogyadhama Health Home" }],
  },
];

const THEMES = {
  orange: {
    header: "from-primary to-accent",
    glow: "hover:shadow-primary/25",
    line: "bg-primary/60",
    border: "border-primary/30 hover:border-primary",
    text: "group-hover:text-primary",
    deptBorder: "border-accent/40 hover:border-accent",
  },
  blue: {
    header: "from-blue-700 to-blue-500",
    glow: "hover:shadow-blue-500/25",
    line: "bg-blue-400",
    border: "border-blue-200 hover:border-blue-500",
    text: "group-hover:text-blue-600",
    deptBorder: "border-blue-200 hover:border-blue-400",
  },
} as const;

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

/** Shared in-view animation helpers; `still` turns every animation off (reduced motion). */
function useAnim() {
  const still = useReducedMotion() ?? false;
  const box = (delay: number): MotionProps =>
    still
      ? {}
      : {
          initial: { opacity: 0, y: 18, scale: 0.96 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, margin: "-30px" },
          transition: { duration: 0.45, delay, ease: EASE },
        };
  const line = (delay: number, axis: "x" | "y"): MotionProps =>
    still
      ? {}
      : {
          initial: axis === "y" ? { scaleY: 0 } : { scaleX: 0 },
          whileInView: axis === "y" ? { scaleY: 1 } : { scaleX: 1 },
          viewport: { once: true, margin: "-30px" },
          transition: { duration: 0.35, delay, ease: "easeOut" },
        };
  return { still, box, line };
}

function Stem({ theme, delay, className = "h-5" }: { theme: Theme; delay: number; className?: string }) {
  const { line } = useAnim();
  return <motion.span aria-hidden className={`block mx-auto w-[2px] origin-top ${THEMES[theme].line} ${className}`} {...line(delay, "y")} />;
}

/** One box on the chart. Links get an arrow that shows on hover. */
function ItemBox({ item, theme, delay, size = "school", align = "center" }: {
  item: OrgItem;
  theme: Theme;
  delay: number;
  size?: "school" | "dept";
  align?: "center" | "left";
}) {
  const t = THEMES[theme];
  const { still, box } = useAnim();
  const base =
    size === "school"
      ? `px-3 py-2.5 text-[13px] font-medium text-foreground/85 bg-card border-2 ${t.border}`
      : `px-2.5 py-1.5 text-xs text-muted-foreground bg-muted/40 border ${t.deptBorder}`;
  const body = (
    <span className={`flex items-start gap-1.5 ${align === "center" ? "justify-center text-center" : "text-left"}`}>
      <span className={`leading-snug transition-colors ${t.text}`}>{item.name}</span>
      {item.href && (
        <ArrowUpRight aria-hidden className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
      )}
    </span>
  );
  return (
    <motion.div
      data-testid="org-box"
      {...box(delay)}
      whileHover={still ? undefined : { y: -3, scale: 1.02 }}
      className={`group relative rounded-lg shadow-sm hover:shadow-lg ${t.glow} transition-[box-shadow,border-color] duration-300 ${base}`}
    >
      {item.href ? (
        <Link to={item.href} className="block">
          {body}
        </Link>
      ) : (
        body
      )}
    </motion.div>
  );
}

/** Boxes hanging off one side line: ├ box / └ box. */
function Rail({ items, theme, delay, size, depth = 0 }: {
  items: OrgItem[];
  theme: Theme;
  delay: number;
  size: "school" | "dept";
  depth?: number;
}) {
  const t = THEMES[theme];
  const { line } = useAnim();
  // The tick sits level with the first text line of each box.
  const tick = size === "school" ? "1.65rem" : "1.2rem";
  return (
    <div className={depth === 0 ? "ml-3" : "ml-4"}>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        const d = delay + i * 0.08;
        return (
          <div key={item.name} className="relative pl-5 pt-2.5">
            <motion.span
              aria-hidden
              className={`absolute left-0 top-0 w-[2px] origin-top ${t.line}`}
              style={{ height: last ? tick : "100%" }}
              {...line(d, "y")}
            />
            <motion.span
              aria-hidden
              className={`absolute left-0 w-5 h-[2px] origin-left ${t.line}`}
              style={{ top: tick }}
              {...line(d + 0.1, "x")}
            />
            <ItemBox item={item} theme={theme} delay={d + 0.15} size={size} align="left" />
            {item.children && <Rail items={item.children} theme={theme} delay={d + 0.25} size="dept" depth={depth + 1} />}
          </div>
        );
      })}
    </div>
  );
}

/** A level-1 box: division, Centres & Specialized Units, or VASHI. */
function UnitHeader({ unit, delay }: { unit: OrgUnit; delay: number }) {
  const t = THEMES[unit.theme];
  const { still, box } = useAnim();
  const Icon = unit.icon;
  const inner = (
    <div className={`flex items-center gap-2.5 bg-gradient-to-br ${t.header} px-3.5 py-3.5 min-h-[76px]`}>
      <span className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110">
        <Icon className="w-[18px] h-[18px] text-white" />
      </span>
      <h3 className="font-heading text-[13px] xl:text-sm font-semibold text-white leading-tight">{unit.name}</h3>
    </div>
  );
  return (
    <motion.div
      data-testid="org-unit"
      {...box(delay)}
      whileHover={still ? undefined : { y: -4 }}
      className={`group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl ${t.glow} transition-shadow duration-300`}
    >
      {/* light sweep on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/25 opacity-0 group-hover:opacity-100 group-hover:left-[120%] transition-all duration-700"
      />
      {unit.href ? (
        <Link to={unit.href} className="block">
          {inner}
        </Link>
      ) : (
        inner
      )}
    </motion.div>
  );
}

function UnitColumn({ unit, index }: { unit: OrgUnit; index: number }) {
  const base = 0.35 + index * 0.08;
  const childBase = base + 0.35;
  return (
    <div className="flex flex-col">
      {/* drop from the bus — desktop tree only */}
      <div className="hidden lg:block">
        <Stem theme={unit.theme} delay={base - 0.1} className="h-6" />
      </div>
      <UnitHeader unit={unit} delay={base} />
      {unit.layout === "rail" ? (
        <Rail items={unit.items} theme={unit.theme} delay={childBase} size="school" />
      ) : (
        unit.items.map((item, i) => {
          const d = childBase + i * 0.12;
          return (
            <div key={item.name}>
              <Stem theme={unit.theme} delay={d} />
              <ItemBox item={item} theme={unit.theme} delay={d + 0.08} />
              {item.children && <Rail items={item.children} theme={unit.theme} delay={d + 0.2} size="dept" />}
            </div>
          );
        })
      )}
      {unit.common && <CommonDept {...unit.common} delay={childBase + unit.items.length * 0.12 + 0.1} />}
    </div>
  );
}

function CommonDept({ name, note, delay }: { name: string; note: string; delay: number }) {
  const { still, box } = useAnim();
  return (
    <div data-testid="org-common-department" className="mt-8">
      <motion.div
        {...box(delay)}
        whileHover={still ? undefined : { y: -3, scale: 1.02 }}
        className="rounded-lg border-2 border-dashed border-accent/60 bg-accent/5 px-3 py-2.5 text-center shadow-sm hover:shadow-lg hover:shadow-accent/20 transition-shadow"
      >
        <Library className="w-4 h-4 text-accent mx-auto mb-1" />
        <p className="text-[13px] font-semibold text-foreground leading-snug">{name}</p>
        <p className="text-[11px] text-muted-foreground mt-0.5">{note}</p>
      </motion.div>
    </div>
  );
}

function Root({ pulse }: { pulse: boolean }) {
  const { still } = useAnim();
  return (
    <div className="flex justify-center">
      <motion.div
        initial={still ? false : { opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative"
      >
        {pulse && !still && (
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary to-accent"
            animate={{ scale: [1, 1.08], opacity: [0.45, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <div className="relative inline-flex items-center gap-3 px-6 md:px-8 py-4 md:py-5 bg-gradient-to-r from-primary to-accent rounded-2xl shadow-xl shadow-primary/20">
          <Building2 className="w-7 h-7 md:w-8 md:h-8 text-primary-foreground" />
          <h2 className="font-heading text-xl md:text-3xl font-bold text-primary-foreground">S-VYASA Deemed to be University</h2>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * The university organogram as a tree, like the official PDF: root, a bus line, seven columns.
 * Below `lg` the bus is dropped and the columns stack, each still drawn as its own small tree.
 */
export default function OrgTree({ compact = false }: { compact?: boolean }) {
  const { line } = useAnim();
  return (
    <div className="overflow-x-auto pb-4 -mx-2 px-2">
      <div data-testid="org-tree" className={compact ? "lg:min-w-[1100px]" : "lg:min-w-[1240px]"}>
        <Root pulse={!compact} />
        {/* root stem + bus: desktop tree only */}
        <div className="hidden lg:block">
          <Stem theme="orange" delay={0.2} className="h-8" />
          <div className="relative grid grid-cols-7 gap-4">
            <motion.span
              aria-hidden
              className="absolute top-0 h-[2px] bg-primary/60 origin-center"
              style={{ left: "calc((100% - 6rem) / 14)", right: "calc((100% - 6rem) / 14)" }}
              {...line(0.3, "x")}
            />
          </div>
        </div>
        <div className="mt-8 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-x-4 gap-y-10 items-start">
          {orgUnits.map((unit, i) => (
            <UnitColumn key={unit.name} unit={unit} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
