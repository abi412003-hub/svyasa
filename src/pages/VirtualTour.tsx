import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X, LocateFixed, MapPinOff, SearchX } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Breadcrumb from "@/components/Breadcrumb";
import "@/components/virtual-tour/vtI18n";
import svyasaLogo from "@/assets/svyasa-logo.svg";
import Icon360 from "@/components/virtual-tour/Icon360";
import TourViewer, { type ViewerMode } from "@/components/virtual-tour/TourViewer";
import { distanceKm, virtualTours, type VirtualTour } from "@/data/virtualTours";
import { useT, useTx } from "@/i18n/LanguageProvider";

type Pos = { lat: number; lng: number };
type LocState = "idle" | "asking" | "granted" | "denied" | "unsupported";
const RADII = ["5", "10", "20", "50"] as const;
const GROUPS = ["all", "bengaluru", "others"] as const;

const VirtualTourPage = () => {
  const t = useT();
  const tx = useTx();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("all");
  const [radius, setRadius] = useState<string>("");
  const [sort, setSort] = useState<"default" | "az" | "near">("default");
  const [pos, setPos] = useState<Pos | null>(null);
  const [loc, setLoc] = useState<LocState>("idle");
  const [viewer, setViewer] = useState<{ tour: VirtualTour; mode: ViewerMode } | null>(null);

  useEffect(() => {
    document.title = `${t("vt.title")} | S-VYASA`;
  }, [t]);

  const locate = useCallback(() => {
    if (!("geolocation" in navigator)) {
      setLoc("unsupported");
      return;
    }
    setLoc("asking");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPos({ lat: p.coords.latitude, lng: p.coords.longitude });
        setLoc("granted");
        setSort((s) => (s === "default" ? "near" : s));
      },
      () => setLoc("denied"),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 10 * 60 * 1000 },
    );
  }, []);

  // Distances appear automatically: location is requested as soon as the tours open.
  useEffect(() => {
    locate();
  }, [locate]);

  // Deep link: /virtual-tour?tour=prashanti-kutiram opens that tour's start card.
  useEffect(() => {
    const id = params.get("tour");
    const found = virtualTours.find((v) => v.id === id);
    if (found) setViewer({ tour: found, mode: "tour" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openViewer = (tour: VirtualTour, mode: ViewerMode) => {
    setViewer({ tour, mode });
    setParams((p) => {
      const n = new URLSearchParams(p);
      n.set("tour", tour.id);
      return n;
    }, { replace: true });
  };
  const closeViewer = useCallback(() => {
    setViewer(null);
    setParams((p) => {
      const n = new URLSearchParams(p);
      n.delete("tour");
      return n;
    }, { replace: true });
  }, [setParams]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = virtualTours
      .map((v) => ({ ...v, distance: pos ? distanceKm(pos.lat, pos.lng, v.lat, v.lng) : null }))
      .filter((v) => group === "all" || v.group === group)
      .filter((v) => !q || `${v.state} ${v.city} ${v.area} ${v.place}`.toLowerCase().includes(q));
    if (radius && pos && radius !== "50") list = list.filter((v) => (v.distance ?? Infinity) < Number(radius));
    if (sort === "az") list = [...list].sort((a, b) => a.area.localeCompare(b.area) || a.city.localeCompare(b.city));
    if (sort === "near" && pos) list = [...list].sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
    return list;
  }, [query, group, radius, sort, pos]);

  const onRadius = (value: string) => {
    setRadius(value);
    if (!pos) locate();
  };

  return (
    <Layout>
      {/* Header, as on the original tour list */}
      <section className="border-b border-border bg-white">
        <div className="container mx-auto flex flex-col items-center px-4 py-8 text-center md:py-10">
          <img src={svyasaLogo} alt="S-VYASA" width={300} height={63} className="h-16 w-auto md:h-20" />
          <h1 className="mt-4 font-heading text-3xl font-bold text-primary md:text-4xl">{tx("vt.title")}</h1>
          <p className="mt-1 text-base text-primary md:text-lg">{tx("vt.subtitle")}</p>
        </div>
      </section>

      <Breadcrumb items={[{ label: t("vt.title") }]} />

      <section className="min-h-[60vh] bg-[#f5f5f5] pb-20 pt-6">
        <div className="container mx-auto px-4">
          {/* Controls */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">{t("vt.search")}</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("vt.search")}
                className="w-full rounded-full bg-[#ebebeb] py-3 pl-6 pr-12 text-sm outline-none ring-primary/40 placeholder:text-xs placeholder:uppercase placeholder:tracking-wide focus:ring-2"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t("vt.clear")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-black/5"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              ) : (
                <Search className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground" aria-hidden />
              )}
            </label>

            <div className="flex flex-wrap gap-3 lg:ml-auto">
              <button
                type="button"
                onClick={locate}
                aria-pressed={loc === "granted"}
                className="inline-flex items-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
              >
                <LocateFixed className={`h-4 w-4 ${loc === "asking" ? "animate-pulse" : ""}`} aria-hidden />
                {tx("vt.current")}
              </button>
              <label>
                <span className="sr-only">{t("vt.radius")}</span>
                <select
                  value={radius}
                  onChange={(e) => onRadius(e.target.value)}
                  className="h-full min-w-[9rem] bg-[#e4e4e4] px-4 py-3 text-sm"
                >
                  <option value="" disabled>
                    {t("vt.radius")}
                  </option>
                  {RADII.map((r) => (
                    <option key={r} value={r}>
                      {r === "50" ? "50+ Km" : `${r} Km`}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="sr-only">{t("vt.sort")}</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="h-full min-w-[9rem] bg-[#e4e4e4] px-4 py-3 text-sm"
                >
                  <option value="default">{t("vt.sort")}</option>
                  <option value="az">A-Z</option>
                  <option value="near" disabled={!pos}>
                    {t("vt.nearest")}
                  </option>
                </select>
              </label>
            </div>
          </div>

          {/* Location tabs */}
          <div role="tablist" aria-label={t("vt.places")} className="mt-5 flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <button
                key={g}
                role="tab"
                type="button"
                aria-selected={group === g}
                onClick={() => setGroup(g)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  group === g ? "bg-primary text-white" : "bg-white text-foreground hover:text-primary"
                }`}
              >
                {tx(`vt.group.${g}`)}
              </button>
            ))}
          </div>

          {(loc === "denied" || loc === "unsupported") && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900" role="status">
              <MapPinOff className="h-4 w-4" aria-hidden />
              {tx(loc === "denied" ? "vt.denied" : "vt.unsupported")}
            </p>
          )}

          {/* Cards */}
          {items.length === 0 ? (
            <div className="flex flex-col items-center py-20 text-center">
              <SearchX className="h-14 w-14 text-muted-foreground/50" aria-hidden />
              <h2 className="mt-4 text-2xl font-semibold">{tx("vt.empty.title")}</h2>
              <p className="mt-1 text-muted-foreground">{tx("vt.empty.text")}</p>
            </div>
          ) : (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((v) => (
                <li key={v.id}>
                  <article className="flex h-full flex-col rounded-xl border-2 border-[#d6d6d6] bg-[#efefef] p-6 shadow-sm transition-shadow hover:shadow-lg">
                    <header className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-sans text-2xl font-bold uppercase leading-tight text-primary">{v.area}</h2>
                        {v.distance != null && (
                          <p className="text-lg font-medium text-primary">({v.distance.toFixed(2)} km)</p>
                        )}
                        <p className="text-lg font-medium text-primary">{v.city}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{v.place}</p>
                      </div>
                      <img src={svyasaLogo} alt="" aria-hidden className="h-12 w-auto max-w-[110px] object-contain" />
                    </header>
                    <button
                      type="button"
                      onClick={() => openViewer(v, "tour")}
                      aria-label={`${t("vt.webTour")}: ${v.place}`}
                      className="group my-6 flex flex-1 items-center justify-center"
                    >
                      <Icon360 className="h-32 w-56 text-[hsl(var(--saffron))] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-4deg]" />
                    </button>
                    <footer className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openViewer(v, "google")}
                        className="rounded-md border-2 border-primary/70 px-4 py-1.5 text-lg text-primary transition-colors hover:bg-primary hover:text-white"
                      >
                        Google
                      </button>
                      <button
                        type="button"
                        onClick={() => openViewer(v, "tour")}
                        className="rounded-md border-2 border-primary/70 px-4 py-1.5 text-lg text-primary transition-colors hover:bg-primary hover:text-white"
                      >
                        {tx("vt.webTour")}
                      </button>
                    </footer>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <TourViewer tour={viewer?.tour ?? null} initialMode={viewer?.mode} onClose={closeViewer} />
    </Layout>
  );
};

export default VirtualTourPage;
