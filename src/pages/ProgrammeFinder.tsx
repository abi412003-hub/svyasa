import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Sparkles, SlidersHorizontal, Phone, X, Scale } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Breadcrumb from "@/components/Breadcrumb";
import "@/components/programme-finder/finderI18n";
import GuidedMatch from "@/components/programme-finder/GuidedMatch";
import ProgrammeCard from "@/components/programme-finder/ProgrammeCard";
import ProgrammeDetail from "@/components/programme-finder/ProgrammeDetail";
import CompareDialog from "@/components/programme-finder/CompareDialog";
import {
  annualFee,
  finderProgrammes,
  scoreProgrammes,
  isEligible,
  type Campus,
  type Interest,
  type Level,
  type MatchInput,
} from "@/data/programmeFinder";
import { useT, useTx } from "@/i18n/LanguageProvider";

const LEVELS: Level[] = ["undergraduate", "postgraduate", "phd", "distance", "certificate"];
const CAMPUSES: Campus[] = ["global", "prashanti"];
const AREAS: Interest[] = ["tech", "business", "yoga", "health", "psychology", "science", "research"];
type Sort = "relevance" | "feeLow" | "name";

const FilterChips = <T extends string>({
  label,
  options,
  value,
  onChange,
  render,
}: {
  label: string;
  options: T[];
  value: T | null;
  onChange: (v: T | null) => void;
  render: (v: T) => string;
}) => {
  const t = useT();
  const tx = useTx();
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      {[null, ...options].map((o) => (
        <button
          key={o ?? "all"}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
            value === o ? "border-navy bg-navy text-white" : "border-border bg-card hover:border-navy"
          }`}
        >
          {o ? render(o) : t("pf.filter.all")}
        </button>
      ))}
    </div>
  );
};

const ProgrammeFinder = () => {
  const t = useT();
  const tx = useTx();
  const [params, setParams] = useSearchParams();
  const mode = params.get("view") === "explore" ? "explore" : "guided";
  const [answers, setAnswers] = useState<MatchInput>({});
  const [matched, setMatched] = useState(false);
  const [openId, setOpenId] = useState<string | null>(params.get("p"));
  const [compareOpen, setCompareOpen] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const compareIds = useMemo(() => (params.get("cmp") ?? "").split(",").filter(Boolean).slice(0, 3), [params]);
  const q = params.get("q") ?? "";
  const level = (params.get("level") as Level | null) ?? null;
  const campus = (params.get("campus") as Campus | null) ?? null;
  const area = (params.get("area") as Interest | null) ?? null;
  const sort = (params.get("sort") as Sort | null) ?? "relevance";

  const setParam = (key: string, value: string | null) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  };

  useEffect(() => {
    document.title = `${t("pf.eyebrow")} | S-VYASA`;
  }, [t]);

  const toggleCompare = (id: string) => {
    const next = compareIds.includes(id) ? compareIds.filter((x) => x !== id) : [...compareIds, id].slice(0, 3);
    setParam("cmp", next.join(",") || null);
  };

  // Guided results
  const scored = useMemo(() => (matched ? scoreProgrammes(answers) : []), [matched, answers]);
  const topScore = scored[0]?.score ?? 1;
  const guidedResults = useMemo(
    () => scored.filter((s) => s.eligible !== false && s.score > 20).slice(0, 9),
    [scored],
  );

  // Explore results
  const exploreResults = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = finderProgrammes.filter(
      (p) =>
        (!level || p.level === level) &&
        (!campus || p.campus === campus) &&
        (!area || p.interests.includes(area)) &&
        (!needle ||
          `${p.name} ${p.course} ${p.discipline} ${p.careers.map((c) => c.title).join(" ")}`.toLowerCase().includes(needle)),
    );
    if (sort === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "feeLow")
      return [...list].sort((a, b) => (annualFee(a) ?? Number.MAX_SAFE_INTEGER) - (annualFee(b) ?? Number.MAX_SAFE_INTEGER));
    return list;
  }, [q, level, campus, area, sort]);

  const open = finderProgrammes.find((p) => p.id === openId) ?? null;
  const compareItems = compareIds.map((id) => finderProgrammes.find((p) => p.id === id)).filter(Boolean) as typeof finderProgrammes;
  const filtersActive = !!(q || level || campus || area);

  const cardProps = (id: string) => ({
    comparing: compareIds.includes(id),
    compareDisabled: compareIds.length >= 3,
    onToggleCompare: () => toggleCompare(id),
    onOpen: () => setOpenId(id),
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-[#3a1d2e] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="container relative mx-auto px-4 py-12 md:py-16">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> {tx("pf.eyebrow")}
          </p>
          <h1 className="max-w-3xl font-heading text-3xl font-bold leading-tight md:text-5xl">{tx("pf.title")}</h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 md:text-lg">{tx("pf.subtitle")}</p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="sr-only">{tx("pf.stat.programmes")}</dt>
              <dd className="font-heading text-3xl font-bold text-gold-light">{finderProgrammes.length}</dd>
              <dd className="text-sm text-white/70">{tx("pf.stat.programmes")}</dd>
            </div>
            <div>
              <dt className="sr-only">{tx("pf.stat.campuses")}</dt>
              <dd className="font-heading text-3xl font-bold text-gold-light">2</dd>
              <dd className="text-sm text-white/70">{tx("pf.stat.campuses")}</dd>
            </div>
            <div>
              <dt className="sr-only">{tx("pf.stat.levels")}</dt>
              <dd className="font-heading text-3xl font-bold text-gold-light">5</dd>
              <dd className="text-sm text-white/70">{tx("pf.stat.levels")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="border-b border-border bg-white">
        <div className="container mx-auto px-4 py-3">
          <Breadcrumb items={[{ label: t("Home"), href: "/" }, { label: t("Admission"), href: "/admissions" }, { label: t("pf.eyebrow") }]} />
        </div>
      </div>

      <section className="bg-cream pb-28 pt-8 md:pt-10">
        <div className="container mx-auto px-4">
          {/* Mode switch */}
          <div role="tablist" aria-label={t("pf.eyebrow")} className="mx-auto mb-8 flex w-fit rounded-full bg-muted p-1">
            {(["guided", "explore"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                type="button"
                onClick={() => setParam("view", m === "explore" ? "explore" : null)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  mode === m ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m === "guided" ? <Sparkles className="h-4 w-4" aria-hidden /> : <SlidersHorizontal className="h-4 w-4" aria-hidden />}
                {tx(`pf.tab.${m}`)}
              </button>
            ))}
          </div>

          {mode === "guided" ? (
            <div className="mx-auto max-w-5xl">
              <GuidedMatch
                value={answers}
                onChange={setAnswers}
                done={matched}
                onDone={() => {
                  setMatched(true);
                  requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
                }}
                onReset={() => {
                  setAnswers({});
                  setMatched(false);
                }}
              />
              {matched && (
                <div ref={resultsRef} className="scroll-mt-28 pt-8">
                  <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">{tx("pf.results.title")}</h2>
                  <p className="mb-5 mt-1 text-sm text-muted-foreground" aria-live="polite">
                    {guidedResults.length} {tx("pf.results.count")}
                  </p>
                  {guidedResults.length === 0 ? (
                    <p className="rounded-2xl bg-card p-6 text-center text-muted-foreground">{tx("pf.results.none")}</p>
                  ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {guidedResults.map((s) => (
                        <ProgrammeCard
                          key={s.programme.id}
                          programme={s.programme}
                          eligible={s.eligible}
                          matchPercent={Math.max(35, Math.min(99, Math.round((s.score / topScore) * 98)))}
                          reasons={s.reasons}
                          {...cardProps(s.programme.id)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="mb-6 space-y-4 rounded-2xl border border-border bg-card p-4 md:p-5">
                <label className="relative block">
                  <span className="sr-only">{tx("pf.search")}</span>
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
                  <input
                    type="search"
                    value={q}
                    onChange={(e) => setParam("q", e.target.value || null)}
                    placeholder={t("pf.search")}
                    className="w-full rounded-full border border-border bg-background py-3 pl-12 pr-4 text-sm outline-none transition-shadow focus:border-primary focus:ring-2 focus:ring-primary/30"
                  />
                </label>
                <FilterChips label={t("pf.filter.level")} options={LEVELS} value={level} onChange={(v) => setParam("level", v)} render={(v) => t(`level.${v}`)} />
                <FilterChips label={t("pf.filter.campus")} options={CAMPUSES} value={campus} onChange={(v) => setParam("campus", v)} render={(v) => t(`campus.${v}`)} />
                <FilterChips label={t("pf.filter.interest")} options={AREAS} value={area} onChange={(v) => setParam("area", v)} render={(v) => t(`pf.int.${v}`)} />
              </div>

              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground" aria-live="polite">
                  <strong className="text-navy">{exploreResults.length}</strong> {tx("pf.found")}
                  {filtersActive && (
                    <button
                      type="button"
                      onClick={() => setParams(new URLSearchParams({ view: "explore" }), { replace: true })}
                      className="ml-3 inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden /> {tx("pf.clear")}
                    </button>
                  )}
                </p>
                <label className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">{tx("pf.sort")}</span>
                  <select
                    value={sort}
                    onChange={(e) => setParam("sort", e.target.value === "relevance" ? null : e.target.value)}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-sm"
                  >
                    <option value="relevance">{tx("pf.sort.relevance")}</option>
                    <option value="feeLow">{tx("pf.sort.feeLow")}</option>
                    <option value="name">{tx("pf.sort.name")}</option>
                  </select>
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {exploreResults.map((p) => (
                  <ProgrammeCard
                    key={p.id}
                    programme={p}
                    eligible={answers.qualification ? isEligible(p, answers.qualification, answers.stream) : undefined}
                    {...cardProps(p.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Help */}
          <aside className="mx-auto mt-12 flex max-w-5xl flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-white md:flex-row md:items-center">
            <div>
              <p className="font-heading text-xl font-semibold">{tx("pf.help.title")}</p>
              <p className="text-sm text-white/75">{tx("pf.help.text")}</p>
            </div>
            <a href="tel:+919070907066" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
              <Phone className="h-4 w-4" aria-hidden /> {tx("pf.help.call")}
            </a>
          </aside>
        </div>
      </section>

      {/* Compare tray */}
      {compareItems.length > 0 && (
        <div className="fixed inset-x-0 bottom-16 z-40 px-3 md:bottom-6">
          <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-border bg-card/95 p-3 shadow-2xl backdrop-blur">
            <Scale className="hidden h-5 w-5 shrink-0 text-primary sm:block" aria-hidden />
            <ul className="flex min-w-0 flex-1 gap-2 overflow-x-auto">
              {compareItems.map((p) => (
                <li key={p.id} className="flex shrink-0 items-center gap-1 rounded-full bg-muted py-1 pl-3 pr-1 text-xs">
                  <span className="max-w-[10rem] truncate">{p.name}</span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(p.id)}
                    aria-label={`${t("pf.remove")}: ${p.name}`}
                    className="rounded-full p-1 hover:bg-background"
                  >
                    <X className="h-3 w-3" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              disabled={compareItems.length < 2}
              className="shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground disabled:opacity-50"
            >
              {tx("pf.compareNow")} ({compareItems.length})
            </button>
          </div>
        </div>
      )}

      <ProgrammeDetail programme={open} onClose={() => setOpenId(null)} />
      <CompareDialog open={compareOpen && compareItems.length > 0} onOpenChange={setCompareOpen} items={compareItems} onRemove={toggleCompare} />
    </Layout>
  );
};

export default ProgrammeFinder;
