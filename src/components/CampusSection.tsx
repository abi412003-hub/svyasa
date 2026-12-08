import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ChevronUp, Leaf, Building2 } from "lucide-react";

import jubileeEnsemble from "@/assets/events/golden-jubilee-cultural-evening/01-fifty-years-of-dharma-ensemble.jpg";
import jubileeBharatanatyam from "@/assets/events/golden-jubilee-cultural-evening/03-bharatanatyam-solo.jpg";
import jubileeLotusDance from "@/assets/events/golden-jubilee-cultural-evening/04-lotus-dance.jpg";
import jubileeKrishnaRadha from "@/assets/events/golden-jubilee-cultural-evening/05-krishna-radha-dance.jpg";
import jubileeGroup from "@/assets/events/golden-jubilee-cultural-evening/11-golden-jubilee-group-photo.jpg";
import shivaTandava from "@/assets/events/sunil-kumar-sharma-visit/16-shiva-tandava.jpg";
import labVisit from "@/assets/events/sunil-kumar-sharma-visit/12-research-lab-visit.jpg";
import physiologyLab from "@/assets/events/sunil-kumar-sharma-visit/14-physiology-lab.jpg";
import campusWelcome from "@/assets/events/mohan-yadav-visit/01-campus-welcome.jpg";
import lampLighting from "@/assets/events/mohan-yadav-visit/02-lamp-lighting.jpg";
import { useSplitText } from "@/i18n/useSplitText";

const B = "https://spkbypslhjqvnvnujpwd.supabase.co/storage/v1/object/public/site-images";

const prashantiImages = [
  { src: jubileeEnsemble, label: "Golden Jubilee Celebrations" },
  { src: `${B}/prashanti/cultural/1771447411756-dpw9nmpgzw8.jpeg`, label: "Cultural Events" },
  { src: shivaTandava, label: "Student Performances" },
  { src: `${B}/prashanti/research-lab/1771452097564-dfbavyjyz0b.jpeg`, label: "Research Labs" },
  { src: `${B}/prashanti/sports/1771447351461-9fyd0ukwwzb.jpeg`, label: "Sports" },
  { src: jubileeGroup, label: "Campus Community" },
];

const prashantiExtra = [
  { src: jubileeBharatanatyam, label: "Classical Dance" },
  { src: jubileeLotusDance, label: "Cultural Events" },
  { src: jubileeKrishnaRadha, label: "Cultural Events" },
  { src: `${B}/prashanti/cultural/1771447412651-ob42mcgqoh.jpeg`, label: "Cultural Events" },
  { src: `${B}/prashanti/cultural/1771447413860-mfcklh3heef.jpeg`, label: "Cultural Events" },
  { src: `${B}/prashanti/cultural/1771447414693-0tfil5ur9d8i.jpeg`, label: "Cultural Events" },
  { src: labVisit, label: "Research Labs" },
  { src: physiologyLab, label: "Physiology Lab" },
  { src: `${B}/prashanti/research-lab/1771452098240-jcoytp1o0t.jpeg`, label: "Research Labs" },
  { src: `${B}/prashanti/research-lab/1771452098771-z81aqh7xwbn.jpeg`, label: "Research Labs" },
  { src: `${B}/prashanti/sports/1771447352240-q7m69zjkhtn.jpeg`, label: "Sports" },
  { src: `${B}/prashanti/sports/1771447364302-va4e77vb9i9.jpg`, label: "Sports" },
  { src: `${B}/prashanti/sports/1771447365455-51wlkewffe6.jpeg`, label: "Sports" },
  { src: campusWelcome, label: "Distinguished Visitors" },
  { src: lampLighting, label: "Golden Jubilee Celebrations" },
];

const gccImages = [
  { src: `${B}/city-campus/classrooms/1771447064167-ymjqv679y3b.jpeg`, label: "Classrooms" },
  { src: `${B}/city-campus/campus/1771447306710-gxwxuemokp.jpg`, label: "City Campus" },
  { src: `${B}/city-campus/campus/1771447262662-ucmnqd1dmzo.jpg`, label: "City Campus" },
  { src: `${B}/city-campus/campus/1771446940756-97b4ydl62w6.jpeg`, label: "City Campus" },
  { src: `${B}/city-campus/campus/1771446939536-2k07nk6hljh.jpeg`, label: "City Campus" },
  { src: `${B}/city-campus/campus/1771447169725-pduqhy9txm.jpeg`, label: "City Campus" },
];

const gccExtra = [
  { src: `${B}/city-campus/library/1771447108701-dfjj7yqf3rt.jpeg`, label: "Library" },
  { src: `${B}/city-campus/library/1771447109751-fvyfr4mmlu.jpeg`, label: "Library" },
  { src: `${B}/city-campus/library/1771447110259-5dauyg61hbq.jpeg`, label: "Library" },
  { src: `${B}/city-campus/library/1771447111050-qj2z3wku3xh.jpeg`, label: "Library" },
  { src: `${B}/city-campus/library/1771447111575-f58mmigak8n.jpeg`, label: "Library" },
  { src: `${B}/city-campus/library/1771447112157-19v3ypvb1ua.jpeg`, label: "Library" },
  { src: `${B}/city-campus/classrooms/1771447062568-1972jsykujp.jpeg`, label: "Classrooms" },
  { src: `${B}/city-campus/classrooms/1771447063619-yvoqf8511h.jpeg`, label: "Classrooms" },
  { src: `${B}/city-campus/classrooms/1771447064763-v2gov5u8ekm.jpeg`, label: "Classrooms" },
  { src: `${B}/city-campus/classrooms/1771447065284-6hrm1o8v9pl.jpeg`, label: "Classrooms" },
];

type Tab = "prashanti" | "gcc";

type ImageItem = { src: string; label: string };

const ImageGrid = ({ images, extra }: { images: ImageItem[]; extra: ImageItem[] }) => {
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
  const [showMore, setShowMore] = useState(false);

  const getAnimation = (index: number) => {
    const animations = [
      { opacity: 0, y: 50, rotate: -5 },
      { opacity: 0, scale: 0.8 },
      { opacity: 0, x: 50 },
      { opacity: 0, y: -50, rotate: 5 },
      { opacity: 0, x: -50 },
      { opacity: 0, scale: 0.9, rotate: 3 },
    ];
    return animations[index % animations.length];
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <motion.div
            key={index}
            initial={getAnimation(index)}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
              index === 0 ? "md:row-span-2" : ""
            } ${index === images.length - 1 ? "md:col-span-2" : ""}`}
            onClick={() => setSelectedImage(image)}
          >
            <motion.img
              src={image.src}
              alt={image.label}
              className={`w-full object-cover ${
                index === 0 ? "h-full min-h-[200px] md:min-h-[400px]" : "h-36 md:h-56"
              } ${index === images.length - 1 ? "md:h-56" : ""}`}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
            />
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent flex items-end p-4"
            >
              <span className="text-primary-foreground font-medium">{image.label}</span>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Expanded Images */}
      <AnimatePresence>
        {showMore && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {extra.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.85, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: 30 }}
                  transition={{ delay: index * 0.06, duration: 0.4 }}
                  className="relative overflow-hidden rounded-2xl cursor-pointer group"
                  onClick={() => setSelectedImage(image)}
                >
                  <motion.img
                    src={image.src}
                    alt={image.label}
                    className="w-full h-36 md:h-56 object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent flex items-end p-4"
                  >
                    <span className="text-primary-foreground font-medium">{image.label}</span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View More / Less */}
      <div className="flex justify-center mt-8">
        <motion.button
          onClick={() => setShowMore((v) => !v)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="group flex items-center gap-2 px-8 py-3 rounded-full border border-primary text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={showMore ? "less" : "more"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              {showMore ? (
                <>Show Less <ChevronUp size={16} /></>
              ) : (
                <>View More Photos <ChevronDown size={16} /></>
              )}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 backdrop-blur-sm p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img loading="lazy" decoding="async"
                src={selectedImage.src}
                alt={selectedImage.label}
                className="w-full rounded-xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-card rounded-full flex items-center justify-center text-foreground hover:bg-muted transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/80 to-transparent rounded-b-xl">
                <p className="text-primary-foreground text-xl font-heading">{selectedImage.label}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const tabs: { id: Tab; label: string; subtitle: string; icon: React.ReactNode; accent: string }[] = [
  {
    id: "prashanti",
    label: "Prashanti Kutiram",
    subtitle: "Yoga, Wellness & Research · Bengaluru",
    icon: <Leaf size={18} />,
    accent: "from-emerald-700 to-emerald-500",
  },
  {
    id: "gcc",
    label: "Global City Campus",
    subtitle: "Technology, Management & Innovation · Bengaluru",
    icon: <Building2 size={18} />,
    accent: "from-blue-800 to-blue-500",
  },
];

const CampusSection = () => {
  const splitText = useSplitText();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<Tab>("prashanti");

  return (
    <section ref={ref} className="py-20 bg-background relative overflow-hidden">
      {/* Decorative lotus */}
      <motion.svg
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] opacity-5 pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
      >
        <motion.path
          d="M100 20 C100 20 140 60 140 100 C140 140 100 180 100 180 C100 180 60 140 60 100 C60 60 100 20 100 20"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 3, ease: "easeInOut" }}
        />
        <motion.circle
          cx="100" cy="100" r="30"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 2, delay: 1 }}
        />
      </motion.svg>

      <div className="container mx-auto px-4 relative">
        {/* Section Title */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-primary font-medium mb-4"
          >
            Experience Our Campuses
          </motion.span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {splitText("Campus Life", "").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.05 }}
                className="inline-block"
                style={{ marginRight: char === " " ? "0.5rem" : "0" }}
              >
                {char}
              </motion.span>
            ))}
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Two iconic campuses, one transformative university. Explore world-class facilities designed for holistic learning.
          </motion.p>
        </div>

        {/* Campus Tab Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-3 px-7 py-4 rounded-2xl font-semibold text-sm transition-all duration-300 border-2 ${
                activeTab === tab.id
                  ? "border-transparent text-white shadow-lg scale-105"
                  : "border-border text-muted-foreground hover:border-primary hover:text-foreground bg-background"
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="campusTabBg"
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${tab.accent}`}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {tab.icon}
                <span className="flex flex-col text-left">
                  <span>{tab.label}</span>
                  <span className={`text-xs font-normal ${activeTab === tab.id ? "text-white/80" : "text-muted-foreground"}`}>
                    {tab.subtitle}
                  </span>
                </span>
              </span>
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === "prashanti" ? (
              <ImageGrid images={prashantiImages} extra={prashantiExtra} />
            ) : (
              <ImageGrid images={gccImages} extra={gccExtra} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CampusSection;
