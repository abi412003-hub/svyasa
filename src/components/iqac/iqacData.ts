export interface IQACDocument {
  id: string;
  title: string;
  pdfUrl: string;
  isFeatured?: boolean;
  isLatest?: boolean;
}

// The documents on the university's earlier IQAC page (https://www.svyasa.edu.in/iqac.php), in the same order.
// The files are in public/documents/iqac.
export const naacDocuments: IQACDocument[] = [
  { id: "naac-certificate", title: "NAAC Certificate", pdfUrl: "/documents/iqac/naac-certificate.pdf", isFeatured: true },
  { id: "extended-profile", title: "Extended Profile", pdfUrl: "/documents/iqac/extended-profile.pdf" },
  { id: "syllabus-revised", title: "Syllabus Revised", pdfUrl: "/documents/iqac/syllabus-revised.pdf" },
  { id: "feedbacks", title: "Feedbacks", pdfUrl: "/documents/iqac/feedbacks.pdf" },
  { id: "criteria-1", title: "Criteria I", pdfUrl: "/documents/iqac/criteria-1.pdf" },
  { id: "criteria-2-3-4", title: "Criteria II, III, IV", pdfUrl: "/documents/iqac/criteria-2-3-4.pdf" },
  { id: "criteria-5-6", title: "Criteria V, VI", pdfUrl: "/documents/iqac/criteria-5-6.pdf" },
  { id: "criteria-7", title: "Criteria VII", pdfUrl: "/documents/iqac/criteria-7.pdf" },
  { id: "criteria-3-google-forms", title: "Criteria III - Google Forms", pdfUrl: "/documents/iqac/criteria-3-google-forms.pdf" },
];

export const calendarDocuments: IQACDocument[] = [
  { id: "calendar-2025-26-pg-bsc-bot", title: "Academic Calendar 2025-26 (All PG Programs & BSC, BOT)", pdfUrl: "/documents/iqac/calendar-2025-26-pg-bsc-bot.pdf", isLatest: true },
  { id: "calendar-2025-26-btech-bca-bba-bcom", title: "Academic Calendar 2025-26 (B. Tech, BCA, BBA, BCom)", pdfUrl: "/documents/iqac/calendar-2025-26-btech-bca-bba-bcom.pdf", isLatest: true },
  { id: "calendar-2024-25-mba", title: "Academic Calendar 2024-25 MBA", pdfUrl: "/documents/iqac/calendar-2024-25-mba.pdf" },
  { id: "calendar-2024-25-ug", title: "Academic Calendar 2024-25", pdfUrl: "/documents/iqac/calendar-2024-25-ug.pdf" },
  { id: "calendar-2024-25", title: "Academic Calendar 2024 - 2025", pdfUrl: "/documents/iqac/calendar-2024-25.pdf" },
  { id: "calendar-2023-24", title: "Academic Calendar 2023 - 2024", pdfUrl: "/documents/iqac/calendar-2023-24.pdf" },
  { id: "calendar-2022-23", title: "Academic Calendar 2022 - 2023", pdfUrl: "/documents/iqac/calendar-2022-23.pdf" },
];

export const whyFeatures = [
  {
    id: "infrastructure",
    title: "State of the Art Infrastructure",
    icon: "img/icons/home-why-icon-1.png",
  },
  {
    id: "collaborations",
    title: "Indian and Global Collaborations",
    icon: "img/icons/home-why-icon-2.png",
  },
  {
    id: "curriculum",
    title: "Innovative and Immersive Curriculum",
    icon: "img/icons/home-why-icon-3.png",
  },
  {
    id: "impact",
    title: "Positive Societal Impact",
    icon: "img/icons/home-why-icon-4.png",
  },
  {
    id: "research",
    title: "Excellence in Research",
    icon: "img/icons/home-why-icon-5.png",
  },
  {
    id: "programs",
    title: "Programs for Every Passion",
    icon: "img/icons/home-why-icon-6.png",
  },
];

export const qualityMetrics = [
  { id: "naac", label: "NAAC Accredited", icon: "shield" },
  { id: "improvement", label: "Continuous Quality Improvement", icon: "star" },
  { id: "governance", label: "Transparent Governance & Accountability", icon: "chart" },
];
