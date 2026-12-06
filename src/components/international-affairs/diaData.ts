/** In-page sections, in the order they appear. Each id is a section's anchor. */
export const subNavTabs = [
  { id: "overview", label: "Internationalisation" },
  { id: "team", label: "Our Team" },
  { id: "mous", label: "Partnerships & MoUs" },
  { id: "students", label: "International Students" },
  { id: "contact", label: "Connect" },
];

export const DIA_EMAIL = "iad@svyasa.edu.in";
export const DIA_PHONE = "+91-9895403578";

export const keyOfferings = [
  { icon: "exchange", label: "Student & Faculty Exchanges" },
  { icon: "degree", label: "Dual Degree Programs" },
  { icon: "globe", label: "Global Internships" },
  { icon: "research", label: "Collaborative Research" },
];

// ── Directorate team (svyasa.edu.in/internationalisation-team.php) ─────

const OFFICIAL = "https://www.svyasa.edu.in";
// Portraits from the official team page, cropped to 4:5 around each face and served from this site.
const teamPhotos = import.meta.glob<string>("/src/assets/dia-team/*.webp", { eager: true, import: "default" });
const photo = (slug: string) => {
  const url = Object.entries(teamPhotos).find(([path]) => path.endsWith(`/${slug}.webp`))?.[1];
  if (!url) throw new Error(`Missing team photo: ${slug}`);
  return url;
};

export type TeamMember = { name: string; role: string; area?: string; emails: string[]; phone?: string; photo: string };

export const director: TeamMember = {
  name: "Shine N A",
  role: "Director, International Affairs",
  emails: ["iad@svyasa.edu.in", "shinena@svyasa.edu.in"],
  phone: "+91-9895403578",
  photo: photo("shine"),
};

const coordinator = (name: string, area: string, email: string, file: string, role = "Coordinator, International Affairs"): TeamMember => ({
  name,
  role,
  area,
  emails: [`${email}@svyasa.edu.in`],
  photo: photo(file),
});

export const coordinators: TeamMember[] = [
  coordinator("Dr. Vikas Rawat", "Yogic Sciences", "principalyogaschool", "vikas"),
  coordinator("Dr. Sridevi K J", "Yoga and Naturopathic Medicine", "sridevikj", "sridevi"),
  coordinator("Dr. Aishwarya Sahu (PT)", "Physiotherapy", "aishwarya.sahu", "aishwarya"),
  coordinator("Dr. Chaitrali Kulkarni", "Allied and Healthcare", "chaitrali.kulkarni", "chaitrali"),
  coordinator("Dr. Amal M R", "Engineering and Technology", "amal_mr", "amal"),
  coordinator("Mr. L. Hari Prasath", "Engineering and Technology", "hariprasath", "hari", "Coordinator"),
  coordinator("Smt. Prathima D", "Computer Science & Application", "prathima_d", "prathima"),
  coordinator("Dr. Natesh Babu", "Open & Distance Education", "directorodl", "natesh"),
  coordinator("Prof. Dr. Vijaya Majumdar", "Research", "vijaya.majumdar", "vijaya"),
  coordinator("Dr. Karuna Vijayendra", "Humanities", "deanhumanities", "karuna"),
  coordinator("Dr. Jayanth S Kashyap", "Management & Commerce", "jayanth", "jayanth"),
  coordinator("Prof. Dr. Gaurav Thapliyal", "Clinical Psychology & Behavioural Sciences", "hod.psy", "gaurav"),
];

// ── International MoUs (svyasa.edu.in/international-mous.php), in official order ──

export type Mou = { partner: string; country: string; year?: number; pdf: string };

const mouPdf = (file: string) => encodeURI(`${OFFICIAL}/img/pdf/international-mous/${file}`);

export const internationalMous: Mou[] = [
  { partner: "Japan Yoga Niketan", country: "Japan", file: "1. Japan Yoga Niketan , Japan.pdf" },
  { partner: "Alma Mater Studiorum – Università di Bologna", country: "Italy", file: "Final Version Framework_agreement_institutions_UNIBO_DIBINEM_S-VYASA signed.pdf" },
  { partner: "Amrit Yoga Institute, Florida", country: "USA", file: "3.   Amirt Yoga Institute , Florida , USA.pdf" },
  { partner: "UK All-Party Parliamentary Group on Indian Traditional Sciences (APPG-ITS), with the Central Middlesex Hospital Rheumatology Support Group and Rheumatology Unit, London North West University Hospital, NHS Trust", country: "UK", file: "4. All Party Parliamentary Group _ Central middlesex hospital.pdf" },
  { partner: "Mystics Story Studio", country: "USA", file: "5.  Mystics story studio.pdf" },
  { partner: "Harbin University of Commerce", country: "China", file: "6. Harbin University of Commerce.pdf" },
  { partner: "Japan Yoga Niketan", country: "Japan", file: "7.  Japan Yoga Nilketan`s.pdf" },
  { partner: "Hangzhou Yinhu Technology Co., Ltd", country: "China", file: "8.  Hangzhou Yinhu Technology Co., Ltd, China.pdf" },
  { partner: "The College of Medicine, London", country: "UK", file: "9.  The College of Medicine London, UK.pdf" },
  { partner: "The University of La Laguna", country: "Spain", file: "10.  The university of la laguna, spain.pdf" },
  { partner: "Korea India Association (KOINA)", country: "South Korea", file: "11.  Korea India Association.pdf" },
  { partner: "Free University of Bozen-Bolzano", country: "Italy", file: "12.  University of bozen-bolzano.pdf" },
  { partner: "SARVA Yoga International (SYI)", country: "Italy", file: "13.  SARVA Yoga International(SYI), Italy.pdf" },
  { partner: "Gyeongsangnam-do & Miryang", country: "South Korea", file: "14.  Gyeongsangnam , Miryang, korea.pdf" },
  { partner: "Yunnan Minzu University", country: "China", file: "15.  Yunnam Minzu University , China.pdf" },
  { partner: "University of Latvia (LU), Riga", country: "Latvia", file: "16.  University of Latvia (LU) In Riga, Latvia.pdf" },
  { partner: "Saint-Petersburg Federal Research Institute of Physical Culture and Sport", country: "Russia", file: "17.  St. Petersburg Federal Research Institute , Russia.pdf" },
  { partner: "Taksha University, Virginia", country: "USA", file: "18.  Taksha University , Virginia , USA.pdf" },
  { partner: "HR & S, Ravenna", country: "Italy", file: "19.  HR _S, Ravenna, Italy.pdf" },
  { partner: "Gampaha Wickramarachchi Ayurveda Institute (GWAI)", country: "Sri Lanka", file: "20.  Gampaha Wickramarachchi Ayurveda Institute (GWAI)  , Sri Lanka.pdf" },
  { partner: "Medizin Park Ruhr", country: "Germany", file: "21.  Medizin Park Ruhr, Germany.pdf" },
  { partner: "Health Ricerca e Sviluppo S.r.l. (academic spin-out of the University of Bologna), Ravenna", country: "Italy", file: "22 . Bologna University Academic Spin Out, Italy.pdf" },
  { partner: "Massachusetts Institute of Technology", country: "USA", file: "23.  Massachusetts Institute of technology, USA.pdf" },
  { partner: "All Here SA, Geneva", country: "Switzerland", year: 2023, file: "24. ALL HERE SA- Switzerland-3.11.2023.pdf" },
  { partner: "Beijing St. Talent Education & Investment Co., Ltd", country: "China", file: "25. Beijing St. Talent education and Investment Co., Ltd, China (St. Talent).pdf" },
  { partner: "Canada India Network Society", country: "Canada", file: "26. Canada India Network Socity.pdf" },
  { partner: "Bunkyo University", country: "Japan", file: "27. General Agreement Between S-VYASA and Bunkyo University, Japan.pdf" },
  { partner: "Health Ricerca e Sviluppo S.r.l. (academic spin-out of the University of Bologna), Ravenna – initial MoU", country: "Italy", file: "28. Health Ricerca E Sviluppo S.R.L Bologna , Italy (Initial MOU ).pdf" },
  { partner: "Institut Hindu Dharma Negeri Denpasar", country: "Indonesia", file: "29. Institute Hindu Dharma Negeri Denpasar, Indonesia.pdf" },
  { partner: "KWA Kuratorium Wohnen im Alter gAG, Munich", country: "Germany", file: "30. KWA Kuratorium Wohnen im Alter gAG,Munich, Germany.pdf" },
  { partner: "Universidad Maharishi de Latino América y el Caribe (UMLAC) & Maharishi Vedic University (MVU)", country: "Netherlands", file: "31. Maharishi Vediac University, Caribe (UMLAC).pdf" },
  { partner: "Jan Długosz University, Częstochowa", country: "Poland", file: "32. MoU Jan Dlugosz University, Czestochowa, Poland.pdf" },
  { partner: "Southern Cross University", country: "Australia", file: "33. MoU Southern Cross University, Australia CU & S-VYASA.pdf" },
  { partner: "Yoga Vidya e.V.", country: "Germany", file: "34. MOU with Yoga Vidya Germany.pdf" },
  { partner: "Portuguese Yoga Confederation (PYC)", country: "Portugal", year: 2026, file: "35. Portugese Yoga Federation 2.01.2026.pdf" },
  { partner: "Sarva Yoga International (SYI)", country: "Italy", year: 2021, file: "36. Sarva Yoga International (SYI),  Italy  2021.pdf" },
  { partner: "The College of Ayurveda (UK), Milton Keynes", country: "UK", file: "37. The College of Ayurveda (UK), Milton Keynes, UK.pdf" },
  { partner: "The Land School of Management", country: "France", file: "38. The Land School of Management France.pdf" },
  { partner: "The University of Texas MD Anderson Cancer Center", country: "USA", file: "39. The University of Texas- M D Anderson Cancer Center.pdf" },
  { partner: "University of Electronic Science and Technology of China (UESTC)", country: "China", file: "40. University of Electronic Science and Technology of China.pdf" },
  { partner: "University of Hindu Indonesia (UNHI), Bali", country: "Indonesia", file: "41. University of Hindu Indonesia (UNHI).pdf" },
  { partner: "Yunnan Minzu University", country: "China", year: 2020, file: "42. Yunnam Minzu University, China  11th March 2020.pdf" },
  { partner: "Zhengzhou Normal University", country: "China", file: "43. Zhengzhou Normal University.pdf" },
  { partner: "College of Ayurveda & Yoga Therapy, Milton Keynes", country: "UK", year: 2023, file: "44. MoU between S-VYASA & College of Ayurveda & Yoga Therapy, Milton Keynes, UK- 21.07.2023.pdf" },
  { partner: "Choonhae College of Health Sciences", country: "South Korea", year: 2023, file: "45. MoU signed with Choonhae College of Health Sciences, Republic of Korea-05.10.2023.pdf" },
  { partner: "International Yoga Sports Federation (IYSF)", country: "International", year: 2022, file: "46. MoU with International Yoga Sports Federation (IYSF)- 17.11.2022.pdf" },
  { partner: "Faculty and Graduate School of Information Sciences and Arts, Toyo University", country: "Japan", file: "47. MOU- Toyo University.pdf" },
  { partner: "Vietnam Yoga Academy Joint Stock Company, Hanoi", country: "Vietnam", year: 2023, file: "48. MOU- Vietnam Yoga Academy - 10.01.2023.pdf" },
  { partner: "Bhakti Vedanta College", country: "Hungary", year: 2025, file: "49. SVYASA-BHF-MOU- 30.10.2025.pdf" },
  { partner: "University of Silicon Andhra, California", country: "USA", file: "50. University of MOU- Silicon Andhra-California, USA.pdf" },
].map(({ file, ...mou }) => ({ ...mou, pdf: mouPdf(file) }));

/** Countries with an MoU, most partners first ("International" bodies last). */
export const mouCountries = Object.entries(
  internationalMous.reduce<Record<string, number>>((acc, m) => ({ ...acc, [m.country]: (acc[m.country] ?? 0) + 1 }), {}),
)
  .sort(([a, x], [b, y]) => (a === "International" ? 1 : b === "International" ? -1 : y - x || a.localeCompare(b)))
  .map(([country, count]) => ({ country, count }));

// ── International students 2026–27 (svyasa.edu.in/international-student-details.php) ──

// Flag images on the official site (two have unusual file names).
const flagFile: Record<string, string> = { Russia: "Russian", Belgium: "Belugym" };
export const flagFor = (country: string) => `${OFFICIAL}/img/${flagFile[country] ?? country}.png`;

export const internationalStudents: { name: string; country: string }[] = [
  { name: "Barnabas Benedict Shangev", country: "Nigeria" },
  { name: "Hadar Shelie Oloo", country: "Kenya" },
  { name: "Ian Macharia Njeri", country: "Kenya" },
  { name: "Leila Toushan", country: "Syria" },
  { name: "Igor Poluboiartsev", country: "Russia" },
  { name: "Ilia Malkov", country: "Russia" },
  { name: "Zsuzsanna", country: "Belgium" },
  { name: "Yalata", country: "Mongolia" },
  { name: "Ganikhanov Saiddiyor", country: "Uzbekistan" },
  { name: "Tsay Elena", country: "Uzbekistan" },
  { name: "Moataz Hindawi", country: "Egypt" },
  { name: "Dina Abdul Rahim", country: "Egypt" },
  { name: "Alpha Joram Mhango", country: "Tanzania" },
  { name: "Ms. Valeria Eliza Pina", country: "Peru" },
  { name: "Cristian Ivan Valencia Argote", country: "Mexico" },
  { name: "Paulina Mendez", country: "Mexico" },
  { name: "Akash Gupta", country: "Nepal" },
  { name: "Aleksandra Hadzi-Mladzic", country: "Portugal" },
  { name: "Ana Carreira Casais", country: "Spain" },
  { name: "Maria Belen Ibanez", country: "Spain" },
  { name: "Cavenaghi Corinne", country: "Italy" },
  { name: "Ahmed Umer Babiker Mohamed", country: "Sudan" },
];

/** Student countries in order of first appearance, with how many students each. */
export const studentCountries = internationalStudents.reduce<{ country: string; count: number }[]>((acc, s) => {
  const entry = acc.find((c) => c.country === s.country);
  if (entry) entry.count += 1;
  else acc.push({ country: s.country, count: 1 });
  return acc;
}, []);

// Real figures only: every number here comes from the lists above or the official page.
export const globalStats = [
  { value: 900, suffix: "+", label: "Global Partner Institutions", icon: "handshake" },
  { value: internationalMous.length, suffix: "", label: "International MoUs", icon: "document" },
  { value: mouCountries.filter((c) => c.country !== "International").length, suffix: "", label: "Countries with MoU Partners", icon: "globe" },
  { value: internationalStudents.length, suffix: "", label: `International Students from ${studentCountries.length} Countries`, icon: "users" },
];

export const socialLinks = [
  { name: "Facebook", url: "https://www.facebook.com/svyasayoga", icon: "facebook", color: "#1877F2" },
  { name: "Twitter", url: "https://x.com/Svyasa_soas", icon: "twitter", color: "#1DA1F2" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/s-vyasa-school-of-advanced-studies/", icon: "linkedin", color: "#0A66C2" },
  { name: "Instagram", url: "https://www.instagram.com/svyasa.university", icon: "instagram", color: "#E4405F" },
  { name: "YouTube", url: "https://www.youtube.com/c/SVYASA", icon: "youtube", color: "#FF0000" },
];

export const countries = [
  "Australia", "Bangladesh", "Belgium", "Canada", "China", "Egypt", "France", "Germany", "Hungary", "Indonesia",
  "Italy", "Japan", "Kenya", "Latvia", "Malaysia", "Mexico", "Mongolia", "Nepal", "Netherlands", "Nigeria", "Peru",
  "Poland", "Portugal", "Russia", "Singapore", "South Korea", "Spain", "Sri Lanka", "Sudan", "Switzerland", "Syria",
  "Tanzania", "UAE", "United Kingdom", "United States", "Uzbekistan", "Vietnam", "India", "Other",
];

export const programs = [
  "Yoga Studies",
  "Allied Health Sciences",
  "Management Studies",
  "Computer Science",
  "Psychology",
  "Research Programs (Ph.D.)",
  "Other",
];
