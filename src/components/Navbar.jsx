import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const overlayRef = useRef(null);
  const linksRef   = useRef(null);
  const navRef     = useRef(null);
  const location   = useLocation();

  // Track scroll for glassmorphism effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Animate overlay open/close
  useGSAP(() => {
    if (!overlayRef.current || !linksRef.current) return;
    if (isMenuOpen) {
      gsap.set(overlayRef.current, { display: 'flex' });
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power3.out' });
      gsap.fromTo(
        linksRef.current.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power4.out', stagger: 0.08, delay: 0.15, force3D: true }
      );
    } else {
      gsap.to(overlayRef.current, {
        opacity: 0, duration: 0.3, ease: 'power3.in',
        onComplete: () => { if (overlayRef.current) gsap.set(overlayRef.current, { display: 'none' }); },
      });
    }
  }, { dependencies: [isMenuOpen] });

  const navLinks = [
    { name: 'Home',     path: '/'         },
    { name: 'Products', path: '/products' },
    { name: 'Shop',     path: '/shop'     },
    { name: 'About',    path: '/about'    },
  ];

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      {/* ── FULL-SCREEN MOBILE OVERLAY ─────────────────────────────────────── */}
      <div
        ref={overlayRef}
        style={{ display: 'none' }}
        className="fixed inset-0 z-[200] bg-[#050505]/97 backdrop-blur-2xl flex-col justify-center items-center"
      >
        <button
          onClick={() => setIsMenuOpen(false)}
          aria-label="Close menu"
          className="absolute top-6 right-6 w-10 h-10 flex flex-col justify-center items-center gap-[5px]"
        >
          <span className="block w-6 h-[1.5px] bg-white rotate-45 translate-y-[3.5px]" />
          <span className="block w-6 h-[1.5px] bg-white -rotate-45 -translate-y-[3.5px]" />
        </button>

        <nav ref={linksRef} className="flex flex-col items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={`text-[11vw] font-['Anton'] uppercase tracking-widest transition-colors py-2
                ${isActive(link.path) ? 'text-[#CCFF00]' : 'text-white/70 hover:text-white'}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-10">
            <Link
              to="/shop"
              onClick={() => setIsMenuOpen(false)}
              className="inline-block bg-[#CCFF00] text-[#050505] px-12 py-4 text-[11px] font-black uppercase tracking-[0.25em] rounded-sm"
            >
              Visit Store →
            </Link>
          </div>
        </nav>

        <p className="absolute bottom-10 text-[8px] tracking-[0.3em] uppercase text-white/20">
          © {new Date().getFullYear()} Volt MotoX
        </p>
      </div>

      {/* ── MAIN NAVBAR ───────────────────────────────────────────────────────── */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 transition-all duration-500
          ${scrolled
            ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
            : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* LOGO */}
          <Link to="/" className="flex items-center cursor-pointer shrink-0">
            <img src="/logo.png" alt="Volt MotoX" className="h-12 md:h-14 w-auto object-contain" />
          </Link>

          {/* CENTER LINKS — desktop */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-[10px] font-bold tracking-[0.2em] uppercase transition-colors pb-1
                  ${isActive(link.path)
                    ? 'text-[#CCFF00] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#CCFF00]'
                    : 'text-white/60 hover:text-white'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Cart button */}
            <button
              aria-label="Open cart"
              onClick={() => document.getElementById('cart')?.showModal()}
              className="hidden md:flex items-center gap-2 text-[10px] font-bold tracking-[0.15em] uppercase text-white/60 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              Cart
            </button>

            <Link
              to="/shop"
              className="bg-white text-black px-5 py-2 md:px-6 md:py-2.5 text-[10px] font-black tracking-[0.15em] uppercase rounded-sm hover:bg-[#CCFF00] hover:text-black transition-colors"
            >
              Shop Now
            </Link>

            {/* HAMBURGER — mobile */}
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden flex flex-col justify-center items-center gap-[5px] w-8 h-8"
            >
              <span className="block w-5 h-[1.5px] bg-white" />
              <span className="block w-6 h-[1.5px] bg-white" />
              <span className="block w-4 h-[1.5px] bg-white" />
            </button>
          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;