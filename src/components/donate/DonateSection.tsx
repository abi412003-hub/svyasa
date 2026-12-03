import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import DonateNow from "./DonateNow";
import HospitalBrochure from "./HospitalBrochure";

/** Short hospital appeal on the home page; closing the brochure popup brings visitors here. */
const DonateSection = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay },
  });

  return (
    <section ref={ref} id="donate" aria-labelledby="donate-title" className="scroll-mt-2 overflow-hidden bg-cream py-6 md:py-8">
      <div className="container mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 md:flex-row md:gap-10">
        <motion.div {...rise(0)} className="w-[170px] shrink-0 md:w-[230px]">
          <HospitalBrochure compact />
        </motion.div>

        <motion.div {...rise(0.15)} className="text-center md:text-left">
          <h2 id="donate-title" className="font-heading text-2xl font-bold text-secondary md:text-3xl">
            Your Donation Saves Lives
          </h2>
          <p className="mt-2 text-sm text-foreground/80 md:text-base">
            Help us build a 1400-bed integrated multispecialty hospital at S-VYASA Prashanti Kutiram, Bengaluru: 400 beds for
            advanced care and 1000 for charitable care, with free bed, food and medicine for poor villagers and workers.
          </p>
          <p className="mt-3 text-sm font-semibold text-secondary md:text-base">Mission: ₹50 Crore by 12th January 2027</p>
          <DonateNow className="mt-4" />
        </motion.div>
      </div>
    </section>
  );
};

export default DonateSection;
