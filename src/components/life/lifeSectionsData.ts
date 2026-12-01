import { LifeSectionData } from "./LifeSection";

const STORAGE_BASE = "https://spkbypslhjqvnvnujpwd.supabase.co/storage/v1/object/public/site-images";

export const lifeSectionsData: LifeSectionData[] = [
  {
    id: "library",
    title: "Library & Information Centre",
    paragraphs: [
      "A library serves as a cornerstone of learning and research, offering a vast collection of books, journals, and digital resources. With a well-structured and automated system, it provides seamless access to information for students, faculty, and researchers. Advanced technologies such as OPAC systems and barcode integration ensure efficient cataloging, borrowing, and resource management, making knowledge easily accessible.",
      "Expanding continuously, a library adapts to the evolving needs of its academic community. Spacious reading halls create an ideal study environment, fostering concentration and intellectual growth. By integrating modern library management tools and classification systems, it remains a hub of knowledge, innovation, and academic excellence.",
    ],
    images: [
      `${STORAGE_BASE}/city-campus/library/1771447107660-cryl5zdmnyq.jpeg`,
      `${STORAGE_BASE}/city-campus/library/1771447109252-ada64v6p35p.jpeg`,
    ],
    links: [
      { label: "Prashanthi Campus Library", href: "/facility-prashanti-campus" },
      { label: "Global City Campus Library", href: "/library" },
    ],
    iconPath: "M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25",
    bgColor: "white",
  },
  {
    id: "hostels",
    title: "Hostels",
    paragraphs: [
      "The hostels provide a comfortable and secure living environment for students, ensuring a home-like atmosphere that fosters learning and personal growth. Equipped with modern amenities, they offer spacious rooms, hygienic dining facilities, round-the-clock security, and recreational spaces to enhance student life.",
      "With a focus on discipline and well-being, the hostels maintain a clean and organized environment, encouraging a balanced lifestyle. Facilities such as Wi-Fi, study halls, common rooms, and medical assistance ensure that students have everything they need for a productive and enriching academic journey.",
    ],
    images: [
      `${STORAGE_BASE}/prashanti/prashanti-campus/1771446854604-msibx1dkmhr.jpeg`,
      `${STORAGE_BASE}/prashanti/prashanti-campus/1771446856001-siftdcqlg5.jpeg`,
    ],
    links: [{ label: "Hostel fees & facilities (PDF)", href: "/documents/mandatory-disclosure/compliance-2025-26/S-VYASA_Fee_Structure_2025-26.pdf#page=11" }],
    iconPath: "m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
    bgColor: "cream",
  },
  {
    id: "transportation",
    title: "Transportation & Parking Facility",
    paragraphs: [
      "S-VYASA University provides a well-organized transportation system, ensuring a safe and convenient commute for students, faculty, and staff. A fleet of buses connects the campus to key locations, making daily travel seamless and hassle-free. The transportation service operates on a structured schedule, prioritizing comfort, punctuality, and safety for all passengers.",
      "The university also offers a spacious and secure parking facility for students, faculty, and visitors. Designated parking areas for two-wheelers and four-wheelers ensure smooth traffic management within the campus. With proper security measures and an organized layout, S-VYASA University's parking facility provides a hassle-free experience for those using personal vehicles.",
    ],
    images: [
      `${STORAGE_BASE}/city-campus/campus/1771446936315-c2mzjw4ohxp.jpeg`,
      `${STORAGE_BASE}/city-campus/campus/1771447160924-einpeztici.jpeg`,
    ],
    iconPath: "M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12",
    bgColor: "white",
  },
  {
    id: "cafeteria",
    title: "Cafeteria",
    paragraphs: [
      "The cafeteria at S-VYASA University provides a clean, spacious, and hygienic dining environment, offering a variety of nutritious and delicious meals. With a focus on health and well-being, the menu includes vegetarian and sattvic food options, catering to the dietary needs of students, faculty, and visitors.",
      "Equipped with modern kitchen facilities and comfortable seating, the cafeteria serves as a vibrant space for relaxation and social interaction. The food is prepared with high-quality ingredients, ensuring both taste and nutrition. With its pleasant ambiance and efficient service, the cafeteria enhances the overall campus experience.",
    ],
    images: [
      `${STORAGE_BASE}/city-campus/campus/1771447201917-2rm69b1pqwf.jpg`,
      `${STORAGE_BASE}/prashanti/prashanti-campus/1771446857013-kvoxoivco5a.jpeg`,
    ],
    iconPath: "M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-1.5.75a3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m18-4.5a3 3 0 0 0-3-3h-12a3 3 0 0 0-3 3",
    bgColor: "cream",
  },
  {
    id: "sports",
    title: "Sports",
    paragraphs: [
      "S-VYASA University encourages physical fitness and overall well-being by offering a range of sports and recreational activities. The campus features dedicated spaces for indoor and outdoor sports, providing students with opportunities to stay active and engaged.",
      "With a focus on team spirit, discipline, and a healthy lifestyle, the university supports various sports such as athletics, team games, and fitness-based activities. Regular tournaments, practice sessions, and wellness programs help students develop physical endurance, mental strength, and sportsmanship, fostering a well-rounded campus experience.",
    ],
    images: [
      `${STORAGE_BASE}/prashanti/sports/1771447351461-9fyd0ukwwzb.jpeg`,
      `${STORAGE_BASE}/prashanti/sports/1771447352862-ivge73dnxed.jpeg`,
    ],
    iconPath: "M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0",
    bgColor: "white",
  },
  {
    id: "seminar-halls",
    title: "Seminar Halls & Auditorium",
    paragraphs: [
      "S-VYASA University offers state-of-the-art seminar halls and a spacious auditorium, designed to host academic conferences, workshops, guest lectures, and cultural events. These venues are equipped with modern audiovisual technology, comfortable seating, and excellent acoustics, ensuring a professional and engaging experience.",
      "The seminar halls provide an ideal setting for interactive discussions, research presentations, and training programs, fostering knowledge exchange and intellectual growth. The auditorium, with its large seating capacity and well-designed stage, serves as the central hub for major events, inspiring creativity, learning, and collaboration among students and faculty.",
    ],
    images: [
      `${STORAGE_BASE}/city-campus/seminar-hall/1771447125031-3nsuyf1c817.jpeg`,
      `${STORAGE_BASE}/city-campus/seminar-hall/1771447126494-q5rp6jwsoyf.jpeg`,
    ],
    iconPath: "M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5m.75-9 3-3 2.148 2.148A12.061 12.061 0 0 1 16.5 7.605",
    bgColor: "cream",
  },
  {
    id: "arts-clubs",
    title: "Art & Clubs",
    paragraphs: [
      "S-VYASA University fosters creativity, self-expression, and cultural engagement through its vibrant art and club activities. Students have the opportunity to explore their talents in music, dance, drama, literature, and fine arts, enriching their overall learning experience.",
      "Various student-led clubs provide platforms for skill development, teamwork, and leadership, covering areas such as public speaking, photography, yoga, environmental awareness, and social initiatives. Regular events, workshops, and competitions encourage students to pursue their passions, connect with like-minded peers, and contribute to a dynamic campus life.",
    ],
    images: [
      `${STORAGE_BASE}/prashanti/cultural/1771447411756-dpw9nmpgzw8.jpeg`,
      `${STORAGE_BASE}/prashanti/cultural/1771447413246-yt2wejztpi.jpeg`,
    ],
    iconPath: "M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42",
    bgColor: "white",
  },
];
