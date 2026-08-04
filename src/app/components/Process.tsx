'use client';

import { useEffect, useRef } from 'react';

const STEPS = [
  {
    num: '01',
    icon: '📋',
    title: 'Site Assessment',
    desc: 'Our engineers conduct a thorough site survey to understand your electrical infrastructure needs, load requirements, and any existing system constraints.',
    tags: ['Load Analysis', 'Risk Assessment', 'Site Survey'],
    color: '#1E3A8A',
    tint: '#DBEAFE',
    border: '#BFDBFE',
    duration: '1–3 days',
  },
  {
    num: '02',
    icon: '📐',
    title: 'Engineering Design',
    desc: 'We produce detailed single-line diagrams, cable schedules, protection coordination studies and full electrical design packages compliant with Singapore standards.',
    tags: ['Single-Line Diagrams', 'Cable Schedules', 'Protection Studies'],
    color: '#92400E',
    tint: '#FEF3C7',
    border: '#FDE68A',
    duration: '3–10 days',
  },
  {
    num: '03',
    icon: '🔧',
    title: 'Installation',
    desc: 'BizSAFE Star certified teams execute cable laying, termination, switchgear erection, instrument installation and all E&I works to drawing and specification.',
    tags: ['Cable Works', 'Switchgear', 'E&I Installation'],
    color: '#065F46',
    tint: '#D1FAE5',
    border: '#A7F3D0',
    duration: 'Per project scope',
  },
  {
    num: '04',
    icon: '⚡',
    title: 'Testing & Commissioning',
    desc: 'Comprehensive pre-commissioning checks, insulation resistance testing, HiPot, protection relay settings, loop checks and witnessed energisation with full test reports.',
    tags: ['HiPot Testing', 'Relay Testing', 'Loop Checks'],
    color: '#4C1D95',
    tint: '#EDE9FE',
    border: '#C4B5FD',
    duration: '2–14 days',
  },
  {
    num: '05',
    icon: '✅',
    title: 'Handover & Support',
    desc: 'Structured handover with as-built drawings, test certificates, O&M documentation, and post-commissioning support to ensure your systems run flawlessly from day one.',
    tags: ['As-Built Drawings', 'Test Certificates', 'O&M Docs'],
    color: '#155E75',
    tint: '#CFFAFE',
    border: '#A5F3FC',
    duration: '1–2 days',
  },
];

export default function Process() {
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
      id="process"
      ref={sectionRef}
      className="section-pad"
      style={{ background: '#FFFFFF' }}
    >
      <div className="container">

        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ margin: '0 auto 18px' }}>
            <span>⚙️</span> How We Work
          </div>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(1.9rem, 3.5vw, 2.7rem)',
            color: '#0F172A', lineHeight: 1.15, marginBottom: 8,
          }}>
            From First Call to{' '}
            <span style={{ color: '#1E3A8A' }}>Final Handover</span>
          </h2>
          <div className="heading-line heading-line-center" />
          <p style={{ color: '#475569', fontSize: 17, maxWidth: 560, margin: '0 auto', lineHeight: 1.8 }}>
            A structured, transparent five-step process that delivers every project on time,
            on budget, and to the highest safety standards.
          </p>
        </div>

        {/* Steps */}
        <div style={{ position: 'relative' }}>

          {/* Connector line (desktop) */}
          <div style={{
            position: 'absolute',
            top: 52,
            left: '10%',
            right: '10%',
            height: 2,
            background: 'linear-gradient(90deg, #BFDBFE, #FDE68A, #A7F3D0, #C4B5FD, #A5F3FC)',
            borderRadius: 2,
            zIndex: 0,
          }} className="process-connector" />

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 20,
            position: 'relative',
            zIndex: 1,
          }} className="process-grid">
            {STEPS.map((step, idx) => (
              <div
                key={step.num}
                className={`reveal delay-${idx + 1}`}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                {/* Step number circle */}
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: step.tint,
                  border: `2px solid ${step.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 20,
                  boxShadow: `0 0 0 6px white, 0 0 0 8px ${step.border}`,
                  transition: 'transform 0.3s ease',
                  cursor: 'default',
                  flexShrink: 0,
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                >
                  <span style={{ fontSize: 24 }}>{step.icon}</span>
                </div>

                {/* Card */}
                <div
                  className="card"
                  style={{ padding: '20px 16px', textAlign: 'center', width: '100%' }}
                >
                  {/* Step label */}
                  <div style={{
                    fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                    fontSize: 11, color: step.color,
                    letterSpacing: '1.5px', textTransform: 'uppercase',
                    marginBottom: 8,
                  }}>Step {step.num}</div>

                  {/* Title */}
                  <h3 style={{
                    fontFamily: 'Outfit, sans-serif', fontWeight: 700,
                    fontSize: 15, color: '#0F172A',
                    marginBottom: 10, lineHeight: 1.3,
                  }}>{step.title}</h3>

                  {/* Desc */}
                  <p style={{
                    color: '#475569', fontSize: 12.5, lineHeight: 1.7,
                    marginBottom: 14,
                  }}>{step.desc}</p>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
                    {step.tags.map(tag => (
                      <span key={tag} style={{
                        background: step.tint, color: step.color,
                        border: `1px solid ${step.border}`,
                        borderRadius: 100, padding: '2px 9px',
                        fontSize: 11, fontWeight: 600,
                        fontFamily: 'Outfit, sans-serif',
                      }}>{tag}</span>
                    ))}
                  </div>

                  {/* Duration */}
                  <div style={{
                    borderTop: '1px solid #F1F5F9',
                    paddingTop: 10, marginTop: 'auto',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                    color: '#64748B', fontSize: 11,
                  }}>
                    🕐 <span>{step.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div
          className="reveal delay-5"
          style={{
            textAlign: 'center', marginTop: 52,
            background: '#F8FAFD',
            border: '1px solid #E2E8F0',
            borderRadius: 16, padding: '24px 32px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 24, flexWrap: 'wrap',
          }}
        >
          {[
            { icon: '🏆', text: 'BizSAFE Star safety protocols at every step' },
            { icon: '📄', text: 'Full documentation & test certificates provided' },
            { icon: '🤝', text: 'Single point of contact from start to handover' },
          ].map(item => (
            <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <span style={{ color: '#334155', fontSize: 14, fontWeight: 500 }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .process-grid     { grid-template-columns: repeat(2, 1fr) !important; }
          .process-connector { display: none !important; }
        }
        @media (max-width: 600px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
