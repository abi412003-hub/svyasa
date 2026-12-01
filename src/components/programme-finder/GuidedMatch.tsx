import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Trees,
  Laptop,
  Sparkles,
  Cpu,
  Briefcase,
  Flower2,
  HeartPulse,
  Brain,
  FlaskConical,
  Microscope,
  RotateCcw,
} from "lucide-react";
import type { Interest, MatchInput, Qualification } from "@/data/programmeFinder";
import { useT, useTx } from "@/i18n/LanguageProvider";

const QUALS: Qualification[] = ["12th", "diploma", "bachelors", "masters", "medical", "any"];
const STREAMS = ["pcm", "pcb", "commerce", "arts"] as const;
const INTERESTS: { id: Interest; icon: typeof Cpu }[] = [
  { id: "tech", icon: Cpu },
  { id: "business", icon: Briefcase },
  { id: "yoga", icon: Flower2 },
  { id: "health", icon: HeartPulse },
  { id: "psychology", icon: Brain },
  { id: "science", icon: FlaskConical },
  { id: "research", icon: Microscope },
];
const WHERE = [
  { id: "global", icon: Building2 },
  { id: "prashanti", icon: Trees },
  { id: "distance", icon: Laptop },
  { id: "any", icon: Sparkles },
] as const;
const BUDGETS = [100000, 200000, 300000, 500000, null] as const;

const chip = (active: boolean) =>
  `rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all ${
    active ? "border-primary bg-primary/10 text-navy shadow-sm" : "border-border bg-card hover:border-primary/50"
  }`;

type Props = { value: MatchInput; onChange: (v: MatchInput) => void; onDone: () => void; onReset: () => void; done: boolean };

const GuidedMatch = ({ value, onChange, onDone, onReset, done }: Props) => {
  const t = useT();
  const tx = useTx();
  const [step, setStep] = useState(0);
  const total = 4;
  const canNext = [!!value.qualification, (value.interests?.length ?? 0) > 0, !!value.campus || !!value.mode, true][step];

  const where =
    value.mode === "distance" ? "distance" : value.campus && value.campus !== "any" ? value.campus : value.campus === "any" ? "any" : undefined;

  if (done) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
        <ul className="flex flex-wrap gap-2 text-xs">
          {value.qualification && <li className="rounded-full bg-muted px-3 py-1">{tx(`pf.q1.${value.qualification}`)}</li>}
          {value.interests?.map((i) => (
            <li key={i} className="rounded-full bg-muted px-3 py-1">
              {tx(`pf.int.${i}`)}
            </li>
          ))}
          {where && <li className="rounded-full bg-muted px-3 py-1">{tx(`pf.where.${where}`)}</li>}
          <li className="rounded-full bg-muted px-3 py-1">
            {value.budget ? `${t("pf.budget.upto")} ₹${(value.budget / 100000).toLocaleString("en-IN")}L` : t("pf.budget.any")}
          </li>
        </ul>
        <button
          type="button"
          onClick={() => {
            setStep(0);
            onReset();
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <RotateCcw className="h-4 w-4" aria-hidden /> {tx("pf.restart")}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-lg md:p-8">
      {/* Progress */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
          {tx("pf.step")} {step + 1} {tx("pf.of")} {total}
        </span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%` }} />
        </div>
      </div>

      <fieldset key={step} className="animate-fade-up-tagline">
        {step === 0 && (
          <>
            <legend className="mb-4 font-heading text-xl font-semibold text-navy md:text-2xl">{tx("pf.q1")}</legend>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {QUALS.map((q) => (
                <button
                  key={q}
                  type="button"
                  aria-pressed={value.qualification === q}
                  onClick={() => onChange({ ...value, qualification: q, stream: q === "12th" ? value.stream : undefined })}
                  className={chip(value.qualification === q)}
                >
                  {tx(`pf.q1.${q}`)}
                </button>
              ))}
            </div>
            {value.qualification === "12th" && (
              <div className="mt-5">
                <p className="mb-2 text-sm font-semibold text-navy">{tx("pf.q1b")}</p>
                <div className="flex flex-wrap gap-2">
                  {STREAMS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={value.stream === s}
                      onClick={() => onChange({ ...value, stream: s })}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        value.stream === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"
                      }`}
                    >
                      {tx(`pf.stream.${s}`)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <legend className="mb-4 font-heading text-xl font-semibold text-navy md:text-2xl">{tx("pf.q2")}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {INTERESTS.map(({ id, icon: Icon }) => {
                const on = value.interests?.includes(id) ?? false;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() =>
                      onChange({
                        ...value,
                        interests: on ? value.interests?.filter((x) => x !== id) : [...(value.interests ?? []), id],
                      })
                    }
                    className={`${chip(on)} flex flex-col items-start gap-2`}
                  >
                    <Icon className={`h-6 w-6 ${on ? "text-primary" : "text-navy/60"}`} aria-hidden />
                    {tx(`pf.int.${id}`)}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <legend className="mb-4 font-heading text-xl font-semibold text-navy md:text-2xl">{tx("pf.q3")}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {WHERE.map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={where === id}
                  onClick={() =>
                    onChange({
                      ...value,
                      campus: id === "distance" ? "prashanti" : id,
                      mode: id === "distance" ? "distance" : id === "any" ? "any" : "campus",
                    })
                  }
                  className={`${chip(where === id)} flex items-start gap-3`}
                >
                  <Icon className={`mt-0.5 h-6 w-6 shrink-0 ${where === id ? "text-primary" : "text-navy/60"}`} aria-hidden />
                  <span>
                    <span className="block font-semibold">{tx(`pf.where.${id}`)}</span>
                    <span className="block text-xs text-muted-foreground">{tx(`pf.where.${id}.d`)}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <legend className="mb-4 font-heading text-xl font-semibold text-navy md:text-2xl">{tx("pf.q4")}</legend>
            <div className="flex flex-wrap gap-3">
              {BUDGETS.map((b) => {
                const on = (value.budget ?? null) === b;
                return (
                  <button key={String(b)} type="button" aria-pressed={on} onClick={() => onChange({ ...value, budget: b })} className={chip(on)}>
                    {b ? `${t("pf.budget.upto")} ₹${(b / 100000).toLocaleString("en-IN")} L` : t("pf.budget.any")}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </fieldset>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-navy transition-opacity disabled:opacity-0"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> {tx("pf.back")}
        </button>
        {step < total - 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            disabled={!canNext}
            className="inline-flex items-center gap-1.5 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-40"
          >
            {tx("pf.next")} <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        ) : (
          <button
            type="button"
            onClick={onDone}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow-saffron"
          >
            <Sparkles className="h-4 w-4" aria-hidden /> {tx("pf.showMatches")}
          </button>
        )}
      </div>
    </div>
  );
};

export default GuidedMatch;
