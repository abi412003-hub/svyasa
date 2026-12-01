/**
 * Scholarships and fee concessions open to S-VYASA students.
 * Sources: S-VYASA "Scholarships" disclosure (public/pdfs/Scholarships.pdf) and the
 * official Fee Structure 2025-26 (merit fee for B.Tech).
 */
export type ScholarshipId = "btech-merit" | "karnataka-ssp" | "nsp" | "net-jrf";

export type Scholarship = {
  id: ScholarshipId;
  name: string;
  who: string;
  benefit: string;
  how: string;
  link?: { label: string; href: string };
};

export const SCHOLARSHIP_EMAIL = "scholarship@svyasa.edu.in";

export const scholarships: Record<ScholarshipId, Scholarship> = {
  "btech-merit": {
    id: "btech-merit",
    name: "Merit Fee for B.Tech",
    who: "B.Tech applicants with a qualifying S-VYASA entrance exam, JEE Main or COMEDK rank.",
    benefit: "Tuition of ₹3,00,000 a year instead of ₹5,00,000 — a saving of up to ₹8,00,000 over four years.",
    how: "Submit your rank card with the application; the merit fee is confirmed in the offer letter.",
    link: {
      label: "Fee Structure 2025-26 (PDF)",
      href: "/documents/mandatory-disclosure/compliance-2025-26/S-VYASA_Fee_Structure_2025-26.pdf",
    },
  },
  "karnataka-ssp": {
    id: "karnataka-ssp",
    name: "Karnataka State Scholarships",
    who: "Students domiciled in Karnataka who meet the State's category and family-income criteria.",
    benefit: "Fee reimbursement and maintenance allowance as notified by the Government of Karnataka.",
    how: `Register on the State Scholarship Portal; the university nodal officer verifies your application (${SCHOLARSHIP_EMAIL}).`,
    link: { label: "State Scholarship Portal", href: "https://ssp.postmatric.karnataka.gov.in/" },
  },
  nsp: {
    id: "nsp",
    name: "National Scholarship Portal (NSP)",
    who: "Indian students eligible for Central Government schemes (post-matric, merit-cum-means, minority and other schemes).",
    benefit: "Scholarships and fee support under the scheme you qualify for.",
    how: `Apply on the National Scholarship Portal; the S-VYASA nodal officer verifies it (${SCHOLARSHIP_EMAIL}).`,
    link: { label: "scholarships.gov.in", href: "https://scholarships.gov.in/" },
  },
  "net-jrf": {
    id: "net-jrf",
    name: "UGC / CSIR NET-JRF Fellowship",
    who: "Ph.D. scholars who have qualified UGC-NET or CSIR-NET with Junior Research Fellowship.",
    benefit: "Monthly research fellowship and contingency grant paid by the awarding agency.",
    how: "Declare your JRF award at admission; the Research Office helps with the fellowship formalities.",
  },
};
