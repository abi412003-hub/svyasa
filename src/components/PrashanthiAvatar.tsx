import avatar from "@/assets/prashanthi-avatar.svg";

/** Round illustrated portrait of Prashanthi, the voice assistant. */
export const PrashanthiAvatar = ({ className = "w-9 h-9", live = false }: { className?: string; live?: boolean }) => (
  <span className={`relative inline-block shrink-0 ${className}`}>
    <img src={avatar} alt="" aria-hidden className="h-full w-full rounded-full ring-2 ring-white shadow-md" />
    <span
      className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white ${
        live ? "bg-green-400 animate-pulse" : "bg-green-500"
      }`}
    />
  </span>
);

/** Mobile bar trigger: avatar with her name under it. Shared by the stand-in and the loaded widget. */
export const PrashanthiMobileTrigger = ({ live = false }: { live?: boolean }) => (
  <>
    <PrashanthiAvatar className="w-9 h-9" live={live} />
    <span className="text-[10px] font-semibold leading-none text-violet-700">Prashanthi</span>
  </>
);

export const PRASHANTHI_MOBILE_TRIGGER_CLASS =
  "flex flex-col items-center gap-1 px-1 active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg";

/**
 * Desktop trigger: just her round portrait, with a soft pulse ring.
 * The name shows as a tooltip on hover; the button itself carries aria-label="Talk to Prashanthi".
 * Shared by the stand-in and the loaded widget.
 */
export const PrashanthiDesktopTrigger = ({ live = false }: { live?: boolean }) => (
  <>
    <span className="absolute inset-0 rounded-full bg-violet-500/40 animate-ping [animation-duration:2.4s]" aria-hidden />
    <PrashanthiAvatar className="relative w-14 h-14" live={live} />
    <span
      aria-hidden
      className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-violet-700 px-3 py-1.5 text-xs font-semibold text-white shadow-lg opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100"
    >
      {live ? "Prashanthi · Live" : "Talk to Prashanthi"}
    </span>
  </>
);

export const PRASHANTHI_DESKTOP_TRIGGER_CLASS =
  "group relative flex h-16 w-16 items-center justify-center rounded-full bg-violet-600 shadow-2xl hover:bg-violet-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300";
