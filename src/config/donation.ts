import brochure from "@/assets/hospital-brochure.webp";
import brochureSmall from "@/assets/hospital-brochure-720.webp";
import donationQr from "@/assets/donation-qr.webp";

export const BROCHURE_IMAGE = {
  src: brochure,
  srcSet: `${brochureSmall} 720w, ${brochure} 1066w`,
  sizes: "(max-width: 640px) 88vw, 600px",
};

/**
 * The QR code shown by every "Donate Now" button, taken from the printed brochure.
 * QR readers could not decode it (checked 2026-12-03): replace donation-qr.webp with the official code.
 */
export const DONATION_QR = donationQr;
