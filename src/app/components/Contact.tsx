'use client';

import { useEffect, useRef, useState } from 'react';

const INPUT_STYLE: React.CSSProperties = {
  width: '100%',
  background: '#F8FAFD',
  border: '1.5px solid #E2E8F0',
  borderRadius: 9,
  padding: '12px 15px',
  color: '#0F172A',
  fontSize: 14,
  fontFamily: 'Inter, sans-serif',
  outline: 'none',
  transition: 'border-color 0.2s ease, background 0.2s ease',
};

const LABEL_STYLE: React.CSSProperties = {
  display: 'block',
  color: '#334155',
  fontSize: 13,
  fontWeight: 600,
  marginBottom: 7,
  fontFamily: 'Outfit, sans-serif',
};

const INFO = [
  { icon: '📍', label: 'Office Address',
    lines: ['22 Sin Ming Lane, Mid View City', 'Level #06-76, Singapore 573969'],
    color: '#1E3A8A', tint: '#DBEAFE', border: '#BFDBFE' },
  { icon: '📞', label: 'Phone Numbers',
    lines: ['Tel: (65) 6424 0423', 'Mobile: (65) 9069 0716'],
    color: '#065F46', tint: '#D1FAE5', border: '#A7F3D0' },
  { icon: '✉️', label: 'Email',
    lines: ['sbalaji@firstchoiceenc.com'],
    color: '#B45309', tint: '#FEF3C7', border: '#FDE68A' },
  { icon: '🕐', label: 'Business Hours',
    lines: ['Mon–Fri: 8:00 AM – 6:00 PM', 'Saturday: By appointment'],
    color: '#5B21B6', tint: '#EDE9FE', border: '#C4B5FD' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm]         = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', service: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const focusStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = '#93C5FD';
    e.target.style.background  = '#FFFFFF';
    e.target.style.boxShadow   = '0 0 0 3px rgba(59,130,246,0.12)';
  };
  const blurStyle  = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = '#E2E8F0';
    e.target.style.background  = '#F8FAFD';
    e.target.style.boxShadow   = 'none';
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-pad"
      style={{ background: '#FFFFFF' }}
    >
      <div className="container">

        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ margin: '0 auto 18px' }}>
            <span>📬</span> Contact Us
          </div>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(1.9rem, 3.5vw, 2.7rem)',
            color: '#0F172A', lineHeight: 1.15, marginBottom: 8,
          }}>
            Let&apos;s Work Together on{' '}
            <span style={{ color: '#1E3A8A' }}>Your Next Project</span>
          </h2>
          <div className="heading-line heading-line-center" />
          <p style={{ color: '#475569', fontSize: 17, maxWidth: 520, margin: '0 auto', lineHeight: 1.8 }}>
            Need a quote or consultation? Our team is ready to assist with your electrical engineering requirements.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 48, alignItems: 'flex-start' }}>

          {/* ── Left: Info cards ── */}
          <div className="reveal-left">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
              {INFO.map(info => (
                <div
                  key={info.label}
                  style={{
                    display: 'flex', gap: 16, alignItems: 'flex-start',
                    background: '#F8FAFD',
                    border: '1px solid #E2E8F0',
                    borderRadius: 14, padding: '18px 20px',
                    transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = info.border;
                    e.currentTarget.style.boxShadow  = `0 4px 20px rgba(15,23,42,0.08)`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#E2E8F0';
                    e.currentTarget.style.boxShadow  = 'none';
                  }}
                >
                  <div style={{
                    width: 42, height: 42,
                    background: info.tint, border: `1px solid ${info.border}`,
                    borderRadius: 11,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 18, flexShrink: 0,
                  }}>
                    {info.icon}
                  </div>
                  <div>
                    <div style={{
                      color: info.color, fontWeight: 700, fontSize: 11,
                      letterSpacing: '0.6px', textTransform: 'uppercase',
                      marginBottom: 5, fontFamily: 'Outfit, sans-serif',
                    }}>
                      {info.label}
                    </div>
                    {info.lines.map(line => (
                      <div key={line} style={{ color: '#334155', fontSize: 13.5, lineHeight: 1.65 }}>{line}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #E2E8F0' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.803!2d103.8302!3d1.3521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da17b2a8e2b6cd%3A0x0!2sMid%20View%20City%20Singapore!5e0!3m2!1sen!2ssg!4v1619600000000"
                width="100%" height="180"
                style={{ border: 'none', display: 'block', filter: 'grayscale(0.2) contrast(1.05)' }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="First Choice Engineering Office"
              />
              <div style={{
                padding: '11px 14px', background: '#F8FAFD',
                borderTop: '1px solid #E2E8F0',
                color: '#475569', fontSize: 12,
              }}>
                📍 Mid View City #06-76, 22 Sin Ming Lane, Singapore 573969
              </div>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="reveal-right">
            <div className="card" style={{ padding: 36 }}>
              {/* Top accent */}
              <div style={{
                height: 4,
                background: 'linear-gradient(90deg, #1E3A8A, #2563EB, #0E7490)',
                borderRadius: '16px 16px 0 0',
                margin: '-36px -36px 32px',
              }} />

              <h3 style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 700,
                fontSize: 18, color: '#0F172A', marginBottom: 24,
              }}>
                Send Us a Message
              </h3>

              {submitted && (
                <div style={{
                  background: '#F0FDF4', border: '1px solid #BBF7D0',
                  borderRadius: 10, padding: '13px 16px',
                  color: '#065F46', fontWeight: 600, fontSize: 14,
                  display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20,
                }}>
                  ✅ Message sent! We&apos;ll respond within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={LABEL_STYLE} htmlFor="cf-name">Full Name *</label>
                    <input id="cf-name" type="text" required placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      style={INPUT_STYLE}
                      onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                  <div>
                    <label style={LABEL_STYLE} htmlFor="cf-email">Email Address *</label>
                    <input id="cf-email" type="email" required placeholder="you@company.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      style={INPUT_STYLE}
                      onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={LABEL_STYLE} htmlFor="cf-phone">Phone</label>
                    <input id="cf-phone" type="tel" placeholder="+65 9000 0000"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      style={INPUT_STYLE}
                      onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                  <div>
                    <label style={LABEL_STYLE} htmlFor="cf-service">Service Required</label>
                    <select id="cf-service"
                      value={form.service}
                      onChange={e => setForm({ ...form, service: e.target.value })}
                      style={{ ...INPUT_STYLE, cursor: 'pointer' }}
                      onFocus={focusStyle} onBlur={blurStyle}
                    >
                      <option value="">Choose a service…</option>
                      <option value="testing">Electrical Testing & Commissioning</option>
                      <option value="lv-mv-hv">LV / MV / HV / EHV Services</option>
                      <option value="industrial">Industrial E&I Installation</option>
                      <option value="other">Other / General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={LABEL_STYLE} htmlFor="cf-message">Message *</label>
                  <textarea id="cf-message" rows={5} required
                    placeholder="Describe your project or requirement…"
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ ...INPUT_STYLE, resize: 'vertical', minHeight: 110 }}
                    onFocus={focusStyle} onBlur={blurStyle}
                  />
                </div>

                <button
                  id="cf-submit"
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '14px 24px', fontSize: 15 }}
                >
                  Send Message →
                </button>

                <p style={{ fontSize: 12, color: '#94A3B8', textAlign: 'center', lineHeight: 1.6 }}>
                  We typically respond within one business day. Your information is kept confidential.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
          #contact form > div:first-child,
          #contact form > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
