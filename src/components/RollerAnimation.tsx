export function RollerAnimation() {
  return (
    <div className="relative w-full overflow-hidden pt-2 select-none" aria-hidden="true">
      <div className="relative h-24 w-full">
        {/* Ground datum line */}
        <div className="absolute inset-x-0 bottom-2 h-px bg-[#D4A843]/40" />

        {/* Animated Driving Road Roller */}
        <svg
          viewBox="0 0 180 96"
          className="h-24 w-auto animate-roller-drive"
        >
          {/* Exhaust smoke puffs */}
          <circle cx="48" cy="22" r="4" fill="#94A3B8" className="animate-smoke-1" />
          <circle cx="44" cy="18" r="3" fill="#CBD5E1" className="animate-smoke-2" />

          {/* Exhaust stack */}
          <rect x="45" y="28" width="6" height="16" rx="1" fill="#475569" />
          <polygon points="45,28 51,28 53,24 45,24" fill="#64748B" />

          {/* Operator cab frame */}
          <path
            d="M 56 44 L 62 16 L 100 16 L 100 44 Z"
            fill="#163675"
            stroke="#D4A843"
            strokeWidth="2"
          />
          {/* Cab window */}
          <rect x="66" y="22" width="26" height="18" rx="2" fill="#081326" />

          {/* Main engine chassis */}
          <path
            d="M 24 62 L 32 42 L 106 42 L 116 54 L 136 54 L 136 66 L 24 66 Z"
            fill="#D4A843"
          />
          {/* Accent stripe */}
          <rect x="34" y="48" width="66" height="4" rx="1" fill="#0B1933" />

          {/* Front drum bracket */}
          <path d="M 118 54 L 136 54 L 146 68 L 128 68 Z" fill="#1E3A6E" />

          {/* Rear drive wheel */}
          <g className="animate-wheel-spin">
            <circle cx="52" cy="70" r="20" fill="#0E1E3A" stroke="#CBD5E1" strokeWidth="3" />
            <circle cx="52" cy="70" r="10" fill="#D4A843" />
            <line x1="52" y1="60" x2="52" y2="80" stroke="#0E1E3A" strokeWidth="2.5" />
            <line x1="42" y1="70" x2="62" y2="70" stroke="#0E1E3A" strokeWidth="2.5" />
          </g>

          {/* Front steel compactor drum */}
          <g className="animate-wheel-spin">
            <circle cx="138" cy="72" r="18" fill="#64748B" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="138" cy="72" r="7" fill="#D4A843" />
            <line x1="138" y1="63" x2="138" y2="81" stroke="#0E1E3A" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}
