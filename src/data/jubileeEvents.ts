/**
 * Golden Jubilee of Prashanti Kutiram (November 2026) — event photo sets.
 * Photos live in src/assets/events/<slug>/ and are bundled with the site.
 */

const allPhotos = import.meta.glob<string>("/src/assets/events/*/*.jpg", {
  eager: true,
  import: "default",
});

export type JubileePhoto = { src: string; caption: string };

export type JubileeEvent = {
  slug: string;
  title: string;
  /** ISO date used for sorting. */
  date: string;
  /** Human-readable date shown on cards. */
  dateLabel: string;
  campus: "Prashanti";
  category: string;
  summary: string;
  photos: JubileePhoto[];
};

const photosFor = (slug: string, captions: Record<string, string>): JubileePhoto[] =>
  Object.keys(allPhotos)
    .filter((path) => path.includes(`/events/${slug}/`))
    .sort()
    .map((path) => {
      const file = path.split("/").pop()!.replace(/\.jpg$/, "");
      return { src: allPhotos[path], caption: captions[file] ?? "" };
    });

export const jubileeEvents: JubileeEvent[] = [
  {
    slug: "golden-jubilee-valedictory",
    title: "Golden Jubilee Valedictory Programme with Shri A. Vinod Ji, National Convener, Shiksha Sanskriti Utthan Nyas",
    date: "2026-11-23",
    dateLabel: "23 November 2026",
    campus: "Prashanti",
    category: "Golden Jubilee",
    summary:
      "The Golden Jubilee celebrations of Prashanti Kutiram (13–23 November) concluded with a traditional welcome, lamp lighting, felicitation of the chief guest and senior members, a dance tableau and a group photograph.",
    photos: photosFor("golden-jubilee-valedictory", {
      "01-traditional-welcome": "Students wait with traditional welcome lamps at the Saraswati gate",
      "02-lamp-lighting": "Lighting of the traditional lamp at the valedictory programme",
      "03-felicitation-a-vinod": "Felicitation of Shri A. Vinod Ji, National Convener, Shiksha Sanskriti Utthan Nyas",
      "04-honouring-elders": "Honouring senior members of the S-VYASA family",
      "05-valedictory-address": "Valedictory address at Prashanti Kutiram",
      "06-dance-tableau": "Dance tableau by the students",
      "07-group-photo": "Group photograph closing the Golden Jubilee celebrations",
    }),
  },
  {
    slug: "arjun-ram-meghwal-visit",
    title: "Hon'ble Union Minister of State (I/C) for Law and Justice Shri Arjun Ram Meghwal Ji visits Prashanti Kutiram",
    date: "2026-11-22",
    dateLabel: "22 November 2026",
    campus: "Prashanti",
    category: "Golden Jubilee",
    summary:
      "The Union Minister of State for Law and Justice was welcomed by the students, lit the traditional lamp, was felicitated and addressed the Golden Jubilee gathering.",
    photos: photosFor("arjun-ram-meghwal-visit", {
      "01-garland-welcome": "Garland welcome for Shri Arjun Ram Meghwal Ji",
      "02-student-welcome": "Students greet the Minister with traditional lamps",
      "03-lamp-lighting": "Lighting of the traditional lamp",
      "04-felicitation": "Felicitation of Shri Arjun Ram Meghwal Ji",
      "05-address": "Shri Arjun Ram Meghwal Ji addresses the gathering",
      "06-presentation": "Presentation by S-VYASA to the Minister",
      "07-group-photo": "Group photograph with faculty and staff",
    }),
  },
  {
    slug: "swami-vigyanananda-visit",
    title: "Swami Vigyanananda Ji, Joint Secretary, Vishwa Hindu Parishad, at the Sadvidya-Samvad",
    date: "2026-11-22",
    dateLabel: "22 November 2026",
    campus: "Prashanti",
    category: "Golden Jubilee",
    summary:
      "Swami Vigyanananda Ji joined the Golden Jubilee for a Sadvidya-Samvad with students and faculty, after a traditional welcome, lamp lighting and felicitation.",
    photos: photosFor("swami-vigyanananda-visit", {
      "01-warm-welcome": "A warm welcome from the S-VYASA leadership",
      "02-student-welcome": "Students lead the traditional welcome procession",
      "03-lamp-lighting": "Lighting of the traditional lamp",
      "04-felicitation": "Felicitation on stage",
      "05-sadvidya-samvad-address": "Address at the Sadvidya-Samvad",
      "06-audience": "Students and faculty at the Sadvidya-Samvad",
      "07-dignitaries-on-dais": "Dignitaries on the dais",
    }),
  },
  {
    slug: "vidyut-jammwal-visit",
    title: "Actor and filmmaker Shri Vidyut Jammwal visits Prashanti Kutiram",
    date: "2026-11-21",
    dateLabel: "21 November 2026",
    campus: "Prashanti",
    category: "Golden Jubilee",
    summary:
      "Vidyut Jammwal joined the Golden Jubilee celebrations, addressed the students and visited the research exhibition, spending time with students across the campus.",
    photos: photosFor("vidyut-jammwal-visit", {
      "01-arrival": "Arrival at Prashanti Kutiram",
      "02-student-welcome": "Traditional welcome by the students",
      "03-lamp-lighting": "Lighting of the traditional lamp",
      "04-felicitation": "Felicitation of Shri Vidyut Jammwal",
      "05-address": "Vidyut Jammwal addresses the students",
      "06-research-exhibition": "At the S-VYASA research exhibition",
      "07-with-students": "With students on campus",
    }),
  },
  {
    slug: "jai-kishan-jhaver-visit",
    title: "Shri Jai Kishan Jhaver Ji and Gurumaa Yogita Khatri at Prashanti Kutiram",
    date: "2026-11-19",
    dateLabel: "19 November 2026",
    campus: "Prashanti",
    category: "Golden Jubilee",
    summary:
      "Shri Jai Kishan Jhaver Ji and Gurumaa Yogita Khatri, Founder of Nirvana Naturopathy & Retreat, were welcomed to the Golden Jubilee with lamp lighting, felicitation and an address to students.",
    photos: photosFor("jai-kishan-jhaver-visit", {
      "01-student-welcome": "Students lead the guests through the Golden Jubilee gateway",
      "02-lamp-lighting": "Lighting of the traditional lamp",
      "03-dignitaries-on-stage": "Dignitaries on stage",
      "04-felicitation": "Felicitation of the guests",
      "05-memento": "Presentation of a memento",
      "06-gurumaa-address": "Gurumaa Yogita Khatri addresses the gathering",
      "07-audience": "A full hall of students and faculty",
    }),
  },
  {
    slug: "rn-ravi-visit",
    title: "Hon'ble Governor of West Bengal Shri R. N. Ravi Ji visits Prashanti Kutiram",
    date: "2026-11-18",
    dateLabel: "18 November 2026",
    campus: "Prashanti",
    category: "Golden Jubilee",
    summary:
      "The Governor was received with a floral welcome, offered prayers at the Saraswati shrine, lit the traditional lamp, was felicitated and addressed the Golden Jubilee gathering.",
    photos: photosFor("rn-ravi-visit", {
      "01-welcome": "Welcome on arrival at Prashanti Kutiram",
      "02-saraswati-offering": "Offering at the Saraswati shrine with students",
      "03-flower-welcome": "A shower of flowers on the campus walk",
      "04-lamp-lighting": "Lighting of the traditional lamp",
      "05-felicitation": "Felicitation of Shri R. N. Ravi Ji",
      "06-citation": "Presentation of a citation",
      "07-address": "Shri R. N. Ravi Ji addresses the gathering",
    }),
  },
  {
    slug: "diya-kumari-visit",
    title: "Hon'ble Deputy Chief Minister of Rajasthan Smt. Diya Kumari Ji visits Prashanti Kutiram",
    date: "2026-11-17",
    dateLabel: "17 November 2026",
    campus: "Prashanti",
    category: "Golden Jubilee",
    summary:
      "The Deputy Chief Minister of Rajasthan was welcomed by the students, lit the traditional lamp, was felicitated, addressed the gathering and visited the research laboratories.",
    photos: photosFor("diya-kumari-visit", {
      "01-bouquet-welcome": "Bouquet welcome for Smt. Diya Kumari Ji",
      "02-student-welcome": "Traditional welcome by the students",
      "03-lamp-lighting": "Lighting of the traditional lamp",
      "04-felicitation": "Felicitation of Smt. Diya Kumari Ji",
      "05-address": "Smt. Diya Kumari Ji addresses the gathering",
      "06-presentation": "Presentation of a memento",
      "07-research-lab-visit": "Visit to the S-VYASA research laboratories",
    }),
  },
  {
    slug: "faculty-appreciation-meeting",
    title: "All-Faculty Appreciation Meeting",
    date: "2026-11-17",
    dateLabel: "17 November 2026",
    campus: "Prashanti",
    category: "Campus",
    summary:
      "Faculty and staff who made the Golden Jubilee celebrations possible were thanked by the S-VYASA leadership with letters of appreciation.",
    photos: photosFor("faculty-appreciation-meeting", {
      "01-the-gathering": "Faculty and staff gather for the appreciation meeting",
      "02-leadership-address": "The S-VYASA leadership thanks the team",
      "03-faculty-members": "Faculty members at the meeting",
      "04-support-staff": "The support staff team",
      "05-celebrating-the-team": "Celebrating the team behind the Golden Jubilee",
      "06-appreciation-letter": "Presentation of a letter of appreciation",
      "07-group-photo": "Group photograph of the faculty",
    }),
  },
  {
    slug: "golden-jubilee-cultural-evenings",
    title: "Golden Jubilee Cultural Evenings",
    date: "2026-11-22",
    dateLabel: "17–22 November 2026",
    campus: "Prashanti",
    category: "Cultural",
    summary:
      "Every evening of the Golden Jubilee, students took the stage with dance dramas from the epics, classical and folk dance, and a theatrical play on Swami Vivekananda.",
    photos: photosFor("golden-jubilee-cultural-evenings", {
      "01-mahabharata-court": "A royal court scene from the epics",
      "02-narasimha-drama": "Narasimha dance drama",
      "03-ribbon-dance": "Ribbon dance by the students",
      "04-bharatanatyam": "Bharatanatyam ensemble",
      "05-fan-dance": "Fan dance performance",
      "06-chicago-to-chicago": "“Chicago to Chicago” — a theatrical play on Swami Vivekananda",
      "07-performers-group": "The performers with faculty after the show",
    }),
  },
  {
    slug: "sunil-kumar-sharma-visit",
    title: "Shri Sunil Kumar Sharma, Leader of the Opposition, J&K Legislative Assembly, visits Prashanti Kutiram",
    date: "2026-11-16",
    dateLabel: "16 November 2026",
    campus: "Prashanti",
    category: "Golden Jubilee",
    summary:
      "A traditional welcome, Vande Mataram, lamp lighting and felicitation, followed by an address to students, a visit to the research labs and a cultural performance by students.",
    photos: photosFor("sunil-kumar-sharma-visit", {
      "01-traditional-welcome": "Traditional welcome at the campus entrance",
      "02-campus-walk": "Walking through the Golden Jubilee gateway at Prashanti Kutiram",
      "03-vande-mataram": "Dignitaries on stage for Vande Mataram",
      "04-national-song": "Vande Mataram at the inaugural session",
      "05-lamp-lighting": "Lighting of the traditional lamp",
      "06-felicitation": "Felicitation of Shri Sunil Kumar Sharma",
      "07-memento-presentation": "Presentation of a memento by S-VYASA leadership",
      "08-shawl-honour": "Honouring the chief guest with a shawl",
      "09-address": "Shri Sunil Kumar Sharma addresses the gathering",
      "10-keynote": "Keynote address at the Golden Jubilee celebrations",
      "11-dignitaries-group": "Dignitaries with the S-VYASA leadership",
      "12-research-lab-visit": "Visit to the S-VYASA research laboratories",
      "13-lab-demonstration": "Demonstration of research instruments in the lab",
      "14-physiology-lab": "Assessment demonstration in the physiology lab",
      "15-shiva-dance-opening": "Students open the cultural performance",
      "16-shiva-tandava": "Shiva Tandava dance performance",
      "17-dance-ensemble": "Student dance ensemble",
      "18-dance-finale": "Dance finale against a Himalayan backdrop",
      "19-nandi-tableau": "Nandi and Om tableau by the students",
      "20-group-photo": "Group photograph with students and faculty",
    }),
  },
  {
    slug: "mohan-yadav-visit",
    title: "Hon'ble Chief Minister of Madhya Pradesh Dr. Mohan Yadav Ji visits Prashanti Kutiram",
    date: "2026-11-14",
    dateLabel: "14 November 2026",
    campus: "Prashanti",
    category: "Golden Jubilee",
    summary:
      "The Chief Minister of Madhya Pradesh joined the Golden Jubilee celebrations with a campus welcome, lamp lighting and felicitation.",
    photos: photosFor("mohan-yadav-visit", {
      "01-campus-welcome": "Warm welcome on arrival at Prashanti Kutiram",
      "02-lamp-lighting": "Lighting of the traditional lamp",
      "03-felicitation": "Felicitation of Dr. Mohan Yadav Ji",
      "04-citation-presentation": "Presentation of a citation",
      "05-on-the-dais": "Dignitaries on the dais",
      "06-address": "Address at the Golden Jubilee celebrations",
    }),
  },
  {
    slug: "golden-jubilee-cultural-evening",
    title: "Golden Jubilee Cultural Evening — 50 Years of Dharma",
    date: "2026-11-13",
    dateLabel: "November 2026",
    campus: "Prashanti",
    category: "Cultural",
    summary:
      "Students celebrated 50 years of Prashanti Kutiram with classical dance, theatre and tableaux on the theme “50 Years of Dharma”.",
    photos: photosFor("golden-jubilee-cultural-evening", {
      "01-fifty-years-of-dharma-ensemble": "“50 Years of Dharma” — the cast on stage",
      "02-nataraja-group-dance": "Group dance before the Nataraja backdrop",
      "03-bharatanatyam-solo": "Bharatanatyam solo",
      "04-lotus-dance": "Lotus dance ensemble",
      "05-krishna-radha-dance": "Krishna and Radha dance drama",
      "06-stage-drama": "Theatre performance by the students",
      "07-ananta-shayana-tableau": "Ananta Shayana tableau",
      "08-classical-solo": "Classical dance solo",
      "09-play-scene": "A scene from the student play",
      "10-fan-dance": "Fan dance performance",
      "11-golden-jubilee-group-photo": "Group photograph celebrating 50 years of Prashanti Kutiram",
    }),
  },
];

/** Every Golden Jubilee photo, newest event first. */
export const jubileePhotos = jubileeEvents.flatMap((e) =>
  e.photos.map((p, i) => ({ ...p, id: `${e.slug}-${i}`, event: e.title })),
);
