import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BedDouble, HandHeart, Pill, Soup, Stethoscope, Target } from "lucide-react";
import DonateNow from "./DonateNow";
import HospitalBrochure from "./HospitalBrochure";

const BEDS = [
  { icon: Stethoscope, count: "400 Beds", label: "Advanced Care" },
  { icon: HandHeart, count: "1000 Beds", label: "Charitable Care" },
];
const FREE = [
  { icon: BedDouble, label: "Free Bed" },
  { icon: Soup, label: "Free Food" },
  { icon: Pill, label: "Free Medicine" },
];
const APPROVALS = ["Tax Exempt 80G", "35 I (ii)", "CSR Approval", "FCRA Charitable Society"];

/** Hospital appeal on the home page; closing the brochure popup brings visitors here. */
const DonateSection = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay },
  });

  return (
    <section ref={ref} id="donate" aria-labelledby="donate-title" className="scroll-mt-2 overflow-hidden bg-cream py-8 md:py-12">
      <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-16">
        <motion.div {...rise(0)} className="mx-auto w-full max-w-[440px]">
          <HospitalBrochure lazy />
        </motion.div>

        <div className="text-center lg:text-left">
          <motion.p {...rise(0.1)} className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Donate • Heal • Serve
          </motion.p>
          <motion.h2 {...rise(0.15)} id="donate-title" className="mt-3 font-heading text-3xl font-bold text-secondary md:text-5xl">
            Your Donation Saves Lives
          </motion.h2>
          <motion.p {...rise(0.2)} className="mx-auto mt-4 max-w-2xl text-base text-foreground/80 md:text-lg lg:mx-0">
            Join us in building hope, healing, and care for those in need: a 1400-bed integrated multispecialty hospital at
            S-VYASA Prashanti Kutiram, Bengaluru.
          </motion.p>

          <motion.ul {...rise(0.25)} className="mt-7 grid grid-cols-2 gap-3 md:gap-5">
            {BEDS.map(({ icon: Icon, count, label }) => (
              <li key={label} className="rounded-2xl border border-gold/40 bg-card p-4 shadow-soft md:p-5">
                <Icon className="mx-auto h-8 w-8 text-primary lg:mx-0" aria-hidden />
                <p className="mt-2 font-heading text-2xl font-bold lining-nums text-secondary md:text-3xl">{count}</p>
                <p className="text-sm text-muted-foreground">{label}</p>
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(0.3)} className="mt-6">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
              {FREE.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 font-semibold text-secondary">
                  <Icon className="h-5 w-5 text-primary" aria-hidden /> {label}
                </li>
              ))}
            </ul>
            <p className="mt-1 text-sm text-muted-foreground">for poor villagers and workers</p>
          </motion.div>

          <motion.div
            {...rise(0.35)}
            className="mt-6 flex items-center gap-4 rounded-2xl bg-secondary p-4 text-left text-white shadow-medium md:p-5"
          >
            <Target className="h-10 w-10 shrink-0 text-gold-light" aria-hidden />
            <div>
              <p className="text-lg font-semibold md:text-xl">Mission: ₹50 Crore by 12th January 2027</p>
              <p className="text-sm text-gold-light">Swami Vivekananda Jayanti</p>
            </div>
          </motion.div>

          <motion.div {...rise(0.4)} className="mt-7">
            <DonateNow className="min-h-14 px-10 text-lg" />
            <ul className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
              {APPROVALS.map((a) => (
                <li key={a} className="rounded-full border border-secondary/20 bg-card px-3 py-1 text-xs font-medium text-secondary">
                  {a}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DonateSection;
