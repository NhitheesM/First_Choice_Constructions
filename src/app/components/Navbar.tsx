'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    { href: '#home',     label: 'Home' },
    { href: '#about',    label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#values',   label: 'Values' },
    { href: '#contact',  label: 'Contact' },
  ];

  return (
    <>
      <nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          transition: 'all 0.35s ease',
          background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(16px)',
          borderBottom: scrolled ? '1px solid #E2E8F0' : '1px solid rgba(226,232,240,0.6)',
          boxShadow: scrolled ? '0 2px 24px rgba(15,23,42,0.08)' : 'none',
          padding: scrolled ? '12px 0' : '18px 0',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <a
            href="#home"
            onClick={e => { e.preventDefault(); scrollTo('#home'); }}
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <div style={{
              width: 40, height: 40,
              background: 'linear-gradient(135deg, #1E3A8A, #2563EB)',
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
              boxShadow: '0 4px 12px rgba(30,58,138,0.25)',
            }}>
              ⚡
            </div>
            <div>
              <div style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 800,
                fontSize: 16, color: '#0F172A', lineHeight: 1.1,
              }}>
                First Choice
              </div>
              <div style={{
                fontFamily: 'Outfit, sans-serif', fontWeight: 500,
                fontSize: 10, color: '#64748B',
                letterSpacing: '1.5px', textTransform: 'uppercase',
              }}>
                Engineering & Construction
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="desk-nav" style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={e => { e.preventDefault(); scrollTo(link.href); }}
                style={{
                  color: '#334155', fontSize: 14, fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  position: 'relative',
                  paddingBottom: 2,
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#1E3A8A')}
                onMouseLeave={e => (e.currentTarget.style.color = '#334155')}
              >
                {link.label}
              </a>
            ))}
            <button
              id="nav-cta"
              className="btn-primary"
              onClick={() => scrollTo('#contact')}
              style={{ padding: '9px 20px', fontSize: 13 }}
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            id="nav-hamburger"
            className="mobile-ham"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: 'none', border: 'none',
              cursor: 'pointer', fontSize: 22,
              color: '#0F172A', padding: 6,
              display: 'none',
            }}
            aria-label="Menu"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{
            background: '#FFFFFF',
            borderTop: '1px solid #E2E8F0',
            padding: '16px 24px 24px',
          }}>
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={e => { e.preventDefault(); scrollTo(link.href); }}
                style={{
                  display: 'block', padding: '13px 0',
                  borderBottom: '1px solid #F1F5F9',
                  color: '#1E293B', fontSize: 15, fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </a>
            ))}
            <button
              className="btn-primary"
              onClick={() => scrollTo('#contact')}
              style={{ marginTop: 18, width: '100%', justifyContent: 'center' }}
            >
              Get a Quote
            </button>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desk-nav { display: none !important; }
          .mobile-ham { display: block !important; }
        }
      `}</style>
    </>
  );
}
