// לוגואים וקטוריים מוקפדים ומזוהים לכל 10 מותגי המיזוג בישראל

export const BRAND_LOGOS = {
  all: {
    color: '#38bdf8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    glow: 'rgba(56, 189, 248, 0.35)',
    badgeText: 'ALL',
    svg: `<svg viewBox="0 0 88 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gAll" x1="0" y1="0" x2="88" y2="44" gradientUnits="userSpaceOnUse">
          <stop stop-color="#38bdf8"/><stop offset="1" stop-color="#818cf8"/>
        </linearGradient>
      </defs>
      <circle cx="24" cy="22" r="14" stroke="url(#gAll)" stroke-width="2.2" fill="rgba(56,189,248,0.12)"/>
      <path d="M24 12v20M15.3 17l17.4 10M32.7 17L15.3 27" stroke="url(#gAll)" stroke-width="2" stroke-linecap="round"/>
      <circle cx="24" cy="22" r="3" fill="#0b1120" stroke="#38bdf8" stroke-width="2"/>
      <text x="45" y="26.5" fill="currentColor" font-family="Heebo, Segoe UI, sans-serif" font-weight="800" font-size="14">הכל</text>
    </svg>`
  },
  tadiran: {
    color: '#0ea5e9',
    accentBg: 'rgba(14, 165, 233, 0.16)',
    glow: 'rgba(14, 165, 233, 0.42)',
    badgeText: 'TADIRAN',
    svg: `<svg viewBox="0 0 112 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gTad" x1="0" y1="0" x2="112" y2="44" gradientUnits="userSpaceOnUse">
          <stop stop-color="#38bdf8"/><stop offset="1" stop-color="#0284c7"/>
        </linearGradient>
      </defs>
      <path d="M8 15c6-5 15-5 21 0" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M11 21c4.5-3.5 10.5-3.5 15 0" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M14.5 27c2.5-2 5.5-2 8 0" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>
      <text x="33" y="27" fill="url(#gTad)" font-family="Arial, sans-serif" font-weight="900" font-size="15.5" letter-spacing="0.8">TADIRAN</text>
      <rect x="33" y="30.5" width="71" height="2" rx="1" fill="url(#gTad)" opacity="0.65"/>
    </svg>`
  },
  electra: {
    color: '#f97316',
    accentBg: 'rgba(249, 115, 22, 0.16)',
    glow: 'rgba(249, 115, 22, 0.42)',
    badgeText: 'ELECTRA',
    svg: `<svg viewBox="0 0 112 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gElc" x1="6" y1="8" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop stop-color="#fb923c"/><stop offset="1" stop-color="#ea580c"/>
        </linearGradient>
      </defs>
      <circle cx="19" cy="22" r="12" stroke="url(#gElc)" stroke-width="2.8"/>
      <path d="M14 22h11M21 17l5 5-5 5" stroke="#fdba74" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="36" y="26.5" fill="#fb923c" font-family="Arial, sans-serif" font-weight="900" font-size="15" letter-spacing="0.7">ELECTRA</text>
    </svg>`
  },
  tornado: {
    color: '#f43f5e',
    accentBg: 'rgba(225, 29, 72, 0.16)',
    glow: 'rgba(244, 63, 94, 0.42)',
    badgeText: 'TORNADO',
    svg: `<svg viewBox="0 0 116 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gTor" x1="8" y1="8" x2="32" y2="36" gradientUnits="userSpaceOnUse">
          <stop stop-color="#fb7185"/><stop offset="1" stop-color="#be123c"/>
        </linearGradient>
      </defs>
      <path d="M8 13c7-2.5 16-2.5 23 0" stroke="url(#gTor)" stroke-width="3" stroke-linecap="round"/>
      <path d="M11 19.5c5.5-2 11.5-2 17 0" stroke="url(#gTor)" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M14 26c4-1.4 7-1.4 11 0" stroke="url(#gTor)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M17.5 32h4.5" stroke="#fda4af" stroke-width="2.4" stroke-linecap="round"/>
      <text x="35" y="26.5" fill="#fb7185" font-family="Arial, sans-serif" font-weight="900" font-size="14.5" letter-spacing="0.6">TORNADO</text>
    </svg>`
  },
  lg: {
    color: '#e11d48',
    accentBg: 'rgba(165, 0, 52, 0.22)',
    glow: 'rgba(225, 29, 72, 0.45)',
    badgeText: 'LG',
    svg: `<svg viewBox="0 0 88 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="gLG" cx="35%" cy="30%" r="70%">
          <stop stop-color="#e11d48"/><stop offset="1" stop-color="#881337"/>
        </radialGradient>
      </defs>
      <circle cx="24" cy="22" r="15" fill="url(#gLG)"/>
      <path d="M24 11a11 11 0 1 0 11 11h-6.5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M23.5 16.5v9.5h4.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="19.5" cy="18" r="1.7" fill="#ffffff"/>
      <text x="46" y="29" fill="currentColor" font-family="Arial, sans-serif" font-weight="900" font-size="20" letter-spacing="0.5">LG</text>
    </svg>`
  },
  samsung: {
    color: '#3b82f6',
    accentBg: 'rgba(20, 40, 160, 0.26)',
    glow: 'rgba(59, 130, 246, 0.45)',
    badgeText: 'SAMSUNG',
    svg: `<svg viewBox="0 0 112 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gSam" x1="8" y1="8" x2="104" y2="36" gradientUnits="userSpaceOnUse">
          <stop stop-color="#1d4ed8"/><stop offset="1" stop-color="#1428a0"/>
        </linearGradient>
      </defs>
      <ellipse cx="56" cy="22" rx="48" ry="15" transform="rotate(-7 56 22)" fill="url(#gSam)" stroke="#60a5fa" stroke-width="1.4"/>
      <text x="56" y="26.5" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-weight="900" font-size="14" letter-spacing="1.6">SAMSUNG</text>
    </svg>`
  },
  daikin: {
    color: '#0097e0',
    accentBg: 'rgba(0, 151, 224, 0.2)',
    glow: 'rgba(0, 151, 224, 0.45)',
    badgeText: 'DAIKIN',
    svg: `<svg viewBox="0 0 112 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="8,32 8,12 28,12" fill="#38bdf8"/>
      <polygon points="28,12 28,32 8,32" fill="#0284c7"/>
      <polygon points="8,24 20,12 28,12 8,32" fill="#e0f2fe" opacity="0.35"/>
      <text x="35" y="28" fill="#38bdf8" font-family="Arial, sans-serif" font-weight="900" font-size="17" letter-spacing="1.1">DAIKIN</text>
    </svg>`
  },
  mitsubishi: {
    color: '#ef4444',
    accentBg: 'rgba(230, 0, 18, 0.18)',
    glow: 'rgba(239, 68, 68, 0.45)',
    badgeText: 'MITSUBISHI',
    svg: `<svg viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="21,6 26.2,15 21,23.5 15.8,15" fill="#ef4444"/>
      <polygon points="21,23.5 10.6,23.5 5.4,32.5 15.8,32.5" fill="#ef4444"/>
      <polygon points="21,23.5 31.4,23.5 36.6,32.5 26.2,32.5" fill="#ef4444"/>
      <text x="41" y="21" fill="currentColor" font-family="Arial, sans-serif" font-weight="900" font-size="11.5" letter-spacing="0.4">MITSUBISHI</text>
      <text x="41" y="32" fill="#f87171" font-family="Arial, sans-serif" font-weight="700" font-size="9.2" letter-spacing="1.2">ELECTRIC</text>
    </svg>`
  },
  fujitsu: {
    color: '#ef4444',
    accentBg: 'rgba(220, 38, 38, 0.18)',
    glow: 'rgba(239, 68, 68, 0.42)',
    badgeText: 'FUJITSU',
    svg: `<svg viewBox="0 0 108 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Iconic Fujitsu infinity ribbon above J & I -->
      <path d="M40 13c0-4 6-4 8.5 0s8.5 4 8.5 0c0-4-6-4-8.5 0s-8.5 4-8.5 0z" stroke="#ef4444" stroke-width="2.1" fill="none"/>
      <text x="54" y="31" text-anchor="middle" fill="#ef4444" font-family="Arial, sans-serif" font-weight="900" font-size="17" letter-spacing="1">FUJITSU</text>
    </svg>`
  },
  family: {
    color: '#10b981',
    accentBg: 'rgba(16, 185, 129, 0.18)',
    glow: 'rgba(16, 185, 129, 0.42)',
    badgeText: 'FAMILY/TCL',
    svg: `<svg viewBox="0 0 114 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="10" width="34" height="24" rx="5" fill="#dc2626"/>
      <text x="23" y="26.5" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-weight="900" font-size="13" letter-spacing="0.6">TCL</text>
      <text x="46" y="21" fill="#34d399" font-family="Arial, sans-serif" font-weight="900" font-size="12.5" letter-spacing="0.5">FAMILY</text>
      <text x="46" y="32" fill="currentColor" opacity="0.7" font-family="Heebo, Arial, sans-serif" font-weight="700" font-size="9.5">פמילי · OEM</text>
    </svg>`
  },
  amcor: {
    color: '#818cf8',
    accentBg: 'rgba(99, 102, 241, 0.2)',
    glow: 'rgba(129, 140, 248, 0.42)',
    badgeText: 'AMCOR',
    svg: `<svg viewBox="0 0 108 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gAmc" x1="8" y1="8" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop stop-color="#a5b4fc"/><stop offset="1" stop-color="#4f46e5"/>
        </linearGradient>
      </defs>
      <polygon points="20,7 31,13.5 31,26.5 20,33 9,26.5 9,13.5" fill="rgba(99,102,241,0.22)" stroke="url(#gAmc)" stroke-width="2.2"/>
      <path d="M14.5 25L20 13l5.5 12M16.8 21.5h6.4" stroke="#c7d2fe" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="38" y="26.5" fill="#a5b4fc" font-family="Arial, sans-serif" font-weight="900" font-size="15.5" letter-spacing="1">AMCOR</text>
    </svg>`
  }
};
