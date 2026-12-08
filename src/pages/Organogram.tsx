import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import type { LucideIcon } from "lucide-react";
import { Building2, GraduationCap, FlaskConical, BookOpen, Heart, Monitor, Briefcase, Brain, HeartPulse, Library } from "lucide-react";

// The official organogram (svyasa.edu.in › Mandatory Disclosure › UGC › administration.pdf, page 2).
// An item with `href` links to its page on this site; one without is shown as plain text.
type OrgItem = { name: string; href?: string; children?: string[] };
type OrgUnit = { name: string; href?: string; icon: LucideIcon; label?: string; items: OrgItem[] };

const school = (division: string, slug: string) => `/divisions/${division}/schools/${slug}`;

const divisions: OrgUnit[] = [
  {
    name: "Division of Yoga Spirituality",
    href: "/divisions/yoga-spirituality",
    icon: Heart,
    label: "Schools & Centres",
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
    label: "Schools",
    items: [
      { name: "School of Yoga and Naturopathic Medicine (SSYNM)", href: school("yoga-life-sciences", "school-of-yoga-and-naturopathic-medicine") },
      { name: "School of Physiotherapy (SoPT)", href: school("yoga-life-sciences", "school-of-physiotherapy") },
      {
        name: "School of Allied Health Sciences (AHS)",
        href: school("yoga-life-sciences", "school-of-allied-and-healthcare"),
        children: ["Dept. of Psychology"],
      },
    ],
  },
  {
    name: "Division of Yoga & Physical Sciences",
    href: "/divisions/yoga-physical-sciences",
    icon: Monitor,
    label: "Schools",
    items: [
      { name: "School of Computer Sciences & Applications (CSA)", href: school("yoga-physical-sciences", "school-of-computer-sciences") },
      { name: "School of Design (UID)" },
      {
        name: "School of Engineering & Technology (ET)",
        href: school("yoga-physical-sciences", "school-of-engineering"),
        children: ["Dept. of CSE (Core)", "Dept. of AI & ML", "Dept. of Robotics & IoT, Blockchain", "Dept. of ECE"],
      },
    ],
  },
  {
    name: "Division of Yoga & Management Studies",
    href: "/divisions/yoga-management-studies",
    icon: Briefcase,
    label: "Schools",
    items: [
      { name: "School of Management and Commerce (SoMC)", href: school("yoga-management-studies", "school-of-commerce-and-management") },
    ],
  },
  {
    name: "Division of Yoga & Humanities",
    href: "/divisions/yoga-humanities",
    icon: BookOpen,
    label: "Schools",
    items: [{ name: "School of Performing Arts", href: school("yoga-humanities", "school-of-performing-arts") }],
  },
];

const centres: OrgUnit[] = [
  {
    name: "Centres & Specialized Units",
    icon: Brain,
    items: [
      {
        name: "ANVESANA – Advanced Research Laboratories",
        href: "/research/carim",
        children: ["Centre for Advanced Research in Integrative Medicine"],
      },
      { name: "CODE – Center for Online and Distance Education", href: "/divisions/code" },
      { name: "Centre for Doctoral Studies", href: "/programs/phd-programmes" },
      { name: "Centre for Short Term Courses" },
    ],
  },
  {
    name: "Vasishtha School of Health Integration (VASHI)",
    icon: HeartPulse,
    items: [{ name: "Arogyadhama Health Home" }],
  },
];

const THEMES = {
  orange: {
    header: "from-primary to-primary/80",
    border: "border-border",
    shadow: "hover:shadow-primary/10",
    dot: "bg-accent",
    line: "border-accent/40 hover:border-accent",
    icon: "text-accent",
    hover: "hover:text-primary",
  },
  blue: {
    header: "from-blue-700 to-blue-500",
    border: "border-blue-200",
    shadow: "hover:shadow-blue-500/10",
    dot: "bg-blue-400",
    line: "border-blue-300 hover:border-blue-500",
    icon: "text-blue-500",
    hover: "hover:text-blue-600",
  },
} as const;

function UnitCard({ unit, theme }: { unit: OrgUnit; theme: keyof typeof THEMES }) {
  const t = THEMES[theme];
  const Icon = unit.icon;
  const header = (
    <div className={`bg-gradient-to-r ${t.header} p-5 ${unit.href ? "hover:brightness-110 transition-all" : ""}`}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-heading text-sm md:text-base font-semibold text-white leading-tight">{unit.name}</h3>
      </div>
    </div>
  );
  return (
    <div
      data-testid="org-unit"
      className={`relative h-full rounded-2xl overflow-hidden border ${t.border} bg-card hover:shadow-xl ${t.shadow} transition-all duration-500 hover:-translate-y-1`}
    >
      {unit.href ? <Link to={unit.href} className="block">{header}</Link> : header}
      <div className="p-4 space-y-2">
        {unit.label && (
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-2 h-2 rounded-full ${t.dot}`} />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{unit.label}</span>
          </div>
        )}
        {unit.items.map((item) => (
          <motion.div key={item.name} whileHover={{ x: 4 }} className={`pl-3 border-l-2 ${t.line} transition-colors`}>
            <div className="flex items-start gap-2">
              <GraduationCap className={`w-4 h-4 ${t.icon} mt-0.5 flex-shrink-0`} />
              {item.href ? (
                <Link to={item.href} className={`text-sm text-foreground/80 leading-snug ${t.hover} transition-colors`}>
                  {item.name}
                </Link>
              ) : (
                <span className="text-sm text-foreground/80 leading-snug">{item.name}</span>
              )}
            </div>
            {item.children && (
              <ul className="mt-1.5 ml-6 space-y-1">
                {item.children.map((child) => (
                  <li key={child} className="flex items-start gap-1.5 text-xs text-muted-foreground leading-snug">
                    <span className={`w-1 h-1 rounded-full ${t.dot} mt-1.5 flex-shrink-0`} />
                    {child}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Organogram = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        {/* Background Image */}
        <motion.img
          src="https://spkbypslhjqvnvnujpwd.supabase.co/storage/v1/object/public/site-images/city-campus/campus/1771447208564-dglvlnveuq.jpg"
          alt="S-VYASA Campus"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 14, ease: "linear" }}
        />
        {/* Dark overlay — solid centre to ensure text legibility */}
        <div className="absolute inset-0 bg-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/40" />
        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="text-center px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.span
              className="inline-block px-4 py-1.5 bg-gold/20 backdrop-blur-sm text-gold-light text-sm font-medium rounded-full border border-gold/30 mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              University Structure
            </motion.span>
            <motion.h1
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
              style={{ textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Organogram
            </motion.h1>
            <motion.p
              className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto"
              style={{ textShadow: "0 1px 10px rgba(0,0,0,0.7)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              The academic and administrative structure of S-VYASA Deemed to be University
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Root Node */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          {/* University Root */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 px-8 py-5 bg-gradient-to-r from-primary to-accent rounded-2xl shadow-xl shadow-primary/20">
              <Building2 className="w-8 h-8 text-primary-foreground" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground">
                S-VYASA Deemed to be University
              </h2>
            </div>
            {/* Connector Line */}
            <div className="w-0.5 h-12 bg-gradient-to-b from-primary to-muted-foreground/30 mx-auto mt-0" />
          </motion.div>

          {/* Horizontal connector */}
          <div className="hidden lg:block w-full max-w-6xl mx-auto h-0.5 bg-gradient-to-r from-transparent via-muted-foreground/30 to-transparent mb-0 -mt-4" />

          {/* Division Cards — Row 1: 5 divisions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto mb-6"
          >
            {divisions.map((division) => (
              <motion.div key={division.name} variants={itemVariants} className="group">
                <div className="hidden lg:block w-0.5 h-6 bg-muted-foreground/30 mx-auto" />
                <UnitCard unit={division} theme="orange" />
              </motion.div>
            ))}
          </motion.div>

          {/* Common department — serves every school */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto mb-6"
          >
            <div
              data-testid="org-common-department"
              className="flex items-center gap-3 rounded-2xl border border-accent/40 bg-accent/5 px-5 py-3"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                <Library className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-heading text-sm md:text-base font-semibold text-foreground leading-tight">
                  Department – Science &amp; Humanities (S&amp;H)
                </p>
                <p className="text-xs text-muted-foreground">Common department serving all Schools</p>
              </div>
            </div>
          </motion.div>

          {/* Row 2: Centres & Specialized Units + VASHI (blue) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
          >
            {centres.map((unit) => (
              <motion.div key={unit.name} variants={itemVariants} className="group">
                <div className="hidden lg:block w-0.5 h-6 bg-muted-foreground/30 mx-auto" />
                <UnitCard unit={unit} theme="blue" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Organogram;
