export function TopographicBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Broad studio-light reflection across top titanium plane */}
      <div
        className="absolute inset-x-0 top-0 h-[680px]"
        style={{
          background:
            "radial-gradient(ellipse 82% 58% at 50% -12%, rgba(226,232,240,0.18) 0%, rgba(242,193,78,0.06) 42%, transparent 78%)",
        }}
      />

      {/* Secondary soft neutral studio reflection on right hero zone */}
      <div
        className="absolute right-[-6%] top-[4%] h-[620px] w-[620px]"
        style={{
          background:
            "radial-gradient(circle at 55% 42%, rgba(214,222,235,0.12) 0%, rgba(110,124,145,0.05) 45%, transparent 72%)",
        }}
      />

      {/* Broad mid-page ambient titanium sheen */}
      <div
        className="absolute left-[-8%] top-[44%] h-[580px] w-[580px]"
        style={{
          background:
            "radial-gradient(circle at 45% 50%, rgba(190,202,220,0.07) 0%, transparent 68%)",
        }}
      />

      {/* Quiet brushed-metal micro-sheen (extremely subtle, non-crosshatch) */}
      <div
        className="absolute inset-0 opacity-[0.014]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* Subtle fine grain SVG filter to prevent flat digital banding */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.03]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="titanium-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#titanium-grain)" />
      </svg>

      {/* Quiet, broad topographic contour lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.045]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
      >
        <defs>
          <linearGradient id="topo-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8EDF5" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#F2C14E" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#topo-stroke)" strokeWidth="1">
          <path d="M-120 180 C 200 95, 420 260, 740 165 C 1060 75, 1240 220, 1560 125" />
          <path d="M-120 265 C 190 190, 440 345, 765 250 C 1075 160, 1265 305, 1560 215" />
          <path d="M-120 375 C 210 315, 470 445, 795 360 C 1095 275, 1285 405, 1560 335" />
          <path d="M-120 510 C 240 465, 510 565, 835 490 C 1125 415, 1315 525, 1560 475" />
          <path d="M-120 665 C 275 635, 560 705, 885 635 C 1165 570, 1350 660, 1560 625" />
          <ellipse
            cx="1190"
            cy="245"
            rx="230"
            ry="112"
            transform="rotate(-12 1190 245)"
          />
          <ellipse
            cx="1190"
            cy="245"
            rx="150"
            ry="72"
            transform="rotate(-12 1190 245)"
          />
        </g>
      </svg>
    </div>
  );
}
