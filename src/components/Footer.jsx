import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#050505] border-t border-white/[0.07]">

      {/* ── MAIN FOOTER BODY ────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20
        grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

        {/* BRAND COLUMN */}
        <div className="flex flex-col gap-6">
          <img src="/logo.png" alt="Volt MotoX" className="h-10 w-auto object-contain object-left" />
          <p className="text-white/40 text-sm font-light leading-relaxed max-w-xs">
            Premium electric motorcycles engineered for the modern rider.
            Zero emissions. Instant torque. Uncompromising design.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] shadow-[0_0_6px_rgba(132,204,22,0.8)]" />
            <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#84cc16]">
              Manchester, UK · Test Rides Available
            </span>
          </div>
        </div>

        {/* NAVIGATION COLUMN */}
        <div className="flex flex-col gap-4">
          <p className="text-[8px] font-bold tracking-[0.3em] uppercase text-white/30 mb-1">
            Navigate
          </p>
          {[
            { label: 'Home',     to: '/'         },
            { label: 'Products', to: '/products' },
            { label: 'Shop',     to: '/shop'     },
            { label: 'About',    to: '/about'    },
          ].map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="text-sm text-white/50 hover:text-white transition-colors w-fit"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* CONTACT / INFO COLUMN */}
        <div className="flex flex-col gap-4">
          <p className="text-[8px] font-bold tracking-[0.3em] uppercase text-white/30 mb-1">
            Contact
          </p>
          <a
            href="mailto:hello@voltmotox.com"
            className="text-sm text-white/50 hover:text-white transition-colors w-fit"
          >
            hello@voltmotox.com
          </a>
          <a
            href="tel:+441614960000"
            className="text-sm text-white/50 hover:text-white transition-colors w-fit"
          >
            +44 161 496 0000
          </a>

          <div className="mt-4 pt-4 border-t border-white/[0.07]">
            <p className="text-[8px] font-bold tracking-[0.3em] uppercase text-white/30 mb-3">
              Follow
            </p>
            <div className="flex items-center gap-5">
              {/* Instagram */}
              <a href="#" aria-label="Instagram" className="text-white/40 hover:text-white transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {/* X / Twitter */}
              <a href="#" aria-label="X (Twitter)" className="text-white/40 hover:text-white transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* YouTube */}
              <a href="#" aria-label="YouTube" className="text-white/40 hover:text-white transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* ── LEGAL BAR ────────────────────────────────────────────────────────── */}
      <div className="border-t border-white/[0.05] px-6 md:px-12 py-4
        flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-[8px] font-medium tracking-[0.2em] uppercase text-white/20">
          © {year} Volt MotoX Ltd · All Rights Reserved
        </p>
        <div className="flex items-center gap-6">
          {['Privacy Policy', 'Terms & Conditions', 'Cookie Policy'].map((t) => (
            <a key={t} href="#" className="text-[8px] font-medium tracking-[0.18em] uppercase text-white/20 hover:text-white/50 transition-colors">
              {t}
            </a>
          ))}
        </div>
      </div>

    </footer>
  );
};

export default Footer;
