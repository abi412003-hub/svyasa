import { Link } from "react-router-dom";
import { CheckCircle2, Download, ExternalLink, Mail, Phone, TrendingUp, Award, MapPin, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatINR, type FinderProgramme } from "@/data/programmeFinder";
import { scholarships, SCHOLARSHIP_EMAIL } from "@/data/scholarships";
import { useT, useTx } from "@/i18n/LanguageProvider";
import { levelTone } from "./ProgrammeCard";

const ADMISSIONS_PHONE = "+919070907066";

const FeeTable = ({ table }: { table: NonNullable<FinderProgramme["fees"]["table"]> }) => (
  <div className="overflow-x-auto rounded-xl border border-border">
    <table className="w-full min-w-[420px] text-sm">
      <thead className="bg-navy text-white">
        <tr>
          {table.headers.map((h) => (
            <th key={h} scope="col" className="px-3 py-2 text-left font-semibold">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((r, i) => (
          <tr key={i} className={i % 2 ? "bg-muted/40" : ""}>
            {r.map((c, j) => (
              <td key={j} className={`px-3 py-2 ${j === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                {c}
              </td>
            ))}
          </tr>
        ))}
        {table.totalRow && (
          <tr className="bg-primary/10 font-semibold">
            {table.totalRow.map((c, j) => (
              <td key={j} className="px-3 py-2">
                {c}
              </td>
            ))}
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

const ProgrammeDetail = ({ programme: p, onClose }: { programme: FinderProgramme | null; onClose: () => void }) => {
  const t = useT();
  const tx = useTx();
  return (
    <Dialog open={!!p} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92svh] w-[calc(100vw-1.5rem)] max-w-3xl overflow-y-auto rounded-2xl p-0 sm:rounded-2xl [&>button]:text-white [&>button]:opacity-90">
        {p && (
          <>
            <div className="bg-gradient-to-br from-navy-dark via-navy to-navy-light px-5 pb-5 pt-6 text-white md:px-7">
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${levelTone[p.level]}`}>
                {tx(`level.${p.level}`)}
              </span>
              <DialogTitle className="mt-3 pr-8 font-heading text-2xl font-bold leading-tight md:text-3xl">{p.name}</DialogTitle>
              <DialogDescription className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" aria-hidden /> {tx(`campus.${p.campus}`)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" aria-hidden /> {p.duration}
                </span>
              </DialogDescription>
            </div>

            <Tabs defaultValue="eligibility" className="px-5 pb-5 pt-4 md:px-7">
              <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-muted p-1">
                {(["eligibility", "fees", "syllabus", "scholarships", "careers"] as const).map((k) => (
                  <TabsTrigger key={k} value={k} className="flex-1 whitespace-nowrap text-xs sm:text-sm">
                    {tx(`pf.tab.${k}`)}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="eligibility" className="mt-4 space-y-3">
                <p className="flex items-start gap-2 text-base font-medium text-navy">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
                  {p.eligibility.primary}
                </p>
                {p.eligibility.minMarks && (
                  <p className="text-sm text-muted-foreground">
                    {tx("pf.minMarks")}: <span className="font-semibold text-foreground">{p.eligibility.minMarks}</span>
                  </p>
                )}
                {p.eligibility.extras.length > 0 && (
                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {p.eligibility.extras.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                )}
              </TabsContent>

              <TabsContent value="fees" className="mt-4 space-y-3">
                {p.fees.source === "official-2025-26" && p.fees.years && (
                  <>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {p.fees.years.map((y, i) => (
                        <div key={i} className="rounded-xl bg-muted p-3 text-center">
                          <p className="text-xs text-muted-foreground">
                            {tx("pf.year")} {p.lateral ? i + 2 : i + 1}
                          </p>
                          <p className="font-semibold text-navy">{formatINR(y)}</p>
                        </div>
                      ))}
                    </div>
                    {p.fees.meritPerYear && (
                      <p className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
                        <Award className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                        <span>
                          <strong>{formatINR(p.fees.meritPerYear)}</strong> {tx("pf.perYear")} — {tx("pf.merit")}
                        </span>
                      </p>
                    )}
                    {p.fees.total != null && (
                      <p className="text-sm">
                        {tx("pf.total")}: <strong className="text-navy">{formatINR(p.fees.total)}</strong>
                      </p>
                    )}
                    {p.fees.note && <p className="text-xs text-muted-foreground">{p.fees.note}</p>}
                    <p className="text-xs text-muted-foreground">
                      {tx("pf.officialSource")}{" "}
                      <a
                        href="/documents/mandatory-disclosure/compliance-2025-26/S-VYASA_Fee_Structure_2025-26.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary underline-offset-2 hover:underline"
                      >
                        PDF
                      </a>
                    </p>
                  </>
                )}
                {p.fees.source === "published-table" && p.fees.table && (
                  <>
                    <FeeTable table={p.fees.table} />
                    {p.fees.note && <p className="text-xs text-muted-foreground">{p.fees.note}</p>}
                  </>
                )}
                {p.fees.source === "on-request" && (
                  <div className="rounded-xl bg-muted p-4 text-sm">
                    <p className="mb-3 text-muted-foreground">{tx("pf.feeRequest")}</p>
                    <div className="flex flex-wrap gap-2">
                      <a href={`tel:${ADMISSIONS_PHONE}`} className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white">
                        <Phone className="h-3.5 w-3.5" aria-hidden /> +91 90709 07066
                      </a>
                      <Link to="/contact-us" className="inline-flex items-center gap-1.5 rounded-full border border-navy px-4 py-2 text-xs font-semibold text-navy">
                        <Mail className="h-3.5 w-3.5" aria-hidden /> {tx("pf.contactAdmissions")}
                      </Link>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="syllabus" className="mt-4 space-y-4">
                {p.syllabus.length > 0 ? (
                  <ol className="relative space-y-4 border-l-2 border-primary/30 pl-5">
                    {p.syllabus.map((s) => (
                      <li key={s.title}>
                        <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-primary" aria-hidden />
                        <p className="font-semibold text-navy">{s.title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{s.subjects.join(" · ")}</p>
                      </li>
                    ))}
                  </ol>
                ) : p.studyAreas.length > 0 ? (
                  <>
                    <p className="text-sm font-semibold text-navy">{tx("pf.syllabus.areas")}</p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {p.studyAreas.map((a) => (
                        <li key={a} className="flex items-start gap-2 rounded-lg bg-muted px-3 py-2 text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                          {a}
                        </li>
                      ))}
                    </ul>
                    {p.brochure && <p className="text-xs text-muted-foreground">{tx("pf.syllabus.full")}</p>}
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">{tx("pf.syllabus.none")}</p>
                )}
              </TabsContent>

              <TabsContent value="scholarships" className="mt-4 space-y-3">
                {p.scholarships.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    {tx("pf.sch.none")}{" "}
                    <a href={`mailto:${SCHOLARSHIP_EMAIL}`} className="font-medium text-primary hover:underline">
                      {SCHOLARSHIP_EMAIL}
                    </a>
                  </p>
                )}
                {p.scholarships.map((id) => {
                  const s = scholarships[id];
                  return (
                    <div key={id} className="rounded-xl border border-border p-4">
                      <p className="flex items-center gap-2 font-semibold text-navy">
                        <Award className="h-4 w-4 text-gold" aria-hidden /> {s.name}
                      </p>
                      <dl className="mt-2 grid gap-1 text-sm">
                        <div>
                          <dt className="inline font-medium text-foreground">{tx("pf.sch.who")}: </dt>
                          <dd className="inline text-muted-foreground">{s.who}</dd>
                        </div>
                        <div>
                          <dt className="inline font-medium text-foreground">{tx("pf.sch.benefit")}: </dt>
                          <dd className="inline text-muted-foreground">{s.benefit}</dd>
                        </div>
                        <div>
                          <dt className="inline font-medium text-foreground">{tx("pf.sch.how")}: </dt>
                          <dd className="inline text-muted-foreground">{s.how}</dd>
                        </div>
                      </dl>
                      {s.link && (
                        <a
                          href={s.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                        >
                          {s.link.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                        </a>
                      )}
                    </div>
                  );
                })}
              </TabsContent>

              <TabsContent value="careers" className="mt-4">
                {p.careers.length ? (
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {p.careers.map((c) => (
                      <li key={c.title} className="rounded-xl border border-border p-3">
                        <p className="flex items-center justify-between gap-2 font-semibold text-navy">
                          {c.title}
                          {c.demand && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                              <TrendingUp className="h-3 w-3" aria-hidden />
                              {tx(`pf.demand.${c.demand}`)}
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">{tx("pf.careers.none")}</p>
                )}
              </TabsContent>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
                <Link
                  to={p.applyUrl}
                  className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow-saffron"
                >
                  {tx("pf.apply")}
                </Link>
                <Link
                  to={p.detailUrl}
                  className="inline-flex items-center rounded-full border border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
                >
                  {tx("pf.fullPage")}
                </Link>
                {p.brochure && (
                  <a
                    href={p.brochure}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/10"
                  >
                    <Download className="h-4 w-4" aria-hidden /> {tx("pf.brochure")}
                  </a>
                )}
              </div>
            </Tabs>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ProgrammeDetail;
