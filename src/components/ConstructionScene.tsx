export function ConstructionScene() {
  return (
    <div className="relative w-full h-full flex items-end justify-center select-none">
      <svg
        viewBox="0 0 640 580"
        className="w-full max-w-[600px] h-auto block"
        role="img"
        aria-label="Animated construction crane assembling a modern website layout"
      >
        <defs>
          <pattern
            id="hazardHook"
            width="8"
            height="8"
            patternTransform="rotate(45 0 0)"
            patternUnits="userSpaceOnUse"
          >
            <rect width="4" height="8" fill="#D4A843" />
            <rect x="4" width="4" height="8" fill="#0B1933" />
          </pattern>
        </defs>

        {/* Browser / Tablet Screen Frame */}
        <g transform="translate(215, 295)">
          {/* Outer bezel */}
          <rect
            x="0"
            y="0"
            width="405"
            height="285"
            rx="22"
            fill="#040B17"
            stroke="#1E3A6E"
            strokeWidth="3"
          />
          {/* Screen surface */}
          <rect x="18" y="18" width="369" height="252" rx="10" fill="#EEF2F8" />
          {/* Subtle screen glass diagonal sheen */}
          <polygon points="18,270 387,18 387,270" fill="#E2E8F0" fillOpacity="0.65" />

          {/* Webpage Header Block */}
          <rect x="46" y="42" width="115" height="22" rx="3" fill="#163675" />
          <rect x="275" y="47" width="84" height="12" rx="2" fill="#94A3B8" fillOpacity="0.6" />

          {/* Hero Section Container */}
          <rect x="46" y="76" width="232" height="58" rx="4" fill="#D4A843" />

          {/* Sidebar Card */}
          <rect x="292" y="76" width="67" height="148" rx="4" fill="#163675" fillOpacity="0.9" />
          <rect x="304" y="92" width="43" height="8" rx="2" fill="#D4A843" />
          <rect x="304" y="110" width="36" height="6" rx="2" fill="#CBD5E1" fillOpacity="0.6" />
          <rect x="304" y="124" width="40" height="6" rx="2" fill="#CBD5E1" fillOpacity="0.6" />

          {/* Bottom-left widget */}
          <rect x="46" y="148" width="76" height="76" rx="4" fill="#1E3A6E" />

          {/* Dashed drop-zone slot waiting for hoisted module */}
          <rect
            x="136"
            y="148"
            width="142"
            height="76"
            rx="4"
            fill="#CBD5E1"
            fillOpacity="0.25"
            stroke="#64748B"
            strokeWidth="2.5"
            strokeDasharray="8 6"
          />

          {/* Bottom divider bars */}
          <rect x="46" y="236" width="313" height="7" rx="2" fill="#94A3B8" />
          <rect x="46" y="250" width="210" height="5" rx="2" fill="#CBD5E1" />
        </g>

        {/* Tower Crane Mast */}
        <g>
          {/* Vertical mast legs */}
          <line x1="126" y1="68" x2="126" y2="578" stroke="#94A3B8" strokeWidth="4" />
          <line x1="158" y1="68" x2="158" y2="578" stroke="#94A3B8" strokeWidth="4" />
          {/* Mast diagonal truss bracing */}
          {Array.from({ length: 17 }).map((_, i) => {
            const y = 78 + i * 29;
            return (
              <g key={y} stroke="#64748B" strokeWidth="2.2">
                <line x1="126" y1={y} x2="158" y2={y} />
                <line x1="126" y1={y} x2="158" y2={y + 29} />
                <line x1="158" y1={y} x2="126" y2={y + 29} />
              </g>
            );
          })}

          {/* Crane Peak / Apex */}
          <polygon
            points="142,26 124,72 160,72"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="3"
          />
          <line x1="128" y1="54" x2="156" y2="54" stroke="#64748B" strokeWidth="2" />
          {/* Top pulley */}
          <circle cx="142" cy="30" r="8" fill="#D4A843" stroke="#081326" strokeWidth="2" />

          {/* Suspension guy cables */}
          <line x1="142" y1="30" x2="36" y2="120" stroke="#CBD5E1" strokeWidth="2.2" />
          <line x1="142" y1="30" x2="545" y2="120" stroke="#CBD5E1" strokeWidth="2.2" />

          {/* Counterweight blocks on rear jib */}
          <rect x="52" y="106" width="16" height="62" rx="2" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
          <rect x="72" y="106" width="16" height="62" rx="2" fill="#334155" stroke="#64748B" strokeWidth="1.5" />

          {/* Horizontal Main Jib & Counter-Jib */}
          <line x1="34" y1="120" x2="548" y2="120" stroke="#94A3B8" strokeWidth="3.5" />
          <line x1="34" y1="152" x2="548" y2="152" stroke="#94A3B8" strokeWidth="3.5" />
          {Array.from({ length: 19 }).map((_, i) => {
            const x = 38 + i * 26.5;
            return (
              <g key={x} stroke="#64748B" strokeWidth="2">
                <line x1={x} y1="120" x2={x + 13} y2="152" />
                <line x1={x + 13} y1="152" x2={x + 26.5} y2="120" />
              </g>
            );
          })}

          {/* Slewing ring & base collar */}
          <rect x="116" y="152" width="52" height="12" rx="2" fill="#475569" />

          {/* Operator Cab (Ystad Gold + Navy Window) */}
          <polygon
            points="126,96 164,96 174,124 164,152 126,152"
            fill="#D4A843"
          />
          <polygon
            points="144,104 161,104 168,124 161,142 144,142"
            fill="#163675"
          />

          {/* Sagging power/control festoon cable */}
          <path
            d="M 164 156 Q 275 215 390 162"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeOpacity="0.65"
          />
        </g>

        {/* Animated Trolley + Hoisting Assembly */}
        <g className="animate-crane-trolley">
          {/* Trolley Carriage */}
          <rect x="358" y="152" width="44" height="12" rx="2" fill="#334155" stroke="#D4A843" strokeWidth="1.5" />

          {/* Fixed upper cable lines extending to moving hoist */}
          <line x1="373" y1="164" x2="373" y2="365" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="387" y1="164" x2="387" y2="365" stroke="#CBD5E1" strokeWidth="2" />

          {/* Animated Vertical Hoist + Hook + Webpage Block */}
          <g className="animate-crane-hoist">
            {/* Upper cable overlap */}
            <line x1="373" y1="164" x2="373" y2="235" stroke="#CBD5E1" strokeWidth="2.2" />
            <line x1="387" y1="164" x2="387" y2="235" stroke="#CBD5E1" strokeWidth="2.2" />

            {/* Pulley sheave */}
            <circle cx="380" cy="240" r="10" fill="#D4A843" stroke="#081326" strokeWidth="2" />
            <circle cx="380" cy="240" r="4" fill="#081326" />

            {/* Hazard-striped hook block */}
            <polygon
              points="369,250 391,250 387,270 373,270"
              fill="url(#hazardHook)"
              stroke="#D4A843"
              strokeWidth="1.2"
            />

            {/* Steel Hook */}
            <path
              d="M 380 270 L 380 279 C 389 279 392 292 380 296 C 373 298 369 292 371 287"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {/* Rigging sling lines */}
            <line x1="380" y1="295" x2="335" y2="318" stroke="#D4A843" strokeWidth="2" />
            <line x1="380" y1="295" x2="425" y2="318" stroke="#D4A843" strokeWidth="2" />

            {/* Hoisted UI Module Block (Ystad Navy + Gold accent) */}
            <g transform="translate(310, 318)">
              <rect
                x="0"
                y="0"
                width="140"
                height="74"
                rx="5"
                fill="#163675"
                stroke="#D4A843"
                strokeWidth="2"
              />
              <rect x="14" y="16" width="64" height="10" rx="2" fill="#D4A843" />
              <rect x="14" y="34" width="112" height="7" rx="2" fill="#CBD5E1" fillOpacity="0.7" />
              <rect x="14" y="48" width="84" height="7" rx="2" fill="#CBD5E1" fillOpacity="0.5" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
