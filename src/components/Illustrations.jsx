export function HeroCatsIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 460 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Ilustrasi dua kucing lucu Sister Petshop"
    >
      {/* Soft sage oval backdrop */}
      <ellipse cx="230" cy="180" rx="205" ry="155" fill="#D9E4CC" />
      {/* Subtle ground shadow */}
      <ellipse cx="230" cy="316" rx="165" ry="20" fill="#C4D4A8" opacity="0.6" />

      {/* Small Gray Cat (left) */}
      <g>
        {/* Tail */}
        <path
          d="M112 288 C86 286, 82 252, 98 242"
          stroke="#9A9389"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Body */}
        <ellipse cx="140" cy="252" rx="34" ry="48" fill="#B8B1A7" />
        <ellipse cx="140" cy="258" rx="18" ry="32" fill="#EAE2D3" />
        {/* Ears */}
        <polygon points="113,182 122,150 138,176" fill="#9A9389" />
        <polygon points="167,182 158,150 142,176" fill="#9A9389" />
        <polygon points="118,178 123,159 133,175" fill="#E3B5B5" />
        <polygon points="162,178 157,159 147,175" fill="#E3B5B5" />
        {/* Head */}
        <ellipse cx="140" cy="195" rx="33" ry="29" fill="#B8B1A7" />
        {/* Eyes */}
        <circle cx="129" cy="192" r="4" fill="#2C221A" />
        <circle cx="151" cy="192" r="4" fill="#2C221A" />
        <circle cx="130.5" cy="190.5" r="1.3" fill="#FFFFFF" />
        <circle cx="152.5" cy="190.5" r="1.3" fill="#FFFFFF" />
        {/* Nose & mouth */}
        <polygon points="137,199 143,199 140,203" fill="#DD8470" />
        <path
          d="M135 206 Q140 210 145 206"
          stroke="#4A3728"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Large Orange Cat (right) */}
      <g>
        {/* Tail */}
        <path
          d="M322 288 C362 288, 368 232, 344 218"
          stroke="#E69A4C"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Body */}
        <ellipse cx="282" cy="236" rx="52" ry="68" fill="#F2AA5E" />
        {/* Paws */}
        <ellipse cx="256" cy="296" rx="14" ry="10" fill="#FCE5C5" />
        <ellipse cx="306" cy="296" rx="14" ry="10" fill="#FCE5C5" />
        {/* Olive Bandana */}
        <polygon points="246,184 318,184 282,226" fill="#5C8738" />
        <circle cx="275" cy="196" r="2.2" fill="#FFFFFF" opacity="0.85" />
        <circle cx="289" cy="196" r="2.2" fill="#FFFFFF" opacity="0.85" />
        <circle cx="282" cy="206" r="2.2" fill="#FFFFFF" opacity="0.85" />
        {/* Ears */}
        <polygon points="237,122 248,74 274,108" fill="#E69A4C" />
        <polygon points="327,122 316,74 290,108" fill="#E69A4C" />
        <polygon points="244,116 251,86 268,108" fill="#FCE5C5" />
        <polygon points="320,116 313,86 296,108" fill="#FCE5C5" />
        {/* Head */}
        <ellipse cx="282" cy="142" rx="50" ry="44" fill="#F2AA5E" />
        {/* Forehead stripes */}
        <line x1="282" y1="104" x2="282" y2="117" stroke="#C46A2B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="271" y1="107" x2="274" y2="118" stroke="#C46A2B" strokeWidth="3" strokeLinecap="round" />
        <line x1="293" y1="107" x2="290" y2="118" stroke="#C46A2B" strokeWidth="3" strokeLinecap="round" />
        {/* Cheeks */}
        <ellipse cx="249" cy="150" rx="8" ry="5" fill="#E09B8C" opacity="0.55" />
        <ellipse cx="315" cy="150" rx="8" ry="5" fill="#E09B8C" opacity="0.55" />
        {/* Eyes */}
        <circle cx="264" cy="138" r="5.5" fill="#2C221A" />
        <circle cx="300" cy="138" r="5.5" fill="#2C221A" />
        <circle cx="266" cy="136" r="1.8" fill="#FFFFFF" />
        <circle cx="302" cy="136" r="1.8" fill="#FFFFFF" />
        {/* Whiskers */}
        <line x1="226" y1="142" x2="245" y2="146" stroke="#8C6239" strokeWidth="2" strokeLinecap="round" />
        <line x1="224" y1="152" x2="244" y2="152" stroke="#8C6239" strokeWidth="2" strokeLinecap="round" />
        <line x1="338" y1="142" x2="319" y2="146" stroke="#8C6239" strokeWidth="2" strokeLinecap="round" />
        <line x1="340" y1="152" x2="320" y2="152" stroke="#8C6239" strokeWidth="2" strokeLinecap="round" />
        {/* Nose & Smile */}
        <polygon points="277,148 287,148 282,155" fill="#8C481B" />
        <path
          d="M273 160 Q282 168 291 160"
          stroke="#4A3728"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* Food Bowl */}
      <g>
        <path d="M188 296 L195 316 L241 316 L248 296 Z" fill="#5C8738" />
        <ellipse cx="218" cy="296" rx="30" ry="7" fill="#3B4D28" />
        <circle cx="210" cy="295" r="4" fill="#8C481B" />
        <circle cx="220" cy="294" r="4.5" fill="#C46A2B" />
        <circle cx="228" cy="296" r="3.5" fill="#8C481B" />
      </g>
    </svg>
  );
}

export function CategoryIllustration({ categoryId }) {
  switch (categoryId) {
    case 'makanan':
      return (
        <svg viewBox="0 0 160 110" className="w-28 h-20" fill="none">
          <rect x="30" y="34" width="28" height="48" rx="6" fill="#C46A2B" />
          <rect x="52" y="20" width="44" height="64" rx="8" fill="#5C8738" />
          <rect x="61" y="32" width="26" height="22" rx="4" fill="#FFFFFF" />
          <circle cx="74" cy="43" r="6" fill="#5C8738" />
          <path d="M98 68 L104 84 L132 84 L138 68 Z" fill="#8C6239" />
          <ellipse cx="118" cy="68" rx="20" ry="5" fill="#4A3728" />
        </svg>
      );
    case 'pasir':
      return (
        <svg viewBox="0 0 160 110" className="w-28 h-20" fill="none">
          <rect x="36" y="22" width="48" height="64" rx="8" fill="#5C8738" />
          <rect x="46" y="34" width="28" height="24" rx="4" fill="#FFFFFF" />
          <circle cx="60" cy="46" r="6" fill="#5C8738" />
          <path d="M88 64 L94 86 L124 86 L130 64 Z" fill="#D8C5AE" />
          <rect x="106" y="40" width="7" height="28" rx="3" fill="#E87A24" />
          <rect x="98" y="60" width="22" height="14" rx="4" fill="#E87A24" />
        </svg>
      );
    case 'aksesoris':
      return (
        <svg viewBox="0 0 160 110" className="w-28 h-20" fill="none">
          <circle cx="62" cy="52" r="24" stroke="#E87A24" strokeWidth="9" />
          <circle cx="62" cy="78" r="7" fill="#F2B84B" />
          <path d="M96 64 L102 84 L132 84 L138 64 Z" fill="#5C8738" />
          <ellipse cx="117" cy="64" rx="21" ry="5" fill="#3B4D28" />
        </svg>
      );
    case 'grooming':
    default:
      return (
        <svg viewBox="0 0 160 110" className="w-28 h-20" fill="none">
          <rect x="38" y="30" width="24" height="52" rx="6" fill="#77A844" />
          <rect x="44" y="20" width="12" height="10" rx="2" fill="#3B4D28" />
          <rect x="44" y="42" width="12" height="18" rx="2" fill="#FFFFFF" />
          <rect x="96" y="30" width="24" height="52" rx="6" fill="#5BA8C9" />
          <rect x="102" y="20" width="12" height="10" rx="2" fill="#3D2E1E" />
          <rect x="102" y="42" width="12" height="18" rx="2" fill="#FFFFFF" />
          <ellipse cx="79" cy="64" rx="11" ry="7" fill="#6E4423" />
          <rect x="76" y="69" width="6" height="16" rx="3" fill="#6E4423" />
        </svg>
      );
  }
}

export function PromoBannerCat({ className = '' }) {
  return (
    <svg viewBox="0 0 140 160" className={className} fill="none">
      <ellipse cx="70" cy="146" rx="48" ry="8" fill="#E6DEC8" />
      <ellipse cx="70" cy="112" rx="34" ry="36" fill="#F2AA5E" />
      <polygon points="48,84 92,84 70,114" fill="#5C8738" />
      <polygon points="42,50 49,22 65,42" fill="#E69A4C" />
      <polygon points="98,50 91,22 75,42" fill="#E69A4C" />
      <polygon points="46,46 50,29 61,42" fill="#FCE5C5" />
      <polygon points="94,46 90,29 79,42" fill="#FCE5C5" />
      <ellipse cx="70" cy="60" rx="32" ry="27" fill="#F2AA5E" />
      <circle cx="59" cy="57" r="3.5" fill="#2C221A" />
      <circle cx="81" cy="57" r="3.5" fill="#2C221A" />
      <polygon points="67,63 73,63 70,67" fill="#8C481B" />
      <path d="M64 71 Q70 76 76 71" stroke="#4A3728" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
