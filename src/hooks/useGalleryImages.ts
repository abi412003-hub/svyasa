import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { GalleryCategory, GalleryPhoto } from "@/components/gallery/galleryData";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const BUCKET = "site-images";

function getPublicUrl(path: string): string {
  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
}

async function listFolder(prefix: string): Promise<GalleryPhoto[]> {
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .list(prefix, { limit: 200, sortBy: { column: "created_at", order: "desc" } });

  if (error || !data) return [];

  return data
    .filter((f) => f.name && !f.name.endsWith("/"))
    .map((f, i) => ({
      id: `${prefix}-${f.id ?? f.name}`,
      src: getPublicUrl(`${prefix}/${f.name}`),
      category: prefix
        .split("/")
        .pop()!
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      alt: `${prefix} photo ${i + 1}`,
    }));
}

// Folder structure in site-images bucket
const PRASHANTI_FOLDERS = [
  "prashanti/campus",
  "prashanti/annapurna-kitchen",
  "prashanti/cultural",
  "prashanti/sports",
  "prashanti/cardio-lab",
  "prashanti/electro-lab",
  "prashanti/exercise-lab",
  "prashanti/neuro-lab",
  "prashanti/physiology-lab",
  "prashanti/research-lab",
  "prashanti/transport",
  "prashanti/digital-library",
];

const GCC_FOLDERS = [
  "gcc/kannada-rajyotsava",
  "gcc/occupational-therapy-day",
  "gcc/onam",
  "gcc/ganesh-chaturthi",
  "gcc/psychotherapy-day",
  "gcc/deeksharambh-2025",
  "gcc/independence-day",
  "gcc/ibm-hackathon",
  "gcc/codeverse",
  "gcc/lung-cancer-day",
  "gcc/allied-lab",
  "gcc/campus",
  "gcc/classroom",
  "gcc/transportation",
  "gcc/computer-lab",
  "gcc/library",
  "gcc/seminar-hall",
];

// Also check for a flat folder structure (e.g. just "gallery/..." or "campus/...")
const FLAT_FOLDERS: { id: string; label: string; prefix: string }[] = [
  { id: "gallery", label: "Gallery", prefix: "gallery" },
  { id: "campus", label: "Campus", prefix: "campus" },
  { id: "news-events", label: "News & Events", prefix: "news-events" },
  { id: "about", label: "About", prefix: "about" },
  { id: "heroes", label: "Heroes", prefix: "heroes" },
  { id: "misc", label: "Miscellaneous", prefix: "misc" },
];

// Photos uploaded into the wrong storage folder, re-filed into the right
// gallery category. Key = storage path, value = target category id.
// (Only 4 of the photos in prashanti/sports are actually sports.)
const RECLASSIFY: Record<string, string> = {
  "prashanti/sports/1771447364302-va4e77vb9i9.jpg": "campus", // entrance waterfall
  "prashanti/sports/1771447364885-3rav0d0glq7.jpeg": "campus", // classroom
  "prashanti/sports/1771447365455-51wlkewffe6.jpeg": "campus", // physiotherapy corridor
  "prashanti/sports/1771447365848-x8ti888namq.jpeg": "campus", // corridor
  "prashanti/sports/1771447367624-97heo3ic87c.jpeg": "campus", // School of Physiotherapy building
  "prashanti/sports/1771447368184-evu7u4my88f.jpeg": "campus", // office
  "prashanti/sports/1771447369084-0hg3ok42lkm8.jpg": "campus", // aerial view
  "prashanti/sports/1771447369669-hcajrrjd3ir.jpeg": "campus", // reception
  "prashanti/sports/1771447370211-grmkqlz22ps.jpeg": "yoga-sessions", // mass yoga session
};

const CATEGORY_LABELS: Record<string, string> = {
  "yoga-sessions": "Yoga Sessions",
};

const toLabel = (id: string) =>
  CATEGORY_LABELS[id] ?? id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** Move misfiled photos into their RECLASSIFY target, keeping the given category order. */
function applyReclassify(categories: GalleryCategory[], order: string[]): GalleryCategory[] {
  const byId = new Map<string, GalleryCategory>();
  categories.forEach((c) => byId.set(c.id, { ...c, photos: [] }));
  const ensure = (id: string) => {
    if (!byId.has(id)) byId.set(id, { id, label: toLabel(id), photos: [] });
    return byId.get(id)!;
  };
  for (const cat of categories) {
    for (const photo of cat.photos) {
      const path = photo.src.split(`/${BUCKET}/`)[1] ?? "";
      const target = RECLASSIFY[path];
      if (target && target !== cat.id) {
        ensure(target).photos.push({ ...photo, category: toLabel(target) });
      } else {
        byId.get(cat.id)!.photos.push(photo);
      }
    }
  }
  const rank = (id: string) => {
    const i = order.indexOf(id);
    return i === -1 ? order.length : i;
  };
  return [...byId.values()]
    .filter((c) => c.photos.length > 0)
    .sort((a, b) => rank(a.id) - rank(b.id));
}

// Display order for Prashanti categories (folder ids + reclassify-only categories)
const PRASHANTI_ORDER = [
  "campus",
  "annapurna-kitchen",
  "cultural",
  "sports",
  "yoga-sessions",
  "cardio-lab",
  "electro-lab",
  "exercise-lab",
  "neuro-lab",
  "physiology-lab",
  "research-lab",
  "transport",
  "digital-library",
];

async function buildCategories(folders: string[]): Promise<GalleryCategory[]> {
  const results = await Promise.all(
    folders.map(async (prefix) => {
      const photos = await listFolder(prefix);
      const id = prefix.split("/").pop()!;
      const label = id
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      return { id, label, photos };
    })
  );
  return results.filter((cat) => cat.photos.length > 0);
}

async function buildFlatCategories(): Promise<GalleryCategory[]> {
  const results = await Promise.all(
    FLAT_FOLDERS.map(async ({ id, label, prefix }) => {
      const photos = await listFolder(prefix);
      return { id, label, photos };
    })
  );
  return results.filter((cat) => cat.photos.length > 0);
}

export function useGalleryImages() {
  const [prashantiCategories, setPrashantiCategories] = useState<GalleryCategory[]>([]);
  const [globalCityCategories, setGlobalCityCategories] = useState<GalleryCategory[]>([]);
  const [flatCategories, setFlatCategories] = useState<GalleryCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [prashanti, gcc, flat] = await Promise.all([
        buildCategories(PRASHANTI_FOLDERS),
        buildCategories(GCC_FOLDERS),
        buildFlatCategories(),
      ]);
      setPrashantiCategories(applyReclassify(prashanti, PRASHANTI_ORDER));
      setGlobalCityCategories(gcc);
      setFlatCategories(flat);
      setLoading(false);
    };
    load();
  }, []);

  return { prashantiCategories, globalCityCategories, flatCategories, loading };
}
