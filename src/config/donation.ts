import brochure from "@/assets/hospital-brochure.webp";
import brochureSmall from "@/assets/hospital-brochure-720.webp";

export const BROCHURE_IMAGE = {
  src: brochure,
  srcSet: `${brochureSmall} 720w, ${brochure} 1066w`,
  sizes: "(max-width: 640px) 88vw, 600px",
};

/** The official S-VYASA donation QR code shown by every "Donate Now" button (null until supplied). */
export const DONATION_QR: string | null = null;

export const DONATION_CONTACT = {
  phone: "+91 8762996815",
  phoneHref: "tel:+918762996815",
  email: "info@svyasa.edu.in",
};
