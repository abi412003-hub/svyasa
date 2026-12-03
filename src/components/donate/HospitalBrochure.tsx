import { BROCHURE_IMAGE } from "@/config/donation";
import DonateNow from "./DonateNow";

const ALT =
  "S-VYASA Prashanti Kutiram, Bengaluru: a 1400-bed integrated multispecialty hospital. " +
  "400 beds for advanced care and 1000 beds for charitable care. " +
  "Free bed, free food and free medicine for poor villagers and workers. " +
  "Mission: ₹50 crore by 12th January 2027, Swami Vivekananda Jayanti. Donate, heal, serve. " +
  "Tax exempt 80G, 35 I (ii), CSR approval, FCRA charitable society.";

/** The hospital brochure: artwork on top, with a live footer that holds the Donate Now button. */
const HospitalBrochure = ({ lazy = false }: { lazy?: boolean }) => (
  <div className="brochure">
    <img
      {...BROCHURE_IMAGE}
      alt={ALT}
      width={1066}
      height={1386}
      loading={lazy ? "lazy" : undefined}
      draggable={false}
      className="brochure-art"
    />
    <div className="brochure-foot">
      <p className="font-heading text-lg font-bold leading-tight text-gold-light sm:text-xl">Your Donation Saves Lives</p>
      <DonateNow className="my-2 text-base" />
      <p className="text-[11px] leading-snug text-white/85">Together We Heal&nbsp; | &nbsp;www.svyasa.edu.in</p>
    </div>
  </div>
);

export default HospitalBrochure;
