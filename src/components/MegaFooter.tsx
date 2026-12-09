import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  Phone, 
  Mail, 
  ArrowUp,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  ExternalLink,
  Leaf
} from "lucide-react";
import { Link } from "react-router-dom";
import svyasaLogo from "@/assets/svyasa-footer-logo.png";
import { GLOBAL_CITY_CAMPUS, PRASHANTI_KUTIRAM } from "@/config/campusLocations";

type ProgramLink = { label: string; href: string };
type ProgramGroup = { group: string; title: string; items: ProgramLink[] };

const prashantiPrograms: ProgramGroup[] = [
  {
    group: "UG",
    title: "Undergraduate",
    items: [
      { label: "B.Sc. Yoga Therapy", href: "/courses/bsc-yoga-therapy" },
      { label: "B.Sc. Yoga & Vedic Wellness", href: "/courses/bsc-yoga-vedic-therapy" },
      { label: "BNYS", href: "/courses/bachelor-of-naturopathy-yogic-sciences" },
      { label: "BPT", href: "/courses/bachelor-of-physiotherapy" },
    ],
  },
  {
    group: "PG",
    title: "Postgraduate",
    items: [
      { label: "M.Sc. Yoga Therapy", href: "/courses/msc-yoga-therapy" },
      { label: "M.Sc. Yoga & Vedic Wellness", href: "/courses/msc-yoga-vedic-therapy" },
      { label: "MD Yoga", href: "/courses/doctor-of-medicine-yoga" },
      { label: "M.A. Yoga Darshanam", href: "/courses/master-of-arts-yoga-darshanam" },
      { label: "MPT", href: "/courses/master-of-physiotherapy" },
      { label: "PG Dip. Yoga Therapy", href: "/courses/pg-diploma-yoga-therapy" },
    ],
  },
  {
    group: "Ph.D",
    title: "Doctoral",
    items: [{ label: "Ph.D Yoga", href: "/courses/phd-yoga" }],
  },
  {
    group: "Short-Term",
    title: "Short-Term Courses",
    items: [
      { label: "YIC", href: "/courses/yoga-instructor-course" },
      { label: "SMET", href: "/courses/self-management-excessive-tension" },
      { label: "Ayurveda Lifestyle", href: "/courses/ayurveda-lifestyle-management" },
      { label: "PDC", href: "/personality-development-camp" },
    ],
  },
  {
    group: "Distance",
    title: "Distance Learning",
    items: [
      { label: "B.Sc. Yoga", href: "/courses/bsc-yoga-distance" },
      { label: "M.Sc. Yoga", href: "/courses/msc-yoga-distance" },
      { label: "YIC", href: "/courses/yic-distance" },
      { label: "DYT", href: "/courses/dyt-distance" },
    ],
  },
];

const gccPrograms: ProgramGroup[] = [
  {
    group: "UG",
    title: "Undergraduate",
    items: [
      { label: "B.Tech", href: "/programs/btech" },
      { label: "BCA", href: "/programs/bca" },
      { label: "BBA", href: "/programs/bba" },
      { label: "B.Com", href: "/programs/bcom" },
      { label: "B.Sc. CS", href: "/courses/bsc-computer-science" },
      { label: "B.Sc. Psychology", href: "/courses/bsc-clinical-psychology" },
      { label: "BOT", href: "/courses/bachelor-of-occupational-therapy" },
    ],
  },
  {
    group: "PG",
    title: "Postgraduate",
    items: [
      { label: "MBA", href: "/programs/mba" },
      { label: "MCA", href: "/programs/mca" },
      { label: "M.Sc. CS", href: "/programs/msc" },
      { label: "M.Sc. Psychology", href: "/courses/msc-clinical-psychology" },
    ],
  },
  {
    group: "Ph.D",
    title: "Doctoral",
    items: [
      { label: "CS & Applications", href: "/courses/phd-computer-science" },
      { label: "CSE", href: "/courses/phd-computer-science-engineering" },
      { label: "Commerce & Mgmt", href: "/courses/phd-commerce-management" },
      { label: "Applied Sciences", href: "/courses/phd-applied-sciences" },
      { label: "Allied Sciences", href: "/courses/phd-allied-sciences" },
      { label: "English", href: "/courses/phd-english" },
    ],
  },
];

const AROGYADHAMA_URL = "https://www.svyasaarogyadhama.com";

/** Campus programme list, grouped UG / PG / Ph.D / Short-Term with short tags. */
const ProgramGroups = ({ groups, isInView, baseDelay }: { groups: ProgramGroup[]; isInView: boolean; baseDelay: number }) => (
  <div className="space-y-4">
    {groups.map((g, gi) => (
      <motion.div
        key={g.group}
        initial={{ opacity: 0, x: -10 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: baseDelay + gi * 0.06 }}
      >
        <span
          title={g.title}
          className="inline-block mb-1.5 px-2 py-0.5 rounded-md bg-gold/15 text-gold text-xs font-bold tracking-wider uppercase"
        >
          {g.group}
        </span>
        <ul className="flex flex-wrap gap-x-1 gap-y-1 text-base text-secondary-foreground/75">
          {g.items.map((item, i) => (
            <li key={item.href + item.label} className="flex items-center">
              <Link to={item.href} className="hover:text-gold transition-colors">
                {item.label}
              </Link>
              {i < g.items.length - 1 && <span className="ml-1 text-secondary-foreground/30">·</span>}
            </li>
          ))}
        </ul>
      </motion.div>
    ))}
  </div>
);

const socialLinks = [
  { icon: Facebook, label: "Facebook", color: "hover:bg-blue-600", href: "https://www.facebook.com/svyasayoga" },
  { icon: Instagram, label: "Instagram", color: "hover:bg-pink-600", href: "https://www.instagram.com/svyasa.university" },
  { icon: Twitter, label: "X (Twitter)", color: "hover:bg-sky-500", href: "https://x.com/Svyasa_soas" },
  { icon: Youtube, label: "YouTube", color: "hover:bg-red-600", href: "https://www.youtube.com/@svyasablr" },
  { icon: Linkedin, label: "LinkedIn", color: "hover:bg-blue-700", href: "https://www.linkedin.com/company/s-vyasa-school-of-advanced-studies/" },
];

const MegaFooter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={ref} className="bg-secondary text-secondary-foreground pt-10 md:pt-16 pb-24 md:pb-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4"
      >
        {/* Arogyadhama call-out */}
        <motion.a
          href={AROGYADHAMA_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -3 }}
          className="group relative mb-12 flex flex-col md:flex-row items-start md:items-center gap-5 overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-r from-gold/20 via-primary/15 to-secondary-foreground/5 p-6 md:p-7 shadow-lg"
          aria-label="Visit the Arogyadhama website (opens in a new tab)"
        >
          {/* shine sweep */}
          <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-white/10 transition-transform duration-1000 group-hover:translate-x-[420%]" />
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold text-secondary shadow-md">
            <Leaf className="h-7 w-7" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Holistic Health Centre · Prashanti Kutiram</p>
            <h2 className="font-heading text-xl md:text-2xl font-semibold mt-1">Arogyadhama — Healing through Yoga &amp; Integrative Medicine</h2>
            <p className="text-base text-secondary-foreground/70 mt-1">
              Residential yoga therapy programmes for wellness and chronic conditions, backed by decades of S-VYASA research.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-base font-semibold text-secondary shadow-md transition-colors group-hover:bg-primary group-hover:text-white">
            Visit our Arogyadhama website
            <ExternalLink className="h-4 w-4" />
          </span>
        </motion.a>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: About & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            <div className="mb-6">
              <img loading="lazy" decoding="async" 
                src={svyasaLogo} 
                alt="S-VYASA University" 
                className="h-20 w-auto object-contain"
              />
            </div>

            {/* Prashanti Kutiram Campus */}
            <div className="mb-6">
              <h3 className="text-gold font-semibold text-base mb-3">Prashanti Kutiram Campus</h3>
              <div className="space-y-2 text-base text-secondary-foreground/80">
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <a href="tel:+918762996815" className="hover:text-gold transition-colors">+91-87629 96815</a>
                    <span className="mx-1">|</span>
                    <a href="tel:+917022024777" className="hover:text-gold transition-colors">+91-7022024777</a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0" />
                  <a href="mailto:admissions@svyasa.org" className="hover:text-gold transition-colors">admissions@svyasa.org</a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Vivekananda Road, Jigani, Anekal, Bengaluru – 560105</span>
                </div>
                <a 
                  href={PRASHANTI_KUTIRAM.directionsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold text-sm hover:underline"
                >
                  <ExternalLink className="w-3 h-3" /> Location Map
                </a>
              </div>
            </div>
            {/* Global City Campus */}
            <div>
              <h3 className="text-gold font-semibold text-base mb-3">Global City Campus</h3>
              <div className="space-y-2 text-base text-secondary-foreground/80">
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <a href="tel:+919070907066" className="hover:text-gold transition-colors">+91-9070907066</a>
                    <span className="mx-1">|</span>
                    <a href="tel:+919070907099" className="hover:text-gold transition-colors">+91-9070907099</a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 shrink-0" />
                  <a href="tel:08022639998" className="hover:text-gold transition-colors">080-22639998</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0" />
                  <a href="mailto:info@svyasa.edu.in" className="hover:text-gold transition-colors">info@svyasa.edu.in</a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Sattva Global City, Mysore Road, RR Nagar, Bengaluru - 560059</span>
                </div>
                <a 
                  href={GLOBAL_CITY_CAMPUS.directionsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold text-sm hover:underline"
                >
                  <ExternalLink className="w-3 h-3" /> Location Map
                </a>
              </div>
            </div>

          </motion.div>

          {/* Column 2: Prashanti Programs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-heading text-xl font-semibold mb-1">Prashanti Campus</h2>
            <p className="text-sm text-gold mb-4">Programmes Offered</p>
            <ProgramGroups groups={prashantiPrograms} isInView={isInView} baseDelay={0.3} />
          </motion.div>

          {/* Column 3: Global City Programs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <h2 className="font-heading text-xl font-semibold mb-1">Global City Campus</h2>
            <p className="text-sm text-gold mb-4">Programmes Offered</p>
            <ProgramGroups groups={gccPrograms} isInView={isInView} baseDelay={0.4} />
          </motion.div>

          {/* Column 4: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <h2 className="font-heading text-xl font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2">
              {[
                { label: "About Us", href: "/about" },
                { label: "Admissions", href: "/admissions" },
                { label: "Research", href: "/research" },
                { label: "Alumni", href: "/alumni" },
                { label: "Careers", href: "/careers" },
                { label: "Library", href: "/library" },
                { label: "IQAC", href: "/iqac" },
                { label: "Gallery", href: "/gallery" },
                { label: "News & Events", href: "/news-events" },
                { label: "Contact Us", href: "/contact-us" },
              ].map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.03 }}
                >
                  <Link
                    to={link.href}
                    className="text-base text-secondary-foreground/70 hover:text-gold transition-colors relative group inline-block"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8 }}
              >
                <a
                  href={AROGYADHAMA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-base font-semibold text-gold hover:underline"
                >
                  Arogyadhama <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="flex gap-3"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 + index * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className={`w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center transition-colors ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>

            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="text-base text-secondary-foreground/60 text-center"
            >
              © {new Date().getFullYear()} S-VYASA Deemed-to-be University. All rights reserved.
            </motion.p>

            {/* Legal Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
              className="flex gap-4 text-base text-secondary-foreground/60"
            >
              <Link to="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link>
              <Link to="/mandatory-disclosure" className="hover:text-gold transition-colors">Disclosure</Link>
              <Link to="/sitemap" className="hover:text-gold transition-colors">Sitemap</Link>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Back to Top Button - Desktop only (mobile has floating bar) */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 50 }}
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="hidden md:flex fixed bottom-24 right-8 w-12 h-12 bg-gold text-accent-foreground rounded-full shadow-large items-center justify-center z-40"
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <ArrowUp className="w-5 h-5" />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default MegaFooter;
