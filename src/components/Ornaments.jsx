// Hand-drawn SVG artwork: logo crest, gold dividers and corner flourishes.

export function Logo({ className = 'h-11 w-11', light = false }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dfae" />
          <stop offset="0.5" stopColor="#c49a45" />
          <stop offset="1" stopColor="#7d5d22" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill={light ? 'rgba(255,255,255,0.12)' : '#e3f3e8'} stroke="url(#logo-gold)" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="url(#logo-gold)" strokeWidth="0.8" strokeDasharray="1.5 2.5" />
      {/* little crown */}
      <path d="M24 15 l3 4 l5 -5 l5 5 l3 -4 l-1 7 h-14 z" fill="url(#logo-gold)" />
      <text x="32" y="43" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontSize="20" fill="url(#logo-gold)">
        CT
      </text>
      <path d="M20 49 q12 6 24 0" stroke="url(#logo-gold)" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

export function Divider({ className = '' }) {
  return (
    <svg viewBox="0 0 240 24" className={`mx-auto h-6 w-60 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="div-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#c49a45" stopOpacity="0" />
          <stop offset="0.3" stopColor="#c49a45" />
          <stop offset="0.7" stopColor="#c49a45" />
          <stop offset="1" stopColor="#c49a45" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="0" y1="12" x2="95" y2="12" stroke="url(#div-gold)" strokeWidth="1" />
      <line x1="145" y1="12" x2="240" y2="12" stroke="url(#div-gold)" strokeWidth="1" />
      <path d="M100 12 q10 -10 20 0 q10 10 20 0" stroke="#c49a45" strokeWidth="1.3" fill="none" />
      <path d="M100 12 q10 10 20 0 q10 -10 20 0" stroke="#c49a45" strokeWidth="1.3" fill="none" />
      <circle cx="120" cy="12" r="3" fill="#c49a45" />
      <circle cx="96" cy="12" r="1.5" fill="#c49a45" />
      <circle cx="144" cy="12" r="1.5" fill="#c49a45" />
    </svg>
  );
}

export function Flourish({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" fill="none" stroke="#c49a45" strokeWidth="1.4">
      <path d="M4 116 V40 Q4 4 40 4 H116" />
      <path d="M14 116 V48 Q14 14 48 14 H116" strokeOpacity="0.5" />
      <path d="M30 30 q14 -4 18 10 q-14 4 -18 -10z" fill="#c49a45" fillOpacity="0.25" />
      <path d="M30 30 q-4 14 10 18 q4 -14 -10 -18z" fill="#c49a45" fillOpacity="0.25" />
      <circle cx="30" cy="30" r="3" fill="#c49a45" />
    </svg>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  return (
    <div className="text-center">
      {eyebrow && <p className={`font-script text-3xl ${light ? 'text-gold-300' : 'text-gold-600'}`}>{eyebrow}</p>}
      <h2 className={`mt-1 font-display text-4xl md:text-5xl ${light ? 'text-white' : 'text-forest-900'}`}>{title}</h2>
      <Divider className="mt-4" />
      {subtitle && (
        <p className={`mx-auto mt-4 max-w-2xl font-serif text-xl ${light ? 'text-white/80' : 'text-forest-700/80'}`}>{subtitle}</p>
      )}
    </div>
  );
}
