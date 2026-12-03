import { BROCHURE_IMAGE } from "@/config/donation";
import DonateNow from "./DonateNow";

const ALT =
  "S-VYASA Prashanti Kutiram, Bengaluru: a 1400-bed integrated multispecialty hospital. " +
  "400 beds for advanced care and 1000 beds for charitable care. " +
  "Free bed, free food and free medicine for poor villagers and workers. " +
  "Mission: ₹50 crore by 12th January 2027, Swami Vivekananda Jayanti. Donate, heal, serve. " +
  "Tax exempt 80G, 35 I (ii), CSR approval, FCRA charitable society.";

/** The hospital brochure: artwork with a live footer. `compact` is the small one in the Donate section, without the button. */
const HospitalBrochure = ({ compact = false }: { compact?: boolean }) => (
  <div className={compact ? "brochure brochure-compact" : "brochure"}>
    <img
      {...BROCHURE_IMAGE}
      sizes={compact ? "240px" : BROCHURE_IMAGE.sizes}
      alt={ALT}
      width={1066}
      height={1386}
      loading={compact ? "lazy" : undefined}
      draggable={false}
      className="brochure-art"
    />
    <div className="brochure-foot">
      <p className={`font-heading font-bold leading-tight text-gold-light ${compact ? "whitespace-nowrap text-[11px] md:text-sm" : "text-lg sm:text-xl"}`}>
        Your Donation Saves Lives
      </p>
      {!compact && <DonateNow className="my-2 text-base" />}
      <p className={`leading-snug text-white/85 ${compact ? "text-[10px]" : "text-[11px]"}`}>
        {compact ? "www.svyasa.edu.in" : <>Together We Heal&nbsp; | &nbsp;www.svyasa.edu.in</>}
      </p>
    </div>
  </div>
);

export default HospitalBrochure;
