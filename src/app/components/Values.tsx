'use client';

import { useEffect, useRef } from 'react';

const VALUES = [
  {
    icon: '🌿',
    title: 'Environmental Responsibility',
    desc: 'We constantly remind our teams to be aware of environmental safety guidelines. All projects are conducted with the lowest possible ecological footprint, adhering to Singapore\'s green standards.',
    points: ['Eco-conscious project planning', 'Responsible waste management', 'Sustainable material selection'],
    color: '#065F46',
    tint: '#D1FAE5',
    border: '#A7F3D0',
  },
  {
    icon: '🛡️',
    title: 'Safety First',
    desc: 'As a BizSAFE Star certificate holder — the highest safety level awarded by Singapore\'s WSH Council — safety is embedded into every layer of our operations, culture, and decision-making.',
    points: ['BizSAFE Star certified (highest level)', 'Zero-harm workplace culture', 'Regular safety audits & drills'],
    color: '#B45309',
    tint: '#FEF3C7',
    border: '#FDE68A',
  },
  {
    icon: '⚖️',
    title: 'Ethics & Integrity',
    desc: 'Our teams uphold an outstanding record of ethical values both on-site and off-site. We believe that honest, transparent conduct is the foundation of every strong client relationship.',
    points: ['Transparent cost & timeline reporting', 'On-time, on-budget delivery focus', 'Professional conduct on every site'],
    color: '#5B21B6',
    tint: '#EDE9FE',
    border: '#C4B5FD',
  },
];

export default function Values() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="values"
      ref={sectionRef}
      className="section-pad"
      style={{ background: '#F8FAFD' }}
    >
      <div className="container">

        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ margin: '0 auto 18px' }}>
            <span>💎</span> Our Values
          </div>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(1.9rem, 3.5vw, 2.7rem)',
            color: '#0F172A', lineHeight: 1.15, marginBottom: 8,
          }}>
            The Principles That{' '}
            <span style={{ color: '#1E3A8A' }}>Drive Us</span>
          </h2>
          <div className="heading-line heading-line-center" />
          <p style={{
            color: '#475569', fontSize: 17, maxWidth: 540,
            margin: '0 auto', lineHeight: 1.8,
          }}>
            Our values are not just words — they define how we work, how we treat our clients,
            and how we contribute to Singapore&apos;s built environment.
          </p>
        </div>

        {/* Value cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 28, marginBottom: 52,
        }}>
          {VALUES.map((v, idx) => (
            <div
              key={v.title}
              className={`card reveal delay-${idx + 1}`}
              style={{ padding: 32 }}
            >
              {/* Top accent */}
              <div style={{
                height: 4, borderRadius: 4,
                background: `linear-gradient(90deg, ${v.color}, ${v.border})`,
                margin: '-32px -32px 28px',
                borderRadius: '16px 16px 0 0',
              }} />

              {/* Icon */}
              <div style={{
                width: 60, height: 60,
                background: v.tint, border: `1px solid ${v.border}`,
                borderRadius: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, marginBottom: 20,
              }}>
                {v.icon}
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 700,
                fontSize: 19, color: '#0F172A', marginBottom: 12,
                lineHeight: 1.3,
              }}>
                {v.title}
              </h3>

              {/* Desc */}
              <p style={{ color: '#475569', fontSize: 14, lineHeight: 1.8, marginBottom: 22 }}>
                {v.desc}
              </p>

              {/* Points */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {v.points.map(pt => (
                  <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{
                      width: 18, height: 18, borderRadius: '50%',
                      background: v.tint, border: `1px solid ${v.border}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 9, color: v.color, fontWeight: 800, flexShrink: 0,
                    }}>✓</span>
                    <span style={{ color: '#334155', fontSize: 13 }}>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* BizSAFE Banner */}
        <div
          className="reveal delay-4"
          style={{
            background: '#FFFBEB',
            border: '1px solid #FDE68A',
            borderRadius: 20,
            padding: '32px 36px',
            display: 'flex', alignItems: 'center',
            gap: 28, flexWrap: 'wrap',
          }}
        >
          <div style={{ fontSize: 52 }}>🏅</div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 800,
              fontSize: 20, color: '#92400E', marginBottom: 8,
            }}>
              BizSAFE Star Certified
            </div>
            <p style={{ color: '#78350F', fontSize: 14.5, lineHeight: 1.75, maxWidth: 560 }}>
              Awarded by Singapore&apos;s Workplace Safety and Health (WSH) Council, BizSAFE Star is the highest
              tier of workplace safety achievement. This certification reflects our unwavering commitment to
              protecting our employees, clients, and the communities we work in.
            </p>
          </div>
          <div style={{
            background: '#FEF3C7', border: '2px solid #FCD34D',
            borderRadius: 12, padding: '14px 22px', textAlign: 'center', flexShrink: 0,
          }}>
            <div style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 900,
              fontSize: 16, color: '#B45309',
            }}>★ STAR</div>
            <div style={{ color: '#92400E', fontSize: 11, marginTop: 4, fontWeight: 600 }}>BizSAFE Level</div>
          </div>
        </div>
      </div>
    </section>
  );
}
