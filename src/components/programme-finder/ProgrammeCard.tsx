import { CheckCircle2, AlertCircle, Clock, MapPin, GraduationCap, Plus, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { annualFee, formatINR, type FinderProgramme } from "@/data/programmeFinder";
import { useT, useTx } from "@/i18n/LanguageProvider";

type Props = {
  programme: FinderProgramme;
  eligible?: boolean | null;
  matchPercent?: number;
  reasons?: string[];
  comparing: boolean;
  compareDisabled: boolean;
  onToggleCompare: () => void;
  onOpen: () => void;
};

export const levelTone: Record<FinderProgramme["level"], string> = {
  undergraduate: "bg-sky-50 text-sky-800 ring-sky-200",
  postgraduate: "bg-violet-50 text-violet-800 ring-violet-200",
  phd: "bg-amber-50 text-amber-900 ring-amber-200",
  certificate: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  distance: "bg-rose-50 text-rose-800 ring-rose-200",
};

export const FeeLine = ({ p }: { p: FinderProgramme }) => {
  const t = useT();
  const tx = useTx();
  const fee = annualFee(p);
  if (p.fees.source === "on-request" || fee == null) {
    return <span className="text-sm font-medium text-muted-foreground">{tx("pf.onRequest")}</span>;
  }
  if (p.fees.source === "published-table" && !p.fees.years) {
    return (
      <span className="text-sm">
        <span className="font-semibold text-navy">{formatINR(p.fees.total ?? fee)}</span>{" "}
        <span className="text-muted-foreground">· {tx("pf.total")}</span>
      </span>
    );
  }
  return (
    <span className="text-sm">
      {p.fees.meritPerYear && <span className="text-muted-foreground">{tx("pf.from")} </span>}
      <span className="font-semibold text-navy">{formatINR(fee)}</span>{" "}
      <span className="text-muted-foreground">{tx("pf.perYear")}</span>
    </span>
  );
};

const ProgrammeCard = ({ programme: p, eligible, matchPercent, reasons, comparing, compareDisabled, onToggleCompare, onOpen }: Props) => {
  const t = useT();
  const tx = useTx();
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${levelTone[p.level]}`}>
          {tx(`level.${p.level}`)}
        </span>
        {matchPercent != null && (
          <span className="ml-auto rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
            {matchPercent}% {tx("pf.match")}
          </span>
        )}
      </div>

      <h3 className="font-heading text-lg font-semibold leading-snug text-navy">
        <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0 after:content-[''] focus:outline-none">
          {p.name}
        </button>
      </h3>

      <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
        <li className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          {tx(`campus.${p.campus}`)}
        </li>
        <li className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          {p.duration}
        </li>
        <li className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          <span className="line-clamp-1">{p.eligibility.primary}</span>
        </li>
      </ul>

      {eligible != null && (
        <p
          className={`mt-3 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            eligible ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"
          }`}
        >
          {eligible ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> : <AlertCircle className="h-3.5 w-3.5" aria-hidden />}
          {eligible ? t("pf.eligible") : t("pf.notEligible")}
        </p>
      )}

      {reasons && reasons.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {reasons.slice(0, 3).map((r) => (
            <li key={r} className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-foreground/80">
              {tx(r)}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-4">
        <div className="mb-3 border-t border-border pt-3">
          <FeeLine p={p} />
        </div>
        <div className="relative z-10 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpen}
            className="flex-1 whitespace-nowrap rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
          >
            {tx("pf.details")}
          </button>
          <button
            type="button"
            onClick={onToggleCompare}
            disabled={!comparing && compareDisabled}
            aria-pressed={comparing}
            title={!comparing && compareDisabled ? t("pf.compareMax") : t("pf.compare")}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              comparing ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-primary hover:text-primary"
            }`}
          >
            {comparing ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Plus className="h-3.5 w-3.5" aria-hidden />}
            {tx("pf.compare")}
          </button>
          <Link
            to={p.applyUrl}
            className="whitespace-nowrap rounded-full border border-primary px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {tx("pf.apply")}
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProgrammeCard;
