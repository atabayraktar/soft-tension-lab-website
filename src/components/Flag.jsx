// Tiny flat country flags (inline SVG, 3:2) for the Works wall — one per country code in
// the project list. Real-world symbols, not UI colour: they live only inside these glyphs
// and never leak into the interface palette. No emoji (they render differently per OS).

const NAMES = { TR: 'Türkiye', UK: 'Birleşik Krallık', IE: 'İrlanda', DE: 'Almanya', MT: 'Malta' };

// A five-pointed star centred on (cx, cy), upright, as an SVG points string.
const star = (cx, cy, R) => {
  const r = R * 0.382;
  return Array.from({ length: 10 }, (_, i) => {
    const a = (-90 + i * 36) * (Math.PI / 180);
    const d = i % 2 ? r : R;
    return `${(cx + d * Math.cos(a)).toFixed(2)},${(cy + d * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
};

const ART = {
  TR: (
    <>
      <rect width="30" height="20" fill="#E30A17" />
      <circle cx="11" cy="10" r="5" fill="#fff" />
      <circle cx="12.6" cy="10" r="4" fill="#E30A17" />
      <polygon points={star(16.6, 10, 2.7)} fill="#fff" />
    </>
  ),
  UK: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0,0L30,20M30,0L0,20" stroke="#fff" strokeWidth="4" />
      <path d="M0,0L30,20M30,0L0,20" stroke="#C8102E" strokeWidth="1.3" />
      <path d="M15,0V20M0,10H30" stroke="#fff" strokeWidth="6.5" />
      <path d="M15,0V20M0,10H30" stroke="#C8102E" strokeWidth="3.8" />
    </>
  ),
  IE: (
    <>
      <rect width="10" height="20" fill="#169B62" />
      <rect x="10" width="10" height="20" fill="#fff" />
      <rect x="20" width="10" height="20" fill="#FF883E" />
    </>
  ),
  DE: (
    <>
      <rect width="30" height="6.67" fill="#000" />
      <rect y="6.67" width="30" height="6.67" fill="#DD0000" />
      <rect y="13.33" width="30" height="6.67" fill="#FFCE00" />
    </>
  ),
  MT: (
    <>
      <rect width="15" height="20" fill="#fff" />
      <rect x="15" width="15" height="20" fill="#CF142B" />
    </>
  ),
};

export default function Flag({ code }) {
  return (
    <svg className="flag" viewBox="0 0 30 20" role="img" aria-label={NAMES[code]} focusable="false">
      {ART[code]}
    </svg>
  );
}
