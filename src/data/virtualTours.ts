import aerial from "@/assets/prashanti-kutiram-aerial.webp";
import cityCentre from "@/assets/campus-2.jpg";
import delhiCentre from "@/assets/campus-3.jpg";

/** S-VYASA 360° virtual tours (one per location). */
export type VirtualTour = {
  id: string;
  /** Card heading, as on the original tour list. */
  area: string;
  place: string;
  city: string;
  state: string;
  group: "bengaluru" | "others";
  lat: number;
  lng: number;
  tourUrl: string;
  /** Google Maps 360° (Street View) link. */
  googleUrl: string;
  /** The Google photosphere behind googleUrl, for the in-page embed. */
  googlePano: { id: string; lat: number; lng: number; heading: number; tilt: number };
  mapUrl: string;
  scenes: number;
  highlights: string[];
  cover: string;
};

/**
 * The 360° player needs the /tour360 proxy in vercel.json. Hosts without it (e.g. the custom
 * domain on Lovable hosting, where /tour360/* is a 404) load the player from the Vercel deployment.
 */
const TOUR_HOST =
  typeof window !== "undefined" && /^(localhost|127\.0\.0\.1)$|\.vercel\.app$/.test(window.location.hostname)
    ? ""
    : "https://svyasa.vercel.app";

export const virtualTours: VirtualTour[] = [
  {
    id: "prashanti-kutiram",
    area: "University",
    place: "Prashanti Kutiram, Jigani",
    city: "Bengaluru",
    state: "Karnataka",
    group: "bengaluru",
    lat: 12.7572532039558,
    lng: 77.6264547846104,
    tourUrl: `${TOUR_HOST}/tour360/player.html?t=Jigani`,
    googleUrl: "https://goo.gl/maps/FWKEwpS8RnnGYujp7",
    googlePano: { id: "AF1QipNGktQvTKbEWqRRyLCLX40iCPDOFIdrywi3HqIu", lat: 12.7577123, lng: 77.626609, heading: 214.95, tilt: 85.88 },
    mapUrl: "https://goo.gl/maps/bGJvp8MP7qvZyew78",
    scenes: 130,
    highlights: [
      "OM Building",
      "Vivekananda Rock",
      "Yoga Vinayaka Temple",
      "Arogyadhama Residency",
      "Naturopathic College",
      "Anveshana Research Lab",
      "Annapurna Dining Hall",
      "H V Sheshadri Bhavan",
      "Gaushala",
      "Helipad",
    ],
    cover: aerial,
  },
  {
    id: "bengaluru-yoga-centre",
    area: "Yoga Centre",
    place: "City Centre, Bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    group: "bengaluru",
    lat: 12.9553237513624,
    lng: 77.5617547289658,
    tourUrl: `${TOUR_HOST}/tour360/player.html?t=CityBranch`,
    googleUrl: "https://goo.gl/maps/JN8u2QRrCm4UsXvL7",
    googlePano: { id: "AF1QipONPQYxArqeTdZIq5AfcbksbFm0bJ-5dynDO_gJ", lat: 12.9488063, lng: 77.5632312, heading: 189.26, tilt: 93.91 },
    mapUrl: "https://goo.gl/maps/bSA5JQBJ3qLFj4Pz5",
    scenes: 23,
    highlights: ["Sarada Yoga Hall", "Gayatri Yoga Hall", "Auditorium", "Library", "Consultation Room", "Meeting Hall"],
    cover: cityCentre,
  },
  {
    id: "new-delhi-yoga-centre",
    area: "Yoga Centre",
    place: "New Delhi",
    city: "New Delhi",
    state: "Delhi",
    group: "others",
    lat: 28.5480437805679,
    lng: 77.2047471153909,
    tourUrl: `${TOUR_HOST}/tour360/player.html?t=Delhi`,
    googleUrl: "https://goo.gl/maps/FZJzw5PYxUk41DAT9",
    googlePano: { id: "AF1QipOqX2FbKPOg_vBBy02aYUyi7FY5mEDp13JYZaxL", lat: 28.5478897, lng: 77.2031247, heading: 3.14, tilt: 85.25 },
    mapUrl: "https://goo.gl/maps/c5JFs3HAjX3z284q9",
    scenes: 25,
    highlights: ["Yoga halls", "Classrooms", "Reception"],
    cover: delhiCentre,
  },
];

/** Great-circle distance in km (haversine). */
export const distanceKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

/**
 * In-page Google 360° view, in the same format as Google Maps' own "Share → Embed a map"
 * (no API key). The photosphere id is wrapped in the small protobuf Google expects.
 */
export const googleEmbedUrl = (t: VirtualTour) => {
  const { id, lat, lng, heading, tilt } = t.googlePano;
  const bytes = [0x08, 0x0a, 0x12, id.length, ...Array.from(id, (c) => c.charCodeAt(0))];
  const panoKey = btoa(String.fromCharCode(...bytes));
  return `https://www.google.com/maps/embed?pb=!4v1700000000000!6m8!1m7!1s${panoKey}!2m2!1d${lat}!2d${lng}!3f${heading}!4f${(tilt - 90).toFixed(2)}!5f0.7820865974627469`;
};
export const googleMapEmbedUrl = (t: VirtualTour) => `https://maps.google.com/maps?q=${t.lat},${t.lng}&z=17&output=embed`;
