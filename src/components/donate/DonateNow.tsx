import * as Dialog from "@radix-ui/react-dialog";
import { HeartHandshake, Mail, Phone, X } from "lucide-react";
import { DONATION_CONTACT, DONATION_QR } from "@/config/donation";

/** "Donate Now" button that pops up a card with the donation QR code. */
const DonateNow = ({ className = "" }: { className?: string }) => (
  <Dialog.Root>
    <Dialog.Trigger
      className={`donate-now relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-7 font-semibold text-white shadow-glow-saffron ${className}`}
    >
      <HeartHandshake className="h-5 w-5" aria-hidden />
      Donate Now
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="donate-backdrop fixed inset-0 z-[120]" />
      <Dialog.Content className="donate-card fixed inset-0 z-[121] m-auto h-fit w-[min(88vw,340px)] rounded-3xl border border-gold bg-[#112c46] p-2 text-center text-white shadow-2xl focus:outline-none">
        <div className="donate-card-body rounded-[1.1rem] border border-gold/40 px-5 pb-5 pt-6">
          <div>
            <HeartHandshake className="mx-auto h-9 w-9 text-gold-light" aria-hidden />
            <Dialog.Title className="mt-2 font-heading text-2xl font-bold text-gold-light">
              {DONATION_QR ? "Scan to Donate" : "Donate to the Hospital"}
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-white/85">
              {DONATION_QR ? "Your donation saves lives." : "To donate, please contact S-VYASA:"}
            </Dialog.Description>
            {!DONATION_QR && (
              <div className="mt-4 space-y-2 text-sm font-medium">
                <a href={DONATION_CONTACT.phoneHref} className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-white/10 px-4">
                  <Phone className="h-4 w-4 text-gold-light" aria-hidden /> {DONATION_CONTACT.phone}
                </a>
                <a href={`mailto:${DONATION_CONTACT.email}`} className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-white/10 px-4">
                  <Mail className="h-4 w-4 text-gold-light" aria-hidden /> {DONATION_CONTACT.email}
                </a>
              </div>
            )}
          </div>
          {DONATION_QR && (
            // Plain white with a wide margin, so every phone camera can read it.
            <div className="donate-card-qr mx-auto mt-4 w-full max-w-[250px] rounded-2xl bg-white p-4">
              <img src={DONATION_QR} alt="QR code to donate to the S-VYASA hospital" className="block h-auto w-full" />
            </div>
          )}
        </div>
        <Dialog.Close
          aria-label="Close QR code"
          className="absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold bg-cream text-navy-dark shadow-lg"
        >
          <X className="h-5 w-5" strokeWidth={2.75} aria-hidden />
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

export default DonateNow;
