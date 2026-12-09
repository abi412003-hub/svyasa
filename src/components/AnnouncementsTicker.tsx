import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Bell, ArrowRight } from "lucide-react";
import { APPLY_URL, getCategoryApplyPath } from "@/lib/applyLink";

// BCA and B.Tech are taught at Global City Campus. Built here without importing the
// course catalogue, which would add it to the homepage's first download.
const applyPath = (slug: string) => getCategoryApplyPath({ slug, campusType: "gcc" });

// `admission` names the poster the application form flashes when opened from this item.
type Announcement = { title: string; to: string; isNew: boolean; admission?: "bca" | "btech" };

// Every announcement opens a real page on this site.
const announcements: Announcement[] = [
  {
    title: "BCA — AI, ML & Data Science · Cyber Security & Digital Forensics. Apply now",
    to: applyPath("bca"),
    isNew: true,
    admission: "bca",
  },
  {
    title: "B.Tech — CSE · AI & ML · Robotics · ECE · EEE. Register now",
    to: applyPath("btech"),
    isNew: true,
    admission: "btech",
  },
  { title: "Hon'ble Prime Minister Shri Narendra Modi inaugurates the Golden Jubilee of Prashanti Kutiram", to: "/news-events", isNew: true },
  { title: "Find your programme in two minutes with the new Programme Finder", to: "/programme-finder", isNew: true },
  { title: "Admissions open at Global City Campus and Prashanti Kutiram — apply online", to: APPLY_URL, isNew: false },
  { title: "Golden Jubilee celebrations, 17–23 November: photo highlights", to: "/news-events#events", isNew: false },
  { title: "Watch the Prime Minister's address at the Golden Jubilee", to: "/news-events#watch-video", isNew: false },
  { title: "Fee Structure 2025-26 and mandatory disclosures", to: "/mandatory-disclosure", isNew: false },
];

const AnnouncementsTicker = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-8 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4 mb-6">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="flex items-center gap-3"
          >
            <Bell className="w-5 h-5 text-gold" aria-hidden />
            <h2 className="font-heading text-lg font-semibold text-secondary-foreground">
              Announcements
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Gradient Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-secondary to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-secondary to-transparent z-10" />

        <motion.div
          animate={{ x: [0, "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 whitespace-nowrap"
        >
          {[...announcements, ...announcements].map((item, index) => (
            <Link
              key={index}
              to={item.to}
              state={item.admission ? { admissionPoster: item.admission } : undefined}
              tabIndex={index >= announcements.length ? -1 : undefined}
              aria-hidden={index >= announcements.length || undefined}
              className={`inline-flex items-center gap-3 px-6 py-3 rounded-full border transition-all group ${
                item.admission
                  ? "bg-gold/10 border-gold/40 hover:bg-gold/20 hover:border-gold/70"
                  : "bg-secondary-foreground/5 border-secondary-foreground/10 hover:bg-secondary-foreground/10 hover:border-gold/30"
              }`}
            >
              {item.admission ? (
                <span className="px-2.5 py-0.5 bg-gold text-secondary text-[11px] font-bold tracking-wider rounded-full">
                  ADMISSIONS 2027–28
                </span>
              ) : item.isNew && (
                <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  NEW
                </span>
              )}
              <span className="text-secondary-foreground text-sm">{item.title}</span>
              <ArrowRight size={14} className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AnnouncementsTicker;
