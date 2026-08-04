'use client';

export default function CTAStrip() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section style={{
      background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #172D6E 100%)',
      padding: '72px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background pattern */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />
      {/* Glow orbs */}
      <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)', top: '-200px', right: '-100px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,198,255,0.06) 0%, transparent 70%)', bottom: '-100px', left: '-50px', pointerEvents: 'none' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>

        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: 100, padding: '6px 16px', marginBottom: 28,
          fontSize: 12, fontWeight: 700, letterSpacing: '1px',
          color: 'rgba(255,255,255,0.75)',
          textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 6px #10B981', display: 'inline-block' }} />
          Ready for your next project?
        </div>

        <h2 style={{
          fontFamily: 'Outfit, sans-serif', fontWeight: 900,
          fontSize: 'clamp(2rem, 4vw, 3.2rem)',
          color: '#FFFFFF', lineHeight: 1.1,
          marginBottom: 20, letterSpacing: '-1px',
        }}>
          Let&apos;s Energise Your{' '}
          <span style={{
            background: 'linear-gradient(90deg, #F5A623, #FFD166)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            Next Facility
          </span>
        </h2>

        <p style={{
          color: 'rgba(255,255,255,0.62)', fontSize: 17,
          lineHeight: 1.75, maxWidth: 540, margin: '0 auto 40px',
        }}>
          Whether it&apos;s a power station, industrial plant, data centre or commercial development —
          our team is ready to scope, plan and deliver.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          <button
            id="cta-strip-quote"
            onClick={() => scrollTo('#contact')}
            style={{
              background: 'linear-gradient(135deg, #F5A623, #FFB84D)',
              color: '#0A1628', fontFamily: 'Outfit, sans-serif',
              fontWeight: 800, fontSize: 15, padding: '14px 32px',
              borderRadius: 9, border: 'none', cursor: 'pointer',
              boxShadow: '0 6px 28px rgba(245,166,35,0.4)',
              transition: 'all 0.25s ease',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(245,166,35,0.55)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(245,166,35,0.4)'; }}
          >
            Get a Free Quote →
          </button>
          <a
            href="tel:+6564240423"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1.5px solid rgba(255,255,255,0.22)',
              color: '#FFFFFF', fontFamily: 'Outfit, sans-serif',
              fontWeight: 600, fontSize: 15, padding: '13px 28px',
              borderRadius: 9, cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.25s ease',
              display: 'inline-flex', alignItems: 'center', gap: 8,
              textDecoration: 'none',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)'; }}
          >
            📞 Call +65 6424 0423
          </a>
        </div>

        {/* Trust signals */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 32, flexWrap: 'wrap',
        }}>
          {[
            { icon: '🏆', text: 'BizSAFE Star Certified' },
            { icon: '⚡', text: 'LV to EHV Capability' },
            { icon: '📋', text: 'Full Documentation' },
            { icon: '🕐', text: 'Respond within 24hrs' },
          ].map(item => (
            <div key={item.text} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              color: 'rgba(255,255,255,0.5)', fontSize: 13,
            }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
