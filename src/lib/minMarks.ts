/**
 * Splits an eligibility "minimum marks" text such as
 * "50% in PCB (40% for SC/ST/OBC-NCL/PwBD)" into its parts, so the
 * headline number can sit inside a small ring and the rest beside it.
 */
export type MinMarksParts = {
  /** The first percentage, e.g. "50%"; null when the text has none */
  headline: string | null;
  /** Its numeric value, for the ring fill (0–100) */
  percent: number;
  /** The words after the headline, without the parenthetical, e.g. "in PCB" */
  detail: string;
  /** The text in parentheses, e.g. "40% for SC/ST/OBC-NCL/PwBD"; null when there is none */
  relaxation: string | null;
};

export function splitMinMarks(text: string): MinMarksParts {
  const relaxationMatch = text.match(/\(([^)]*)\)/);
  const relaxation = relaxationMatch ? relaxationMatch[1].trim() || null : null;
  const main = text.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();

  const pct = main.match(/(\d+(?:\.\d+)?)\s*%/);
  if (!pct || pct.index === undefined) {
    return { headline: null, percent: 0, detail: main, relaxation };
  }
  const percent = Math.min(100, Math.max(0, parseFloat(pct[1])));
  const before = main.slice(0, pct.index).trim();
  const after = main.slice(pct.index + pct[0].length).trim();
  return {
    headline: `${pct[1]}%`,
    percent,
    detail: [before, after].filter(Boolean).join(" "),
    relaxation,
  };
}
