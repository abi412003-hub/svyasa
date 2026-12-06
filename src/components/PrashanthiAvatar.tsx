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

/** Desktop pill: avatar with "Talk to Prashanthi". Shared by the stand-in and the loaded widget. */
export const PrashanthiDesktopTrigger = ({ live = false }: { live?: boolean }) => (
  <>
    <PrashanthiAvatar className="w-9 h-9" live={live} />
    <span className="font-semibold text-sm whitespace-nowrap">Talk to Prashanthi</span>
    {live && (
      <span className="flex items-center gap-1 text-xs text-violet-200">
        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
        Live
      </span>
    )}
  </>
);

export const PRASHANTHI_DESKTOP_TRIGGER_CLASS =
  "relative flex items-center gap-3 pl-2 pr-5 py-2 bg-violet-600 text-white rounded-full shadow-2xl hover:bg-violet-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300";
