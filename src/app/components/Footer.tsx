'use client';

export default function Footer() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer style={{
      background: '#0F172A',
      color: '#FFFFFF',
      padding: '64px 0 28px',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.2fr',
          gap: 48,
          marginBottom: 52,
          paddingBottom: 52,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div style={{
                width: 40, height: 40,
                background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                borderRadius: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18,
              }}>⚡</div>
              <div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 16 }}>
                  First Choice
                </div>
                <div style={{
                  fontFamily: 'Outfit, sans-serif', fontSize: 10,
                  color: 'rgba(255,255,255,0.45)',
                  letterSpacing: '1.5px', textTransform: 'uppercase',
                }}>Engineering & Construction</div>
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13.5, lineHeight: 1.8, maxWidth: 280, marginBottom: 24 }}>
              Singapore&apos;s trusted partner for comprehensive electrical engineering solutions since 2016.
              BizSAFE Star certified.
            </p>

            {/* Badges */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {[
                { icon: '🏆', text: 'BizSAFE Star' },
                { icon: '🇸🇬', text: 'Singapore Pte Ltd' },
              ].map(b => (
                <div key={b.text} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 8, padding: '6px 12px',
                  fontSize: 12, color: 'rgba(255,255,255,0.65)',
                }}>
                  <span>{b.icon}</span> {b.text}
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 700,
              fontSize: 13, color: 'rgba(255,255,255,0.9)',
              marginBottom: 18, textTransform: 'uppercase', letterSpacing: '1px',
            }}>Quick Links</div>
            {[
              { label: 'Home',       id: '#home' },
              { label: 'About Us',   id: '#about' },
              { label: 'Services',   id: '#services' },
              { label: 'Our Values', id: '#values' },
              { label: 'Contact',    id: '#contact' },
            ].map(l => (
              <a
                key={l.id}
                href={l.id}
                onClick={e => { e.preventDefault(); scrollTo(l.id); }}
                style={{
                  display: 'block', padding: '7px 0',
                  color: 'rgba(255,255,255,0.5)',
                  fontSize: 13.5, textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#93C5FD')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
              >
                → {l.label}
              </a>
            ))}
          </div>

          {/* Services */}
          <div>
            <div style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 700,
              fontSize: 13, color: 'rgba(255,255,255,0.9)',
              marginBottom: 18, textTransform: 'uppercase', letterSpacing: '1px',
            }}>Services</div>
            {['Testing & Commissioning', 'LV / MV Systems', 'HV / EHV Systems', 'Industrial E&I', 'Cable Works'].map(svc => (
              <a
                key={svc}
                href="#services"
                onClick={e => { e.preventDefault(); scrollTo('#services'); }}
                style={{
                  display: 'block', padding: '7px 0',
                  color: 'rgba(255,255,255,0.5)',
                  fontSize: 13, textDecoration: 'none',
                  lineHeight: 1.5, transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#93C5FD')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
              >
                {svc}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 700,
              fontSize: 13, color: 'rgba(255,255,255,0.9)',
              marginBottom: 18, textTransform: 'uppercase', letterSpacing: '1px',
            }}>Contact Info</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 5 }}>Address</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, lineHeight: 1.7 }}>
                  22 Sin Ming Lane<br />Mid View City #06-76<br />Singapore 573969
                </div>
              </div>
              <div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 5 }}>Phone</div>
                {['(65) 6424 0423', '(65) 9069 0716'].map(p => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`}
                    style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: 13, textDecoration: 'none', lineHeight: 1.7, transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#93C5FD')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                  >{p}</a>
                ))}
              </div>
              <div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 5 }}>Email</div>
                <a href="mailto:sbalaji@firstchoiceenc.com"
                  style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, textDecoration: 'none', transition: 'color 0.2s', wordBreak: 'break-all' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#93C5FD')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                >
                  sbalaji@firstchoiceenc.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
        }}>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>
            © 2025 First Choice Engineering & Construction Pte Ltd. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%',
              background: '#10B981', display: 'inline-block',
              boxShadow: '0 0 6px #10B981',
              animation: 'pulseDot 2.5s ease-in-out infinite',
            }} />
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>BizSAFE Star Certified · Singapore 🇸🇬</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulseDot {
          0%, 100% { opacity:1; transform:scale(1); }
          50%       { opacity:0.5; transform:scale(1.5); }
        }
        @media (max-width: 768px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
          footer .container > div:first-child > div:first-child {
            grid-column: 1 / -1 !important;
          }
        }
        @media (max-width: 480px) {
          footer .container > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
