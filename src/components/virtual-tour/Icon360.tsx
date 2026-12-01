/** "360°" mark with an orbit arrow (drawn for this site). */
const Icon360 = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 240 140" className={className} role="img" aria-label="360°">
    <text
      x="112"
      y="78"
      textAnchor="middle"
      fontFamily="Poppins, system-ui, sans-serif"
      fontWeight="700"
      fontSize="76"
      letterSpacing="-3"
      fill="currentColor"
    >
      360
    </text>
    <circle cx="190" cy="24" r="9" fill="none" stroke="currentColor" strokeWidth="6" />
    <path
      d="M38 74 C 8 92, 26 116, 104 120 C 160 122, 214 108, 214 86"
      fill="none"
      stroke="currentColor"
      strokeWidth="9"
      strokeLinecap="round"
    />
    <path d="M96 104 L132 120 L98 136 L106 120 Z" fill="currentColor" />
  </svg>
);

export default Icon360;
