// Content mirrors the official S-VYASA Mandatory Disclosure page
// (https://www.svyasa.edu.in/mandatory-disclosure.php). PDFs are hosted locally
// in public/documents/mandatory-disclosure/.

export interface MDDocument {
  id: string;
  title: string;
  /** Local path to the PDF in the public folder, e.g. "/documents/mandatory-disclosure/UGC_Notification.pdf" */
  pdfPath?: string;
  /** For entries that are a page or video rather than a PDF. */
  link?: { href: string; label: string; external?: boolean };
  isFeatured?: boolean;
  isLatest?: boolean;
  badge?: string;
}

export interface MDCategory {
  id: string;
  title: string;
  icon: "certificate" | "star" | "building" | "people" | "book" | "file";
  documents: MDDocument[];
}

const BASE = "/documents/mandatory-disclosure";
const COMPLIANCE = `${BASE}/compliance-2025-26`;

export const disclosureCategories: MDCategory[] = [
  {
    id: "ugc-regulations",
    title: "UGC Regulations",
    icon: "certificate",
    documents: [
      { id: "ugc-regulations-2023", title: "UGC Regulations – 2023", pdfPath: `${BASE}/UGC_Regulations_2023.pdf`, isLatest: true },
      { id: "ugc-min-qualification", title: "Minimum Qualification for Teachers as per UGC (UGC Guidelines 2018)", pdfPath: `${BASE}/UGC_Guidelines_2018_Minimum_Qualification.pdf` },
      { id: "abc-nad", title: "ABC & NAD", pdfPath: `${BASE}/ABC_and_NAD.pdf` },
      { id: "ugc-committees", title: "UGC Mandated Committees (2025)", pdfPath: `${BASE}/UGC_Mandated_Committees_2025.pdf`, isLatest: true },
      { id: "ugc-2002", title: "UGC Notification – 2002", pdfPath: `${BASE}/UGC_Notification.pdf` },
      {
        id: "grievance-cell",
        title: "Grievance Cell",
        link: { href: "https://www.svyasa.edu.in/grievance-cell.php", label: "Open", external: true },
      },
    ],
  },
  {
    id: "about-hei",
    title: "About HEI",
    icon: "star",
    documents: [
      { id: "naac-status", title: "NAAC Status", pdfPath: `${BASE}/NAAC_Status-2.pdf`, isFeatured: true, badge: "A+ Accredited" },
      { id: "12b-status", title: "12 B Status", pdfPath: `${BASE}/12_B.pdf` },
    ],
  },
  {
    id: "administration",
    title: "Administration",
    icon: "building",
    documents: [
      { id: "administration", title: "Administration", pdfPath: `${BASE}/Administration_2025.pdf` },
    ],
  },
  {
    id: "academics",
    title: "Academics",
    icon: "book",
    documents: [
      { id: "odl-approval", title: "ODL Approval", pdfPath: `${BASE}/ODL_Approval-2.pdf` },
      { id: "iqac", title: "IQAC", link: { href: "/iqac", label: "Open" } },
    ],
  },
  {
    id: "students-life",
    title: "Students Life",
    icon: "people",
    documents: [
      { id: "anti-ragging", title: "Anti-Ragging", pdfPath: `${BASE}/Anti-_Ragging-2.pdf` },
      { id: "icc", title: "ICC (Internal Complaints Committee)", pdfPath: `${BASE}/ICC-2.pdf` },
    ],
  },
  {
    id: "aicte",
    title: "AICTE",
    icon: "certificate",
    documents: [
      { id: "sc-st-cell", title: "Constitution of SC-ST Cell", pdfPath: `${BASE}/Constitution_of_SC_ST_Cell.pdf` },
      { id: "scholarships", title: "Scholarships", pdfPath: `${BASE}/Scholarships-2.pdf` },
      {
        id: "campus-video",
        title: "S-VYASA Campus Video",
        link: { href: "https://youtu.be/bPScMtSt6CU", label: "Watch", external: true },
      },
    ],
  },
  {
    id: "aicte-approval",
    title: "AICTE Approval",
    icon: "certificate",
    documents: [
      { id: "aicte-letter", title: "AICTE Letter of Approval", pdfPath: `${BASE}/AICTE_Letter_of_Approval-2.pdf` },
      { id: "aicte-extension-2024-25", title: "AICTE Extension of Approval 2024–2025", pdfPath: `${BASE}/AICTE_Extension_of_Approval-2024-2025.pdf` },
      { id: "aicte-extension-2025-26", title: "AICTE Extension of Approval 2025–2026", pdfPath: `${BASE}/AICTE_Extension_of_Approval-2025-2026.pdf` },
      { id: "aicte-extension-2026-27", title: "AICTE Extension of Approval (EoA) 2026–27", pdfPath: `${BASE}/AICTE_Extension_of_Approval-2026-27.pdf`, isLatest: true },
    ],
  },
  {
    id: "aishe",
    title: "AISHE Certificate",
    icon: "file",
    documents: [
      { id: "aishe-2021-22", title: "AISHE Certificate 2021–22", pdfPath: `${BASE}/AISHE_Certificate_2021-22-2.pdf` },
      { id: "aishe-2022-23", title: "AISHE Certificate 2022–23", pdfPath: `${BASE}/AISHE_Certificate_2022-23-2.pdf` },
      { id: "aishe-2023-24", title: "AISHE Certificate 2023–24", pdfPath: `${BASE}/AISHE_Certificate_2023-24-2.pdf` },
      { id: "aishe-2024-25", title: "AISHE Certificate 2024–25", pdfPath: `${BASE}/AISHE_Certificate_2024-25.pdf`, isLatest: true },
    ],
  },
  {
    id: "compliance-2025-26",
    title: "Compliance Details — Academic Year 2025-26",
    icon: "file",
    documents: [
      { id: "bba-brochure", title: "1. BBA Brochure 2025-26", pdfPath: `${COMPLIANCE}/BBA_Brochure_2025-26.pdf` },
      { id: "bca-brochure", title: "2. BCA Brochure 2025-26", pdfPath: `${COMPLIANCE}/BCA_Brochure_2025-26.pdf` },
      { id: "bsc-brochure", title: "3. B.Sc. Brochure 2025-26", pdfPath: `${COMPLIANCE}/BSc_Brochure_2025-26.pdf` },
      { id: "btech-brochure", title: "4. B.Tech. Brochure 2025-26", pdfPath: `${COMPLIANCE}/BTech_Brochure_2025-26.pdf` },
      { id: "mba-brochure", title: "5. MBA Brochure 2025-26", pdfPath: `${COMPLIANCE}/MBA_Brochure_2025-26.pdf` },
      { id: "mca-brochure", title: "6. MCA Brochure 2025-26", pdfPath: `${COMPLIANCE}/MCA_Brochure_2025-26.pdf` },
      { id: "fee-structure", title: "7. S-VYASA Fee Structure 2025-26", pdfPath: `${COMPLIANCE}/S-VYASA_Fee_Structure_2025-26.pdf` },
      { id: "psychology-brochure", title: "8. Psychology Brochure 2025-26", pdfPath: `${COMPLIANCE}/Psychology_Brochure_2025-26.pdf` },
      { id: "all-in-one-brochure", title: "9. S-VYASA All-in-One Brochure 2025-26", pdfPath: `${COMPLIANCE}/S-VYASA_All-in-One_Brochure_2025-26.pdf` },
    ],
  },
];

export const trustBadges = [
  { id: "ugc", label: "UGC Recognized" },
  { id: "aicte", label: "AICTE Approved" },
  { id: "naac", label: "NAAC A+ Accredited" },
  { id: "aishe", label: "AISHE Registered" },
];
