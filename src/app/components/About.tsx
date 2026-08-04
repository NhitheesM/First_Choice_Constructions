'use client';

import { useEffect, useRef } from 'react';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const highlights = [
    { icon: '🏆', label: 'BizSAFE Star', sub: 'Highest WSH Certification', color: '#B45309', tint: '#FEF3C7' },
    { icon: '📅', label: 'Est. 2016',    sub: '9+ Years of Excellence',     color: '#1E3A8A', tint: '#DBEAFE' },
    { icon: '🇸🇬', label: 'Singapore',   sub: 'Registered Pte Ltd',         color: '#065F46', tint: '#D1FAE5' },
    { icon: '⚡', label: 'All Voltages', sub: 'LV · MV · HV · EHV',        color: '#5B21B6', tint: '#EDE9FE' },
  ];

  const timeline = [
    { year: '2016', event: 'Founded as First Choice Engineering & Construction Pte Ltd in Singapore.' },
    { year: '2018', event: 'Achieved BizSAFE Star — Singapore\'s highest workplace safety recognition.' },
    { year: '2020', event: 'Expanded into HV & EHV commissioning, serving major industrial clients.' },
    { year: '2025', event: 'Over 200 projects delivered across Singapore with a zero-accident record.' },
  ];

  const mission = [
    'Delivering excellence in every engineering solution we provide',
    'Maintaining the highest quality and safety standards on site',
    'Building lasting relationships through transparency and integrity',
    'Continuously growing our team\'s skills and capabilities',
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-pad"
      style={{ background: '#FFFFFF' }}
    >
      <div className="container">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 72, alignItems: 'center',
        }}>

          {/* ── Left ── */}
          <div className="reveal-left">
            <div className="section-label">
              <span>🏢</span> About Us
            </div>
            <h2 style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 800,
              fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)',
              color: '#0F172A', lineHeight: 1.15, marginBottom: 8,
            }}>
              Devoted to Satisfaction &<br />
              <span style={{ color: '#1E3A8A' }}>Engineering Excellence</span>
            </h2>
            <div className="heading-line" />

            <p style={{ color: '#334155', fontSize: 15.5, lineHeight: 1.85, marginBottom: 18 }}>
              <strong style={{ color: '#0F172A' }}>First Choice Engineering & Construction Pte. Ltd.</strong> is a
              dynamic Singapore-based company established in 2016. We are devoted to customer satisfaction and
              consistently strive to understand our clients&apos; evolving needs while maintaining exceptional
              quality in every project we deliver.
            </p>
            <p style={{ color: '#475569', fontSize: 15.5, lineHeight: 1.85, marginBottom: 32 }}>
              Our corporate growth enables us to provide ever-greater opportunities for our engineers and to
              fulfill our commitment to each client — from the first consultation to final handover.
            </p>

            {/* Mission points */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {mission.map(point => (
                <div key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <span style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: '#DBEAFE', border: '1px solid #93C5FD',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, color: '#1E3A8A', fontWeight: 800,
                    flexShrink: 0, marginTop: 2,
                  }}>✓</span>
                  <span style={{ color: '#334155', fontSize: 14.5, lineHeight: 1.65 }}>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right ── */}
          <div className="reveal-right">
            {/* Highlight grid */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: 14, marginBottom: 24,
            }}>
              {highlights.map(h => (
                <div
                  key={h.label}
                  className="card"
                  style={{ padding: '20px 18px', textAlign: 'center' }}
                >
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{h.icon}</div>
                  <div style={{
                    fontFamily: 'Outfit, sans-serif', fontWeight: 700,
                    fontSize: 15, color: '#0F172A', marginBottom: 4,
                  }}>{h.label}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>{h.sub}</div>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div style={{
              background: '#F8FAFD',
              border: '1px solid #E2E8F0',
              borderRadius: 16, padding: '24px 26px',
            }}>
              <div style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 700,
                fontSize: 15, color: '#0F172A', marginBottom: 20,
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                📈 Our Journey
              </div>

              <div style={{ position: 'relative' }}>
                {/* Vertical line */}
                <div style={{
                  position: 'absolute', left: 31, top: 6, bottom: 6,
                  width: 2,
                  background: 'linear-gradient(180deg, #1E3A8A, #BFDBFE)',
                  borderRadius: 1,
                }} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {timeline.map((m, i) => (
                    <div key={m.year} style={{ display: 'flex', gap: 0, alignItems: 'flex-start' }}>
                      {/* Year + dot */}
                      <div style={{ width: 64, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <div style={{
                          width: 12, height: 12, borderRadius: '50%',
                          background: '#1E3A8A',
                          boxShadow: '0 0 0 3px #DBEAFE',
                          marginTop: 3,
                        }} />
                        <div style={{
                          fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                          fontSize: 11, color: '#1E3A8A',
                        }}>{m.year}</div>
                      </div>
                      <div style={{
                        color: '#334155', fontSize: 13.5,
                        lineHeight: 1.65,
                        paddingBottom: i < timeline.length - 1 ? 4 : 0,
                      }}>
                        {m.event}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .container > div {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
