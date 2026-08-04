'use client';

import { useEffect, useRef, useState } from 'react';

const STATS = [
  {
    end: 9,   suffix: '+',
    label: 'Years in Business',
    sub: 'Serving Singapore since 2016',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="6" width="28" height="22" rx="3" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.8"/>
        <line x1="2" y1="12" x2="30" y2="12" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.8"/>
        <line x1="10" y1="2" x2="10" y2="10" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.8"/>
        <line x1="22" y1="2" x2="22" y2="10" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.8"/>
        <rect x="7" y="16" width="5" height="4" rx="1" fill="#FFD166"/>
        <rect x="13.5" y="16" width="5" height="4" rx="1" fill="#FFD166"/>
        <rect x="20" y="16" width="5" height="4" rx="1" fill="#FFD166"/>
        <rect x="7" y="22" width="5" height="4" rx="1" fill="#FFD166" fillOpacity="0.6"/>
        <rect x="13.5" y="22" width="5" height="4" rx="1" fill="#FFD166" fillOpacity="0.6"/>
      </svg>
    ),
  },
  {
    end: 200, suffix: '+',
    label: 'Projects Completed',
    sub: 'Across 8+ industry types',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="18" width="8" height="12" rx="2" fill="#FFD166" fillOpacity="0.9"/>
        <rect x="12" y="12" width="8" height="18" rx="2" fill="#FFD166"/>
        <rect x="22" y="6"  width="8" height="24" rx="2" fill="#FFFFFF" fillOpacity="0.9"/>
        <path d="M5 12 L16 8 L26 4" stroke="#FFD166" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2"/>
      </svg>
    ),
  },
  {
    end: 100, suffix: '%',
    label: 'Safety Record',
    sub: 'Zero lost-time incidents',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 3 L28 8 V17 C28 23.2 22.6 28.7 16 30 C9.4 28.7 4 23.2 4 17 V8 L16 3Z" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.85"/>
        <path d="M10 16 L14 20 L22 12" stroke="#FFD166" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    end: 50,  suffix: '+',
    label: 'Expert Engineers',
    sub: 'Certified & experienced team',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="12" cy="10" r="5" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.85"/>
        <path d="M3 27 C3 22 7 18 12 18 C17 18 21 22 21 27" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85"/>
        <circle cx="23" cy="12" r="4" fill="#FFD166" fillOpacity="0.8"/>
        <path d="M20 27 C20 23 22.5 20.5 26 20" stroke="#FFD166" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8"/>
      </svg>
    ),
  },
];

function CountUp({ end, suffix, active }: { end: number; suffix: string; active: boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const steps = 60, inc = end / steps;
    const t = setInterval(() => {
      start += inc;
      if (start >= end) { setVal(end); clearInterval(t); }
      else setVal(Math.floor(start));
    }, 28);
    return () => clearInterval(t);
  }, [active, end]);
  return <>{val}{suffix}</>;
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 60%, #172D6E 100%)',
        padding: '56px 0',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Blueprint dot overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      <div className="container" style={{ position: 'relative' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
        }}>
          {STATS.map((s, i) => (
            <div
              key={s.label}
              style={{
                textAlign: 'center',
                padding: '20px 24px',
                borderRight: i < 3 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              }}
            >
              {/* SVG Icon */}
              <div style={{
                display: 'flex', justifyContent: 'center', marginBottom: 14,
                opacity: 0.85,
              }}>
                {s.icon}
              </div>

              {/* Number */}
              <div style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 900,
                fontSize: 'clamp(2.2rem, 4vw, 3rem)',
                color: '#FFFFFF', lineHeight: 1, marginBottom: 6,
              }}>
                <CountUp end={s.end} suffix={s.suffix} active={on} />
              </div>

              {/* Label */}
              <div style={{
                color: 'rgba(255,255,255,0.85)', fontSize: 13,
                fontWeight: 700, marginBottom: 5,
                fontFamily: 'Outfit, sans-serif',
              }}>
                {s.label}
              </div>

              {/* Sub */}
              <div style={{ color: 'rgba(255,255,255,0.42)', fontSize: 11.5, fontStyle: 'italic' }}>
                {s.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
