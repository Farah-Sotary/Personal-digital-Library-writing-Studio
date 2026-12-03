export default function Plant() {
  return (
    <div className="prop plant" aria-hidden="true">
      <svg className="plant-svg" viewBox="0 0 140 250">
        <defs>
          <linearGradient id="leafBack" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="#6d9463" />
            <stop offset="100%" stopColor="#3f6046" />
          </linearGradient>
          <linearGradient id="leafFront" x1="0.2" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#93b47d" />
            <stop offset="100%" stopColor="#4e7350" />
          </linearGradient>
          <linearGradient id="potBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d09a72" />
            <stop offset="34%" stopColor="#bd7f57" />
            <stop offset="72%" stopColor="#a56842" />
            <stop offset="100%" stopColor="#7d472c" />
          </linearGradient>
          <linearGradient id="potRim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dda57c" />
            <stop offset="100%" stopColor="#b3714f" />
          </linearGradient>
        </defs>

        <ellipse cx="70" cy="241" rx="38" ry="6.5" fill="rgba(0,0,0,.32)" />

        {/* tapered terracotta pot */}
        <path
          d="M45 172 L51 229 Q52 237 60 237 L80 237 Q88 237 89 229 L95 172 Z"
          fill="url(#potBody)"
          stroke="#5c3520"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M54 180 C 55 199 56 214 59 225" stroke="rgba(255,228,199,.34)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M86 178 C 86 198 85 214 82 225" stroke="rgba(60,30,16,.22)" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M60 233 h20" stroke="rgba(60,30,16,.28)" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* rim lip */}
        <path
          d="M43 156 h54 a2.5 2.5 0 0 1 2.5 2.5 v11 a2.5 2.5 0 0 1 -2.5 2.5 h-54 a2.5 2.5 0 0 1 -2.5 -2.5 v-11 a2.5 2.5 0 0 1 2.5 -2.5 Z"
          fill="url(#potRim)"
          stroke="#5c3520"
          strokeWidth="1.8"
        />

        {/* soil the plant grows out of */}
        <ellipse cx="70" cy="161" rx="25" ry="5.5" fill="#3b2a1c" />
        <ellipse cx="66" cy="159.5" rx="14" ry="2.6" fill="#523d2a" opacity=".85" />

        {/* back leaves, bending outward */}
        <g stroke="rgba(28,44,32,.35)" strokeWidth="1.3" strokeLinejoin="round">
          <path d="M64 159 C 54 128 57 92 78 58 C 90 86 85 126 74 159 Z" fill="url(#leafBack)" />
          <path d="M73 159 C 65 128 57 96 44 66 C 34 92 47 130 64 159 Z" fill="url(#leafBack)" />
          <path d="M71 159 C 80 130 91 100 104 74 C 107 99 97 132 80 159 Z" fill="url(#leafBack)" />
          <path d="M70 161 C 57 152 39 145 18 140 C 34 157 50 163 63 165 Z" fill="url(#leafBack)" />
          <path d="M72 161 C 87 152 104 145 124 141 C 108 158 92 163 79 165 Z" fill="url(#leafBack)" />
        </g>

        {/* front leaves, drooping low */}
        <g stroke="rgba(28,44,32,.35)" strokeWidth="1.3" strokeLinejoin="round">
          <path d="M68 162 C 53 161 36 163 20 170 C 36 177 53 175 64 166 Z" fill="url(#leafFront)" />
          <path d="M72 162 C 87 161 104 163 120 170 C 104 177 87 175 76 166 Z" fill="url(#leafFront)" />
          <path d="M68 163 C 60 150 56 138 54 125 C 68 131 75 146 74 162 Z" fill="url(#leafFront)" />
        </g>

        {/* curved midribs */}
        <g stroke="rgba(24,40,28,.32)" strokeWidth="1.1" fill="none" strokeLinecap="round">
          <path d="M70 158 C 66 128 70 92 76 64" />
          <path d="M70 158 C 62 128 55 96 46 72" />
          <path d="M72 158 C 82 130 92 102 102 78" />
          <path d="M68 160 C 54 152 38 147 24 143" />
          <path d="M73 160 C 88 152 104 147 118 144" />
        </g>

        {/* a little soil piled over the base so the leaves grow out of the dirt */}
        <path d="M52 162 C 58 168 82 168 88 162 C 84 166 78 167.5 70 167.5 C 62 167.5 56 166 52 162 Z" fill="#3b2a1c" />
        <path d="M57 164 C 62 166.5 78 166.5 83 164" stroke="#4c3826" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}