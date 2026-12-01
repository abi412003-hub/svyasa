import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { annualFee, formatINR, type FinderProgramme } from "@/data/programmeFinder";
import { scholarships } from "@/data/scholarships";
import { useT, useTx } from "@/i18n/LanguageProvider";

type Props = { open: boolean; onOpenChange: (o: boolean) => void; items: FinderProgramme[]; onRemove: (id: string) => void };

const CompareDialog = ({ open, onOpenChange, items, onRemove }: Props) => {
  const t = useT();
  const tx = useTx();
  const rows: { label: string; cell: (p: FinderProgramme) => React.ReactNode }[] = [
    { label: t("pf.cmp.level"), cell: (p) => t(`level.${p.level}`) },
    { label: t("pf.cmp.campus"), cell: (p) => t(`campus.${p.campus}`) },
    { label: t("pf.cmp.duration"), cell: (p) => p.duration },
    { label: t("pf.cmp.eligibility"), cell: (p) => p.eligibility.primary },
    {
      label: t("pf.cmp.fee"),
      cell: (p) => {
        const f = annualFee(p);
        return f != null && p.fees.years ? `${p.fees.meritPerYear ? `${t("pf.from")} ` : ""}${formatINR(f)}` : t("pf.onRequest");
      },
    },
    { label: t("pf.cmp.total"), cell: (p) => (p.fees.total != null ? formatINR(p.fees.total) : "—") },
    {
      label: t("pf.cmp.scholarships"),
      cell: (p) => (p.scholarships.length ? p.scholarships.map((s) => scholarships[s].name).join(", ") : "—"),
    },
    { label: t("pf.cmp.careers"), cell: (p) => p.careers.slice(0, 3).map((c) => c.title).join(", ") || "—" },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92svh] w-[calc(100vw-1.5rem)] max-w-5xl overflow-auto rounded-2xl p-5 md:p-7">
        <DialogTitle className="font-heading text-2xl text-navy">{tx("pf.compare")}</DialogTitle>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th className="w-40" />
                {items.map((p) => (
                  <th key={p.id} scope="col" className="border-b-2 border-primary px-3 pb-3 text-left align-bottom">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-heading text-base font-semibold leading-snug text-navy">{p.name}</span>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        aria-label={`${t("pf.remove")}: ${p.name}`}
                        className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <X className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.label} className={i % 2 ? "bg-muted/40" : ""}>
                  <th scope="row" className="px-3 py-3 text-left font-semibold text-foreground">
                    {r.label}
                  </th>
                  {items.map((p) => (
                    <td key={p.id} className="px-3 py-3 align-top text-muted-foreground">
                      {r.cell(p)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td />
                {items.map((p) => (
                  <td key={p.id} className="px-3 pt-4">
                    <Link to={p.applyUrl} className="inline-block rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
                      {tx("pf.apply")}
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CompareDialog;
