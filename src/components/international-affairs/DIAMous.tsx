import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Search, ExternalLink, Handshake } from "lucide-react";
import { internationalMous, mouCountries } from "./diaData";
import { revealViewport, useSideReveal } from "@/components/motion/SideReveal";

const INITIAL_ROWS = 12;

/** All international MoUs, searchable and filterable by country, each linking to its signed PDF. */
const DIAMous = () => {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const reveal = useSideReveal();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return internationalMous
      .map((mou, i) => ({ ...mou, no: i + 1 }))
      .filter((m) => (!country || m.country === country) && (!q || `${m.partner} ${m.country}`.toLowerCase().includes(q)));
  }, [query, country]);

  const filtering = !!query.trim() || !!country;
  const rows = showAll || filtering ? filtered : filtered.slice(0, INITIAL_ROWS);

  return (
    <section id="mous" className="scroll-mt-6 py-16 md:py-20 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold">Partnerships & MoUs</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-display text-navy">
            {internationalMous.length} international MoUs across {mouCountries.filter((c) => c.country !== "International").length} countries
          </h2>
          <div className="w-16 h-1 bg-gold rounded-full mx-auto my-4" />
          <p className="text-muted-foreground">
            Universities, hospitals, research institutes and yoga organisations that S-VYASA has signed agreements with.
            Open any agreement to read the signed document.
          </p>
        </motion.div>

        {/* Search + country filters */}
        <div className="mx-auto max-w-5xl">
          <label className="relative block">
            <span className="sr-only">Search partners</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by partner or country…"
              className="w-full rounded-full border border-border bg-white py-3.5 pl-12 pr-5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </label>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:justify-center md:overflow-visible" role="group" aria-label="Filter by country">
            {[{ country: null as string | null, count: internationalMous.length }, ...mouCountries].map((c) => {
              const selected = country === c.country;
              return (
                <button
                  key={c.country ?? "all"}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCountry(c.country)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? "border-navy bg-navy text-white"
                      : "border-border bg-white text-navy hover:border-gold hover:bg-gold/10"
                  }`}
                >
                  {c.country ?? "All"} <span className={selected ? "text-gold" : "text-muted-foreground"}>{c.count}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-center text-sm text-muted-foreground" aria-live="polite">
            Showing {rows.length} of {filtered.length} {filtering ? "matching " : ""}MoUs
          </p>

          {/* List */}
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            <AnimatePresence>
              {rows.map((m, i) => (
                // Left column slides in from the left, right column from the right.
                <motion.li
                  key={m.no}
                  layout
                  data-testid="dia-mou"
                  variants={reveal.card(i, { stagger: 0.05 })}
                  initial="hidden"
                  whileInView="visible"
                  viewport={revealViewport}
                  exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
                  className="group flex gap-4 rounded-2xl border border-border bg-white p-4 md:p-5 shadow-sm hover:shadow-lg hover:border-gold/60 transition-[box-shadow,border-color]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy font-display text-sm text-gold">
                    {String(m.no).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-navy leading-snug">{m.partner}</h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-medium text-primary">{m.country}</span>
                      {m.year && <span className="text-muted-foreground">Signed {m.year}</span>}
                    </div>
                    <a
                      href={m.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                      <FileText className="h-4 w-4" aria-hidden />
                      View MoU (PDF)
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden />
                      <span className="sr-only">: {m.partner}</span>
                    </a>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>

          {filtered.length === 0 && (
            <div className="mt-8 flex flex-col items-center gap-2 text-center text-muted-foreground">
              <Handshake className="h-8 w-8" aria-hidden />
              No partners match “{query}”.
            </div>
          )}

          {!filtering && !showAll && filtered.length > INITIAL_ROWS && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white shadow-lg hover:bg-navy/90 transition-colors"
              >
                Show all {internationalMous.length} MoUs
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DIAMous;
