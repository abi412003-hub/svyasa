import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./vtI18n";
import aerial from "@/assets/prashanti-kutiram-aerial.webp";
import { useTx } from "@/i18n/LanguageProvider";
import Icon360 from "./Icon360";

/** Compact home-page invitation to the 360° campus tours. */
const TourBand = () => {
  const tx = useTx();
  return (
    <section className="bg-cream py-10 md:py-14">
      <div className="container mx-auto px-4">
        <Link
          to="/virtual-tour"
          className="group relative flex flex-col items-start gap-5 overflow-hidden rounded-3xl bg-navy p-6 text-white shadow-xl md:flex-row md:items-center md:gap-8 md:p-8"
        >
          <img
            src={aerial}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-30 transition-transform duration-[1.2s] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" aria-hidden />
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 md:h-28 md:w-28">
            <Icon360 className="h-14 w-24 text-[hsl(var(--saffron))] transition-transform duration-700 group-hover:rotate-[-8deg] md:h-16 md:w-28" />
          </div>
          <div className="relative flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">{tx("vt.band.eyebrow")}</p>
            <h2 className="mt-1 font-heading text-2xl font-bold md:text-3xl">{tx("vt.band.title")}</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/80 md:text-base">{tx("vt.band.text")}</p>
          </div>
          <span className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold shadow-glow-saffron transition-transform group-hover:scale-[1.04] md:text-base">
            {tx("vt.band.cta")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default TourBand;
