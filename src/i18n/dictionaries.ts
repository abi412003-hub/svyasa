import type { Lang } from "./languages";

/**
 * Hand-written translations for the site's chrome and key screens.
 * Keys are either ids ("hero.apply") or the English text itself (menu labels
 * live in English in src/config/navigation.ts and are looked up by that text).
 * Anything not listed here is translated by the automatic engine (autoTranslate.ts).
 */
type Dict = Record<string, string>;

const en: Dict = {
  // Hero
  "hero.region": "Welcome to S-VYASA",
  "hero.identity": "Deemed to be University · Bengaluru",
  "hero.tagline1": "Ancient Wisdom",
  "hero.tagline2": "Modern Science",
  "hero.tagline3": "Global Transformation",
  "hero.videoEyebrow": "Life at S-VYASA",
  "hero.videoCaption": "Prashanti Kutiram & Global City Campuses",
  "hero.apply": "Apply for Admission",
  "hero.finder": "Find Your Programme",
  "hero.naac": "NAAC 'A+' Grade",
  "hero.ugc": "UGC Recognised",

  // Header
  "header.search": "Search the website",
  "header.menu": "Open menu",
  "header.close": "Close menu",
  "header.language": "Change language",
  "header.quickLinks": "Quick Links",
  "CONTACT US": "CONTACT US",

  // News & Events
  "news.title": "News & Events",
  "news.tab.news": "News",
  "news.tab.events": "Events",

  // PM visit showcase
  "pm.eyebrow": "Historic Visit · 13 November 2026",
  "pm.title": "When the Nation's Leader Came Home to Prashanti Kutiram",
  "pm.lead":
    "Hon'ble Prime Minister Shri Narendra Modi graced Prashanti Kutiram to inaugurate the Golden Jubilee of S-VYASA — fifty years of Yoga, science and service.",
  "pm.body":
    "He released the H. V. Sheshadri literature series, was honoured with the traditional Mysuru peta, and paid floral tribute on the birth centenary of Mananeeya H. V. Sheshadri Ji — a day that will be remembered for generations.",
  "pm.chip1": "Golden Jubilee inauguration",
  "pm.chip2": "Literature series released",
  "pm.chip3": "50 years of Prashanti Kutiram",
  "pm.photos": "photos",
  "pm.hint": "Glide through the moments · tap any photo to view it full screen",
  "pm.story": "Read the full story",
  "pm.watch": "Watch the address",
  "events.jubileeEyebrow": "Event Highlights",
  "events.jubileeTitle": "Golden Jubilee of Prashanti Kutiram",

  // Language switcher
  "lang.title": "Language",
};

const kn: Dict = {
  "hero.region": "ಎಸ್-ವ್ಯಾಸಕ್ಕೆ ಸ್ವಾಗತ",
  "hero.identity": "ಡೀಮ್ಡ್ ವಿಶ್ವವಿದ್ಯಾಲಯ · ಬೆಂಗಳೂರು",
  "hero.tagline1": "ಪ್ರಾಚೀನ ಜ್ಞಾನ",
  "hero.tagline2": "ಆಧುನಿಕ ವಿಜ್ಞಾನ",
  "hero.tagline3": "ಜಾಗತಿಕ ಪರಿವರ್ತನೆ",
  "hero.videoEyebrow": "ಎಸ್-ವ್ಯಾಸದಲ್ಲಿ ಜೀವನ",
  "hero.videoCaption": "ಪ್ರಶಾಂತಿ ಕುಟೀರಂ ಮತ್ತು ಗ್ಲೋಬಲ್ ಸಿಟಿ ಕ್ಯಾಂಪಸ್‌ಗಳು",
  "hero.apply": "ಪ್ರವೇಶಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
  "hero.finder": "ನಿಮ್ಮ ಕೋರ್ಸ್ ಹುಡುಕಿ",
  "hero.naac": "NAAC 'A+' ಶ್ರೇಣಿ",
  "hero.ugc": "UGC ಮಾನ್ಯತೆ ಪಡೆದಿದೆ",

  "header.search": "ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಹುಡುಕಿ",
  "header.menu": "ಮೆನು ತೆರೆಯಿರಿ",
  "header.close": "ಮೆನು ಮುಚ್ಚಿ",
  "header.language": "ಭಾಷೆ ಬದಲಿಸಿ",
  "header.quickLinks": "ತ್ವರಿತ ಕೊಂಡಿಗಳು",
  "CONTACT US": "ಸಂಪರ್ಕಿಸಿ",

  // Menu
  Home: "ಮುಖಪುಟ",
  "About Us": "ನಮ್ಮ ಬಗ್ಗೆ",
  Academics: "ಶೈಕ್ಷಣಿಕ",
  Divisions: "ವಿಭಾಗಗಳು",
  Research: "ಸಂಶೋಧನೆ",
  "Important Links": "ಪ್ರಮುಖ ಕೊಂಡಿಗಳು",
  Guests: "ಅತಿಥಿಗಳು",
  Alumni: "ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿಗಳು",
  Admission: "ಪ್ರವೇಶ",
  "Prashanthi Campus": "ಪ್ರಶಾಂತಿ ಕ್ಯಾಂಪಸ್",
  "Global City Campus": "ಗ್ಲೋಬಲ್ ಸಿಟಿ ಕ್ಯಾಂಪಸ್",
  "Life@S-Vyasa": "ಎಸ್-ವ್ಯಾಸದಲ್ಲಿ ಜೀವನ",
  "International Affairs": "ಅಂತರರಾಷ್ಟ್ರೀಯ ವ್ಯವಹಾರಗಳು",
  "News & Events": "ಸುದ್ದಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು",
  "Contact Us": "ಸಂಪರ್ಕಿಸಿ",
  Events: "ಕಾರ್ಯಕ್ರಮಗಳು",
  Gallery: "ಚಿತ್ರಸಂಪುಟ",
  Careers: "ಉದ್ಯೋಗಾವಕಾಶಗಳು",
  Library: "ಗ್ರಂಥಾಲಯ",
  Exam: "ಪರೀಕ್ಷೆ",
  IQAC: "IQAC",
  International: "ಅಂತರರಾಷ್ಟ್ರೀಯ",
  "Edtech Partners": "ಎಡ್‌ಟೆಕ್ ಪಾಲುದಾರರು",
  "Mandatory Disclosure": "ಕಡ್ಡಾಯ ಪ್ರಕಟಣೆ",
  IIC: "IIC",
  "Training Programs": "ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮಗಳು",
  "360° Tour": "360° ಪ್ರವಾಸ",

  "news.title": "ಸುದ್ದಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು",
  "news.tab.news": "ಸುದ್ದಿ",
  "news.tab.events": "ಕಾರ್ಯಕ್ರಮಗಳು",

  "pm.eyebrow": "ಐತಿಹಾಸಿಕ ಭೇಟಿ · 13 ನವೆಂಬರ್ 2026",
  "pm.title": "ರಾಷ್ಟ್ರದ ನಾಯಕರು ಪ್ರಶಾಂತಿ ಕುಟೀರಂಗೆ ಬಂದ ಆ ದಿನ",
  "pm.lead":
    "ಮಾನ್ಯ ಪ್ರಧಾನ ಮಂತ್ರಿ ಶ್ರೀ ನರೇಂದ್ರ ಮೋದಿ ಅವರು ಪ್ರಶಾಂತಿ ಕುಟೀರಂಗೆ ಆಗಮಿಸಿ ಎಸ್-ವ್ಯಾಸದ ಸುವರ್ಣ ಮಹೋತ್ಸವವನ್ನು ಉದ್ಘಾಟಿಸಿದರು — ಯೋಗ, ವಿಜ್ಞಾನ ಮತ್ತು ಸೇವೆಯ ಐವತ್ತು ವರ್ಷಗಳು.",
  "pm.body":
    "ಅವರು ಎಚ್. ವಿ. ಶೇಷಾದ್ರಿ ಸಾಹಿತ್ಯ ಮಾಲಿಕೆಯನ್ನು ಬಿಡುಗಡೆ ಮಾಡಿದರು, ಸಾಂಪ್ರದಾಯಿಕ ಮೈಸೂರು ಪೇಟದೊಂದಿಗೆ ಸನ್ಮಾನಿತರಾದರು ಮತ್ತು ಮಾನನೀಯ ಎಚ್. ವಿ. ಶೇಷಾದ್ರಿ ಜೀ ಅವರ ಜನ್ಮ ಶತಮಾನೋತ್ಸವದಂದು ಪುಷ್ಪನಮನ ಸಲ್ಲಿಸಿದರು — ತಲೆಮಾರುಗಳ ಕಾಲ ನೆನಪಿನಲ್ಲಿ ಉಳಿಯುವ ದಿನ.",
  "pm.chip1": "ಸುವರ್ಣ ಮಹೋತ್ಸವ ಉದ್ಘಾಟನೆ",
  "pm.chip2": "ಸಾಹಿತ್ಯ ಮಾಲಿಕೆ ಬಿಡುಗಡೆ",
  "pm.chip3": "ಪ್ರಶಾಂತಿ ಕುಟೀರಂನ 50 ವರ್ಷಗಳು",
  "pm.photos": "ಚಿತ್ರಗಳು",
  "pm.hint": "ಕ್ಷಣಗಳನ್ನು ವೀಕ್ಷಿಸಿ · ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ನೋಡಲು ಯಾವುದೇ ಚಿತ್ರವನ್ನು ಸ್ಪರ್ಶಿಸಿ",
  "pm.story": "ಪೂರ್ಣ ವರದಿ ಓದಿ",
  "pm.watch": "ಭಾಷಣ ವೀಕ್ಷಿಸಿ",
  "events.jubileeEyebrow": "ಕಾರ್ಯಕ್ರಮದ ಮುಖ್ಯಾಂಶಗಳು",
  "events.jubileeTitle": "ಪ್ರಶಾಂತಿ ಕುಟೀರಂನ ಸುವರ್ಣ ಮಹೋತ್ಸವ",

  "lang.title": "ಭಾಷೆ",

  // Hero and PM-visit photo captions (src/data/eventPhotos.ts)
  "Golden Jubilee of Prashanti Kutiram · 13 November 2026": "ಪ್ರಶಾಂತಿ ಕುಟೀರಂನ ಸುವರ್ಣ ಮಹೋತ್ಸವ · 13 ನವೆಂಬರ್ 2026",
  "Release of the H. V. Sheshadri Literature Series": "ಎಚ್. ವಿ. ಶೇಷಾದ್ರಿ ಸಾಹಿತ್ಯ ಮಾಲಿಕೆಯ ಬಿಡುಗಡೆ",
  "Hon'ble Prime Minister Shri Narendra Modi releases “Mother Awaits” and “Yugavatara”": "ಮಾನ್ಯ ಪ್ರಧಾನ ಮಂತ್ರಿ ಶ್ರೀ ನರೇಂದ್ರ ಮೋದಿ ಅವರಿಂದ “ಮದರ್ ಅವೇಟ್ಸ್” ಮತ್ತು “ಯುಗಾವತಾರ” ಕೃತಿಗಳ ಬಿಡುಗಡೆ",
  "Dignitaries on the dais at Prashanti Kutiram": "ಪ್ರಶಾಂತಿ ಕುಟೀರಂನ ವೇದಿಕೆಯಲ್ಲಿ ಗಣ್ಯರು",
  "Felicitation with the traditional peta and shawl": "ಸಾಂಪ್ರದಾಯಿಕ ಪೇಟ ಮತ್ತು ಶಾಲಿನೊಂದಿಗೆ ಸನ್ಮಾನ",
  "A gesture of gratitude at Prashanti Kutiram": "ಪ್ರಶಾಂತಿ ಕುಟೀರಂನಲ್ಲಿ ಕೃತಜ್ಞತೆಯ ನಮನ",
  "Swami Vivekananda memento presented on the Golden Jubilee": "ಸುವರ್ಣ ಮಹೋತ್ಸವದಂದು ಸ್ವಾಮಿ ವಿವೇಕಾನಂದರ ಸ್ಮರಣಿಕೆ ಪ್ರದಾನ",
  "Warm greetings with the S-VYASA leadership": "ಎಸ್-ವ್ಯಾಸ ನಾಯಕತ್ವದೊಂದಿಗೆ ಆತ್ಮೀಯ ಶುಭಾಶಯ ವಿನಿಮಯ",
  "S-VYASA memento presented to the Hon'ble Prime Minister": "ಮಾನ್ಯ ಪ್ರಧಾನ ಮಂತ್ರಿಗಳಿಗೆ ಎಸ್-ವ್ಯಾಸ ಸ್ಮರಣಿಕೆ ಪ್ರದಾನ",
  "Floral tribute on the birth centenary of Mananeeya H. V. Sheshadri Ji": "ಮಾನನೀಯ ಎಚ್. ವಿ. ಶೇಷಾದ್ರಿ ಜೀ ಅವರ ಜನ್ಮ ಶತಮಾನೋತ್ಸವದಂದು ಪುಷ್ಪನಮನ",
};

const hi: Dict = {
  "hero.region": "एस-व्यास में आपका स्वागत है",
  "hero.identity": "डीम्ड विश्वविद्यालय · बेंगलुरु",
  "hero.tagline1": "प्राचीन ज्ञान",
  "hero.tagline2": "आधुनिक विज्ञान",
  "hero.tagline3": "वैश्विक परिवर्तन",
  "hero.videoEyebrow": "एस-व्यास में जीवन",
  "hero.videoCaption": "प्रशांति कुटीरम और ग्लोबल सिटी परिसर",
  "hero.apply": "प्रवेश के लिए आवेदन करें",
  "hero.finder": "अपना पाठ्यक्रम खोजें",
  "hero.naac": "NAAC 'A+' ग्रेड",
  "hero.ugc": "UGC मान्यता प्राप्त",

  "header.search": "वेबसाइट में खोजें",
  "header.menu": "मेनू खोलें",
  "header.close": "मेनू बंद करें",
  "header.language": "भाषा बदलें",
  "header.quickLinks": "त्वरित लिंक",
  "CONTACT US": "संपर्क करें",

  Home: "मुखपृष्ठ",
  "About Us": "हमारे बारे में",
  Academics: "शैक्षणिक",
  Divisions: "प्रभाग",
  Research: "अनुसंधान",
  "Important Links": "महत्वपूर्ण लिंक",
  Guests: "अतिथि",
  Alumni: "पूर्व छात्र",
  Admission: "प्रवेश",
  "Prashanthi Campus": "प्रशांति परिसर",
  "Global City Campus": "ग्लोबल सिटी परिसर",
  "Life@S-Vyasa": "एस-व्यास में जीवन",
  "International Affairs": "अंतरराष्ट्रीय मामले",
  "News & Events": "समाचार और कार्यक्रम",
  "Contact Us": "संपर्क करें",
  Events: "कार्यक्रम",
  Gallery: "चित्र दीर्घा",
  Careers: "करियर",
  Library: "पुस्तकालय",
  Exam: "परीक्षा",
  IQAC: "IQAC",
  International: "अंतरराष्ट्रीय",
  "Edtech Partners": "एडटेक साझेदार",
  "Mandatory Disclosure": "अनिवार्य प्रकटीकरण",
  IIC: "IIC",
  "Training Programs": "प्रशिक्षण कार्यक्रम",
  "360° Tour": "360° टूर",

  "news.title": "समाचार और कार्यक्रम",
  "news.tab.news": "समाचार",
  "news.tab.events": "कार्यक्रम",

  "pm.eyebrow": "ऐतिहासिक यात्रा · 13 नवंबर 2026",
  "pm.title": "जब राष्ट्र के नेता प्रशांति कुटीरम पधारे",
  "pm.lead":
    "माननीय प्रधानमंत्री श्री नरेंद्र मोदी ने प्रशांति कुटीरम पधारकर एस-व्यास के स्वर्ण जयंती समारोह का उद्घाटन किया — योग, विज्ञान और सेवा के पचास वर्ष।",
  "pm.body":
    "उन्होंने एच. वी. शेषाद्रि साहित्य श्रृंखला का विमोचन किया, पारंपरिक मैसूरु पेटा से सम्मानित हुए और माननीय एच. वी. शेषाद्रि जी की जन्म शताब्दी पर पुष्पांजलि अर्पित की — एक ऐसा दिन जो पीढ़ियों तक याद रहेगा।",
  "pm.chip1": "स्वर्ण जयंती उद्घाटन",
  "pm.chip2": "साहित्य श्रृंखला का विमोचन",
  "pm.chip3": "प्रशांति कुटीरम के 50 वर्ष",
  "pm.photos": "चित्र",
  "pm.hint": "पलों को निहारें · किसी भी चित्र को पूर्ण स्क्रीन में देखने के लिए टैप करें",
  "pm.story": "पूरी खबर पढ़ें",
  "pm.watch": "संबोधन देखें",
  "events.jubileeEyebrow": "कार्यक्रम की झलकियाँ",
  "events.jubileeTitle": "प्रशांति कुटीरम की स्वर्ण जयंती",

  "lang.title": "भाषा",

  // Hero and PM-visit photo captions (src/data/eventPhotos.ts)
  "Golden Jubilee of Prashanti Kutiram · 13 November 2026": "प्रशांति कुटीरम की स्वर्ण जयंती · 13 नवंबर 2026",
  "Release of the H. V. Sheshadri Literature Series": "एच. वी. शेषाद्रि साहित्य श्रृंखला का विमोचन",
  "Hon'ble Prime Minister Shri Narendra Modi releases “Mother Awaits” and “Yugavatara”": "माननीय प्रधानमंत्री श्री नरेंद्र मोदी द्वारा “मदर अवेट्स” और “युगावतार” का विमोचन",
  "Dignitaries on the dais at Prashanti Kutiram": "प्रशांति कुटीरम के मंच पर गणमान्य अतिथि",
  "Felicitation with the traditional peta and shawl": "पारंपरिक पेटा और शॉल से सम्मान",
  "A gesture of gratitude at Prashanti Kutiram": "प्रशांति कुटीरम में कृतज्ञता का भाव",
  "Swami Vivekananda memento presented on the Golden Jubilee": "स्वर्ण जयंती पर स्वामी विवेकानंद स्मृति-चिह्न भेंट",
  "Warm greetings with the S-VYASA leadership": "एस-व्यास नेतृत्व के साथ आत्मीय अभिवादन",
  "S-VYASA memento presented to the Hon'ble Prime Minister": "माननीय प्रधानमंत्री को एस-व्यास स्मृति-चिह्न भेंट",
  "Floral tribute on the birth centenary of Mananeeya H. V. Sheshadri Ji": "माननीय एच. वी. शेषाद्रि जी की जन्म शताब्दी पर पुष्पांजलि",
};

export const dictionaries: Record<Lang, Dict> = { en, kn, hi };

/** Lets other modules (e.g. the programme finder) add their own strings. */
export const extendDictionaries = (extra: Record<Lang, Dict>) => {
  (Object.keys(extra) as Lang[]).forEach((l) => Object.assign(dictionaries[l], extra[l]));
};
