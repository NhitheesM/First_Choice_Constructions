'use client';

import { useEffect, useRef, useState } from 'react';

const SERVICES = [
  {
    icon: '🔌',
    title: 'Electrical Testing & Commissioning',
    desc: 'End-to-end pre-commissioning, system verification, high-potential testing, and protection relay testing to ensure safe energisation before handover.',
    features: ['High Potential (HiPot) Testing', 'Protection Relay Testing', 'Load Flow Studies', 'System Energisation', 'Cable Insulation Tests'],
    industries: ['⚡ Power Stations', '🖥️ Data Centres', '🏢 Commercial', '🏭 Industrial'],
    color: '#1E3A8A', tint: '#DBEAFE', border: '#BFDBFE', tag: 'Core Service',
  },
  {
    icon: '⚙️',
    title: 'LV / MV / HV / EHV Systems',
    desc: 'Expert services across all voltage levels — low-voltage distribution boards, medium-voltage ring mains, high-voltage transformers, and extra-high-voltage substations.',
    features: ['LV Switchgear & Distribution', 'MV Ring Main Units', 'HV Transformer Works', 'EHV Substation Integration', 'Voltage Protection Systems'],
    industries: ['⚡ Power Stations', '🏭 Industrial Plants', '🏗️ Utilities', '🖥️ Data Centres'],
    color: '#92400E', tint: '#FEF3C7', border: '#FDE68A', tag: 'Multi-Voltage',
  },
  {
    icon: '🏭',
    title: 'Industrial E&I Installation',
    desc: 'Complete Electrical & Instrumentation installation for manufacturing plants, process industries, oil & gas, data centres, and marine facilities.',
    features: ['Cable Laying & Termination', 'Control Panel Installation', 'Instrument Calibration', 'SCADA / DCS Integration', 'Hazardous Area (Ex Zone) Works'],
    industries: ['🏭 Manufacturing', '🛢️ Oil & Gas', '⚓ Marine', '🏗️ Process Plants'],
    color: '#065F46', tint: '#D1FAE5', border: '#A7F3D0', tag: 'Industrial',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="section-pad" style={{ background: '#F8FAFD' }}>
      <div className="container">

        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ margin: '0 auto 18px' }}>
            <span>⚡</span> Our Services
          </div>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(1.9rem, 3.5vw, 2.7rem)',
            color: '#0F172A', lineHeight: 1.15, marginBottom: 8,
          }}>
            Comprehensive Electrical{' '}
            <span style={{ color: '#1E3A8A' }}>Engineering Solutions</span>
          </h2>
          <div className="heading-line heading-line-center" />
          <p style={{ color: '#475569', fontSize: 17, maxWidth: 580, margin: '0 auto', lineHeight: 1.8 }}>
            From low-voltage distribution to extra-high-voltage transmission —
            one trusted partner for your entire electrical engineering scope.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
          {SERVICES.map((svc, idx) => {
            const isExpanded = expandedIdx === idx;
            return (
              <div
                key={svc.title}
                className={`reveal delay-${idx + 1}`}
                style={{
                  background: '#FFFFFF',
                  border: `1px solid ${isExpanded ? svc.border : '#E2E8F0'}`,
                  borderRadius: 16,
                  boxShadow: isExpanded
                    ? `0 12px 48px rgba(15,23,42,0.12), 0 0 0 1px ${svc.border}`
                    : '0 2px 8px rgba(15,23,42,0.06)',
                  transition: 'all 0.35s ease',
                  transform: isExpanded ? 'translateY(-6px)' : 'none',
                  display: 'flex', flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                {/* Accent top bar */}
                <div style={{
                  height: 4,
                  background: `linear-gradient(90deg, ${svc.color}, ${svc.border})`,
                }} />

                <div style={{ padding: 28, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  {/* Tag + Icon row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
                    <div style={{
                      background: svc.tint, color: svc.color,
                      fontSize: 11, fontWeight: 700, letterSpacing: '0.8px',
                      textTransform: 'uppercase', padding: '4px 12px',
                      borderRadius: 100, border: `1px solid ${svc.border}`,
                      fontFamily: 'Outfit, sans-serif',
                    }}>{svc.tag}</div>
                    <div style={{
                      width: 48, height: 48, background: svc.tint,
                      border: `1px solid ${svc.border}`,
                      borderRadius: 12, display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: 22,
                    }}>{svc.icon}</div>
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontFamily: 'Outfit, sans-serif', fontWeight: 700,
                    fontSize: 18, color: '#0F172A', lineHeight: 1.3, marginBottom: 10,
                  }}>{svc.title}</h3>

                  {/* Desc */}
                  <p style={{ color: '#475569', fontSize: 14, lineHeight: 1.8, marginBottom: 18 }}>
                    {svc.desc}
                  </p>

                  {/* Industries row */}
                  <div style={{ marginBottom: 18 }}>
                    <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>
                      Industries Served
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {svc.industries.map(ind => (
                        <span key={ind} style={{
                          background: '#F8FAFD', border: '1px solid #E2E8F0',
                          borderRadius: 100, padding: '3px 10px',
                          fontSize: 11.5, color: '#334155', fontWeight: 500,
                        }}>{ind}</span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable features */}
                  <div style={{
                    maxHeight: isExpanded ? 400 : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.4s ease',
                    marginBottom: isExpanded ? 16 : 0,
                  }}>
                    <div style={{
                      borderTop: '1px solid #F1F5F9', paddingTop: 16,
                      display: 'flex', flexDirection: 'column', gap: 9,
                    }}>
                      <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 4 }}>
                        What&apos;s Included
                      </div>
                      {svc.features.map(f => (
                        <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span style={{
                            width: 18, height: 18, borderRadius: '50%',
                            background: svc.tint, border: `1px solid ${svc.border}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 9, color: svc.color, fontWeight: 800, flexShrink: 0,
                          }}>✓</span>
                          <span style={{ color: '#334155', fontSize: 13.5, fontWeight: 500 }}>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer actions */}
                  <div style={{
                    marginTop: 'auto', display: 'flex',
                    justifyContent: 'space-between', alignItems: 'center',
                    paddingTop: 16, borderTop: '1px solid #F1F5F9',
                  }}>
                    <button
                      id={`svc-expand-${idx}`}
                      onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: svc.color, fontSize: 13, fontWeight: 700,
                        fontFamily: 'Outfit, sans-serif', padding: 0,
                        display: 'flex', alignItems: 'center', gap: 5,
                        transition: 'gap 0.2s ease',
                      }}
                    >
                      {isExpanded ? '▲ Less details' : '▼ See what\'s included'}
                    </button>
                    <a
                      href="#contact"
                      onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                      style={{
                        background: svc.tint, color: svc.color,
                        border: `1px solid ${svc.border}`,
                        borderRadius: 7, padding: '7px 14px',
                        fontSize: 12, fontWeight: 700,
                        textDecoration: 'none', transition: 'all 0.2s ease',
                        fontFamily: 'Outfit, sans-serif',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = svc.color; e.currentTarget.style.color = '#FFFFFF'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = svc.tint; e.currentTarget.style.color = svc.color; }}
                    >
                      Enquire →
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom voltage capability banner */}
        <div className="reveal" style={{ marginTop: 48 }}>
          <div style={{
            background: 'linear-gradient(135deg, #0F172A, #1E3A8A)',
            borderRadius: 20, padding: '32px 36px',
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', flexWrap: 'wrap', gap: 24,
          }}>
            <div>
              <div style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                fontSize: 18, color: '#FFFFFF', marginBottom: 6,
              }}>
                Full Voltage Coverage
              </div>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, maxWidth: 400 }}>
                One partner for every voltage level — from building distribution panels to national grid substations.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {[
                { label: 'LV', sub: '< 1kV',   color: '#60A5FA' },
                { label: 'MV', sub: '1–33kV',  color: '#34D399' },
                { label: 'HV', sub: '33–132kV', color: '#FBBF24' },
                { label: 'EHV', sub: '> 132kV', color: '#F87171' },
              ].map(v => (
                <div key={v.label} style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: `1px solid rgba(255,255,255,0.12)`,
                  borderRadius: 12, padding: '12px 18px', textAlign: 'center', minWidth: 72,
                }}>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 18, color: v.color }}>{v.label}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>{v.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
