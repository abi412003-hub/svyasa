import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, type ReactNode } from "react";
import { FileText, Download, X, ExternalLink, Eye, Loader2, BookOpen, Microscope } from "lucide-react";
import { OPEN_ARCHIVE_EVENT, type ArchiveKind } from "./archiveEvents";
import { researchByYear, researchYears, researchPapers, type ResearchPaper } from "@/data/researchPapers";
import { useSplitText } from "@/i18n/useSplitText";

// Edge Function proxy — serves PDFs with proper headers, bypassing Chrome CORS blocks
const PROXY = (storagePath: string) =>
  `https://spkbypslhjqvnvnujpwd.supabase.co/functions/v1/pdf-proxy?path=${encodeURIComponent(storagePath)}`;

// Map of year+month → proxied PDF URL
const storagePdfMap: Record<string, string> = {
  // 2025
  "2025-January":   PROXY("publications/yoga-sudha/2025/yoga_sudha_jan_2025.pdf"),
  "2025-February":  PROXY("publications/yoga-sudha/2025/yoga_sudha_feb_2025.pdf"),
  "2025-March":     PROXY("publications/yoga-sudha/2025/yoga_sudha_mar_2025.pdf"),
  "2025-April":     PROXY("publications/yoga-sudha/2025/yoga_sudha_apr_2025.pdf"),
  "2025-May":       PROXY("publications/yoga-sudha/2025/yoga_sudha_may_2025.pdf"),
  "2025-June":      PROXY("publications/yoga-sudha/2025/yoga_sudha_june_2025.pdf"),
  "2025-July":      PROXY("publications/yoga-sudha/2025/yoga_sudha_july_2025.pdf"),
  "2025-August":    PROXY("publications/yoga-sudha/2025/yoga_sudha_aug_2025.pdf"),
  "2025-September": PROXY("publications/yoga-sudha/2025/yoga_sudha_sept_2025.pdf"),
  "2025-October":   PROXY("publications/yoga-sudha/2025/yoga_sudha_oct_2025.pdf"),
  "2025-November":  PROXY("publications/yoga-sudha/2025/yoga_sudha_nov_2025.pdf"),
  // 2024
  "2024-April":     PROXY("publications/yoga-sudha/2024/yoga_sudha_apr_2024.pdf"),
  "2024-May":       PROXY("publications/yoga-sudha/2024/yoga_sudha_may_2024.pdf"),
  "2024-June":      PROXY("publications/yoga-sudha/2024/yoga_sudha_june_2024.pdf"),
  "2024-July":      PROXY("publications/yoga-sudha/2024/yoga_sudha_july_2024.pdf"),
  "2024-September": PROXY("publications/yoga-sudha/2024/yoga_sudha_sept_2024.pdf"),
  "2024-October":   PROXY("publications/yoga-sudha/2024/yoga_sudha_oct_2024.pdf"),
  "2024-November":  PROXY("publications/yoga-sudha/2024/yoga_sudha_nov_2024.pdf"),
  "2024-December":  PROXY("publications/yoga-sudha/2024/yoga_sudha_dec_2024.pdf"),
};

// Editions hosted in the shared Yoga Sudha Google Drive folder
// (drive.google.com/drive/folders/1CooftxWcdooPHzscM4MRQ5H5JYUKl-tK) — year+month → Drive file id.
// They open in Google Drive's PDF viewer inside the preview modal.
const drivePdfMap: Record<string, string> = {
  "2025-December":  "1F-0gKyACHvzSduV8VPfRl8Gt7XaBP4_m",
  "2026-January":   "17umIs2wu-AnUTjl3VINbqzlF3RoX03OO",
  "2026-February":  "1CigkIIdHogxr3jqXLyfOgR5hufcMWOST",
  "2026-March":     "1frhoUABF4_XflgNmjLH2BBhnIKUKHODR",
  "2026-April":     "1b4WylCk3UKkxIT8vf3zNb0K8xwfCz5r8",
  "2026-May":       "1v7epnbKEJKx4Uwhv9pkRLBGgFZQeBLYO",
  "2026-June":      "1PV4u8VWowuOtY9bPwiyXN70jr5rS2k7_",
  "2026-July":      "1hCzt5fN-yswz4pvLzQQ90jHE1Uj8vcN-",
  "2026-August":    "1AltoQ159GCQxjdsYko_NqIAQsxbpC50z",
  "2026-September": "1oRDms7JP9g1RBNg_g7MopBEWbJbkeeDo",
  "2026-October":   "1AhTf0eR1ZNgv-QuhQasEXKWtcesMZrut",
  "2026-November":  "1ZaVV5-Mbe-mkVlou4d2qw8z7BdUIr1DJ",
};

type PdfSource = { kind: "storage"; url: string } | { kind: "drive"; id: string };

/** Where an edition's PDF lives (Supabase storage via the proxy, or Google Drive), if anywhere. */
const getPdfSource = (year: string, month: string): PdfSource | null => {
  const key = `${year}-${month}`;
  if (storagePdfMap[key]) return { kind: "storage", url: storagePdfMap[key] };
  if (drivePdfMap[key]) return { kind: "drive", id: drivePdfMap[key] };
  return null;
};

// Archive data structure
const archiveData: Record<string, string[]> = {
  "2026": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November"],
  "2025": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  "2024": ["April", "May", "June", "July", "September", "October", "November", "December"],
  "2022": ["January", "February", "March", "April"],
  "2021": ["January", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  "2020": ["January", "February", "March", "April", "May", "June", "July", "August", "September"],
  "2019": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  "2018": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  "2017": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

const years = Object.keys(archiveData).sort((a, b) => Number(b) - Number(a));

const monthColors: Record<string, string> = {
  January: "from-blue-500 to-blue-700",
  February: "from-pink-500 to-rose-600",
  March: "from-green-500 to-emerald-600",
  April: "from-yellow-500 to-amber-600",
  May: "from-purple-500 to-violet-600",
  June: "from-cyan-500 to-sky-600",
  July: "from-orange-500 to-red-600",
  August: "from-indigo-500 to-blue-600",
  September: "from-amber-500 to-orange-600",
  October: "from-rose-500 to-pink-600",
  November: "from-emerald-500 to-cyan-600",
  December: "from-violet-500 to-purple-600",
};

// ─── Blob URL hook ────────────────────────────────────────────────────────────
// Fetches the PDF via the proxy and creates a same-origin blob: URL.
// Chrome's PDF viewer never blocks blob: URLs, so both preview and download work.
function usePdfBlobUrl(proxyUrl: string | null) {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!proxyUrl) return;
    let alive = true;
    setLoading(true);
    setError(false);
    setBlobUrl(null);

    fetch(proxyUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        if (alive) setBlobUrl(URL.createObjectURL(blob));
      })
      .catch(() => { if (alive) setError(true); })
      .finally(() => { if (alive) setLoading(false); });

    return () => { alive = false; };
  }, [proxyUrl]);

  // Revoke on change / unmount to avoid memory leaks
  useEffect(() => {
    return () => { if (blobUrl) URL.revokeObjectURL(blobUrl); };
  }, [blobUrl]);

  return { blobUrl, loading, error };
}

// ─── PDF Preview Modal ────────────────────────────────────────────────────────
const PdfPreviewModal = ({
  source,
  month,
  year,
  onClose,
}: {
  source: PdfSource;
  month: string;
  year: string;
  onClose: () => void;
}) => {
  // Storage editions are fetched into a blob: URL; Drive editions use Google Drive's own viewer.
  const { blobUrl, loading: blobLoading, error } = usePdfBlobUrl(source.kind === "storage" ? source.url : null);
  const [driveLoaded, setDriveLoaded] = useState(false);
  const drive =
    source.kind === "drive"
      ? {
          preview: `https://drive.google.com/file/d/${source.id}/preview`,
          view: `https://drive.google.com/file/d/${source.id}/view`,
          download: `https://drive.usercontent.google.com/download?id=${source.id}&export=download&confirm=t`,
        }
      : null;
  const loading = drive ? !driveLoaded : blobLoading;
  const viewerUrl = drive ? drive.preview : blobUrl;
  const openUrl = drive ? drive.view : blobUrl;

  const handleDownload = () => {
    if (drive) {
      window.open(drive.download, "_blank", "noopener");
      return;
    }
    if (!blobUrl) return;
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = `yoga_sudha_${month.toLowerCase()}_${year}.pdf`;
    a.click();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        />

        {/* Panel */}
        <motion.div
          className="relative z-10 w-full max-w-4xl h-[90vh] bg-card rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ type: "spring", stiffness: 280, damping: 25 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-card shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-foreground text-base leading-tight">Yoga Sudha</h3>
                <p className="text-xs text-muted-foreground">{month} {year} Edition</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {openUrl && (
                <>
                  <a
                    href={openUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open in new tab
                  </a>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </>
              )}
              <button
                onClick={onClose}
                className="ml-1 w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 bg-muted/30 relative">
            {loading && (
              <div className="absolute inset-0 z-10 bg-card flex flex-col items-center justify-center gap-3 text-muted-foreground">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-sm">Loading PDF…</p>
              </div>
            )}
            {error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground">
                <FileText className="w-10 h-10 opacity-40" />
                <p className="text-sm">Could not load PDF. Please try downloading instead.</p>
              </div>
            )}
            {viewerUrl && (
              <iframe
                src={viewerUrl}
                className="w-full h-full border-0"
                title={`Yoga Sudha ${month} ${year}`}
                allow="autoplay"
                onLoad={() => setDriveLoaded(true)}
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ─── Edition Card ─────────────────────────────────────────────────────────────
const EditionCard = ({
  month,
  year,
  index,
  onPreview,
}: {
  month: string;
  year: string;
  index: number;
  onPreview: (month: string, year: string) => void;
}) => {
  const fallbackPath = `/img/pdf/yoga-sudha-${month.toLowerCase()}-${year}.pdf`;
  const colorClass = monthColors[month] || "from-primary to-gold";
  const hasStorage = !!getPdfSource(year, month);

  const handleClick = () => {
    if (hasStorage) onPreview(month, year);
  };

  return (
    <motion.div
      className="group block cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={handleClick}
    >
      <div className="relative bg-card rounded-xl overflow-hidden shadow-medium transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-large">
        {/* PDF badge */}
        <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm rounded-full p-1.5 shadow-sm">
          <FileText className="w-4 h-4 text-primary" />
        </div>

        {/* Magazine cover */}
        <div className={`aspect-[3/4] bg-gradient-to-br ${colorClass} p-4 flex flex-col items-center justify-between transition-transform duration-300 group-hover:scale-105 relative`}>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto mb-1 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-white text-lg">ॐ</span>
            </div>
            <h4 className="text-white text-sm font-medium">Yoga Sudha</h4>
          </div>
          <div className="text-center">
            <p className="text-white/90 font-heading text-xl">{month}</p>
            <p className="text-white/70 text-sm">{year}</p>
          </div>
          <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center">
            <span className="text-white/60 text-xl">🪷</span>
          </div>

          {/* Hover overlay */}
          {hasStorage && (
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-white">
                <Eye className="w-8 h-8" />
                <span className="text-xs font-medium">Preview</span>
              </div>
            </div>
          )}
        </div>

        {/* Gold border animation */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gold"
          initial={{ width: 0 }}
          whileHover={{ width: "100%" }}
          transition={{ duration: 0.3 }}
        />

        {/* Month label */}
        <div className="p-3 bg-card">
          <div className="flex items-center justify-between">
            <span className="text-foreground font-medium text-xs">{month} {year}</span>
            {hasStorage ? (
              <Eye className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            ) : (
              <a
                href={fallbackPath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Download className="w-3.5 h-3.5 text-muted-foreground hover:text-primary transition-colors" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Research Paper Card (same cover format as the Yoga Sudha editions) ──────
const researchColors = Object.values(monthColors);

const categoryShort: Record<ResearchPaper["category"], string> = {
  "Yoga & Life Sciences": "Life Sciences",
  "Yoga & Humanities": "Humanities",
  "Yoga & Spirituality": "Spirituality",
  "Featured Research": "Featured",
};

const ResearchCard = ({ paper, index }: { paper: ResearchPaper; index: number }) => {
  const colorClass = researchColors[researchPapers.indexOf(paper) % researchColors.length];

  return (
    <motion.a
      href={paper.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      title={paper.title}
    >
      <div className="relative bg-card rounded-xl overflow-hidden shadow-medium transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-large">
        {/* Link badge */}
        <div className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm rounded-full p-1.5 shadow-sm">
          <ExternalLink className="w-4 h-4 text-primary" />
        </div>

        {/* Paper cover */}
        <div className={`aspect-[3/4] bg-gradient-to-br ${colorClass} p-4 flex flex-col items-center justify-between transition-transform duration-300 group-hover:scale-105 relative`}>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto mb-1 rounded-full bg-white/20 flex items-center justify-center">
              <Microscope className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-white text-[11px] font-medium uppercase tracking-wider">{categoryShort[paper.category]}</h4>
          </div>
          <p className="text-white font-heading text-sm leading-snug text-center line-clamp-5">{paper.title}</p>
          <div className="text-center">
            <p className="text-white/75 text-[11px] leading-tight line-clamp-2">{paper.journal}</p>
            <p className="text-white/60 text-xs mt-1">{paper.year}</p>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2 text-white">
              <ExternalLink className="w-7 h-7" />
              <span className="text-xs font-medium">Read on PubMed</span>
            </div>
          </div>
        </div>

        {/* Gold border animation */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gold"
          initial={{ width: 0 }}
          whileHover={{ width: "100%" }}
          transition={{ duration: 0.3 }}
        />

        {/* Authors label */}
        <div className="p-3 bg-card">
          <div className="flex items-center justify-between gap-2">
            <span className="text-foreground font-medium text-xs truncate">{paper.authors}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </div>
      </div>
    </motion.a>
  );
};

// ─── Year Section ─────────────────────────────────────────────────────────────
const YearSection = ({
  id,
  year,
  count,
  unit,
  children,
}: {
  id: string;
  year: string;
  count: number;
  unit: string;
  children: ReactNode;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      id={id}
      className="mb-12 scroll-mt-28"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="flex items-center gap-4 mb-6"
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <span className="text-3xl font-heading text-secondary">{year}</span>
        <motion.div
          className="flex-1 h-px bg-gold/30"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ originX: 0 }}
        />
        <span className="text-sm text-muted-foreground">{count} {unit}{count > 1 ? "s" : ""}</span>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <AnimatePresence mode="popLayout">{children}</AnimatePresence>
      </div>
    </motion.div>
  );
};

const archiveCopy: Record<ArchiveKind, { title: string; subtitle: string }> = {
  "yoga-sudha": {
    title: "Yoga Sudha Archives",
    subtitle: "Browse decades of yogic wisdom, research insights, and university milestones.",
  },
  research: {
    title: "Research Paper Archives",
    subtitle:
      "Peer-reviewed studies from S-VYASA University and Arogyadhama on yoga, Ayurveda, and integrative medicine. Click any paper to open it on PubMed.",
  },
};

// ─── Main Section ─────────────────────────────────────────────────────────────
const YogaSudhaArchives = () => {
  const splitText = useSplitText();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [kind, setKind] = useState<ArchiveKind>(() =>
    typeof window !== "undefined" && window.location.hash === "#research-papers" ? "research" : "yoga-sudha",
  );
  const [activeYear, setActiveYear] = useState<string | null>(null);
  const [preview, setPreview] = useState<{ source: PdfSource; month: string; year: string } | null>(null);
  const yearList = kind === "research" ? researchYears : years;
  const copy = archiveCopy[kind];

  // The "Browse Archives" dropdown (and #research-papers links) switch the archive shown here.
  useEffect(() => {
    const onOpen = (e: Event) => {
      setKind((e as CustomEvent<ArchiveKind>).detail);
      setActiveYear(null);
    };
    const onHash = () => {
      if (window.location.hash !== "#research-papers") return;
      setKind("research");
      setActiveYear(null);
      window.setTimeout(() => document.getElementById("archives")?.scrollIntoView({ block: "start" }), 300);
    };
    window.addEventListener(OPEN_ARCHIVE_EVENT, onOpen);
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => {
      window.removeEventListener(OPEN_ARCHIVE_EVENT, onOpen);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const switchKind = (next: ArchiveKind) => {
    setKind(next);
    setActiveYear(null);
  };

  const scrollToYear = (year: string) => {
    setActiveYear(year);
    document.getElementById(`year-${kind}-${year}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePreview = (month: string, year: string) => {
    const source = getPdfSource(year, month);
    if (source) setPreview({ source, month, year });
  };

  return (
    <section id="archives" ref={ref} className="py-20 md:py-28 bg-background relative overflow-hidden scroll-mt-20">
      {/* Watermark */}
      <div className="absolute right-0 top-1/4 w-96 h-96 opacity-[0.03] pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full fill-primary">
          {[...Array(12)].map((_, i) => (
            <ellipse key={i} cx="100" cy="50" rx="15" ry="45" transform={`rotate(${i * 30} 100 100)`} />
          ))}
          <circle cx="100" cy="100" r="20" />
        </svg>
      </div>

      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          {/* Archive switch: Yoga Sudha editions / Research papers */}
          <div className="inline-flex p-1 mb-8 rounded-full bg-card border border-secondary/15 shadow-sm" role="tablist">
            {([
              { value: "yoga-sudha", label: "Yoga Sudha Archives", Icon: BookOpen },
              { value: "research", label: "Research Papers", Icon: Microscope },
            ] as const).map(({ value, label, Icon }) => (
              <button
                key={value}
                role="tab"
                aria-selected={kind === value}
                onClick={() => switchKind(value)}
                className={`relative flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  kind === value ? "text-primary-foreground" : "text-secondary hover:text-primary"
                }`}
              >
                {kind === value && (
                  <motion.span
                    layoutId="archive-kind-pill"
                    className="absolute inset-0 rounded-full bg-primary shadow-md"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="relative w-4 h-4" />
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>

          <motion.h2
            key={copy.title}
            className="font-heading text-4xl md:text-5xl text-foreground mb-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            {splitText(copy.title, " ").map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-3"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>
          <motion.div
            className="h-1 bg-gold mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 120 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <motion.p
            key={copy.subtitle}
            className="text-muted-foreground mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {copy.subtitle}
          </motion.p>
        </div>

        {/* Year pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {yearList.map((year, index) => (
            <motion.button
              key={`${kind}-${year}`}
              onClick={() => scrollToYear(year)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                activeYear === year
                  ? "bg-primary text-primary-foreground scale-105 shadow-md"
                  : "bg-card text-secondary border border-secondary/20 hover:bg-primary/10 hover:border-primary/30"
              }`}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.05, type: "spring", bounce: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {year}
            </motion.button>
          ))}
        </motion.div>

        {/* Archive */}
        <div className="relative">
          <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-primary to-gold/30" />
          <div className="lg:pl-12">
            {kind === "yoga-sudha"
              ? years.map((year) => (
                  <YearSection
                    key={`yoga-sudha-${year}`}
                    id={`year-yoga-sudha-${year}`}
                    year={year}
                    count={archiveData[year].length}
                    unit="edition"
                  >
                    {archiveData[year].map((month, index) => (
                      <EditionCard
                        key={`${year}-${month}`}
                        month={month}
                        year={year}
                        index={index}
                        onPreview={handlePreview}
                      />
                    ))}
                  </YearSection>
                ))
              : researchYears.map((year) => (
                  <YearSection
                    key={`research-${year}`}
                    id={`year-research-${year}`}
                    year={year}
                    count={researchByYear[year].length}
                    unit="paper"
                  >
                    {researchByYear[year].map((paper, index) => (
                      <ResearchCard key={paper.title} paper={paper} index={index} />
                    ))}
                  </YearSection>
                ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {preview && (
        <PdfPreviewModal
          key={`${preview.year}-${preview.month}`}
          source={preview.source}
          month={preview.month}
          year={preview.year}
          onClose={() => setPreview(null)}
        />
      )}
    </section>
  );
};

export default YogaSudhaArchives;
