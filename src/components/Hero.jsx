import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Hero = () => {
  const [introState, setIntroState] = useState('waiting');
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  // Intro Logic
  useEffect(() => {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection && ['slow-2g', '2g', '3g'].includes(connection.effectiveType)) {
      setIntroState('done');
      return;
    }
    const idleTimer = setTimeout(() => {
      setIntroState((prev) => (prev === 'waiting' ? 'fading' : prev));
    }, 6000);
    return () => clearTimeout(idleTimer);
  }, []);

  useEffect(() => {
    if (introState === 'fading') {
      const fadeTimer = setTimeout(() => setIntroState('done'), 1500); 
      return () => clearTimeout(fadeTimer);
    }
  }, [introState]);

  const handleStart = (e) => {
    if (introState !== 'waiting') return;
    if (e.type === 'keydown' && e.key !== 'Enter') return;
    setIntroState('playing');
    if (videoRef.current) {
      videoRef.current.play().catch(() => setIntroState('fading'));
    }
  };

  const handleSkip = (e) => {
    e.stopPropagation(); 
    setIntroState('fading');
  };

  // GSAP Entrance Animation — runs once after intro is done
  useGSAP(() => {
    if (introState === 'done') {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 0.8 } });
      tl.from('.animate-gsap', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        force3D: true,
        clearProps: 'all',
      });
    }
  }, { scope: containerRef, dependencies: [introState] });

  return (
    <div ref={containerRef}>
      {/* =========================================
          THE INTRO VIDEO OVERLAY
      ========================================= */}
      {introState !== 'done' && (
        <div 
          className={`fixed inset-0 z-[100] bg-[#050505] transition-opacity duration-[1500ms] ease-in-out cursor-pointer outline-none ${introState === 'fading' ? 'opacity-0' : 'opacity-100'}`}
          onClick={handleStart}
          onKeyDown={handleStart}
          tabIndex={0}
          autoFocus
        >
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            playsInline
            onEnded={() => setIntroState('fading')}
          >
            <source src="/VOLTMOTOX-MOBILE.mp4" media="(max-width: 768px)" type="video/mp4" />
            <source src="/VOLTMOTOX-DESKTOP.mp4" type="video/mp4" />
          </video>

          <button 
            onClick={handleSkip}
            className="absolute top-6 right-6 md:top-8 md:right-8 z-[110] text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-white/80 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
          >
            Skip Intro
          </button>

          {introState === 'waiting' && (
            <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-[110] pointer-events-none">
              <p className="text-white/90 text-[10px] md:text-xs tracking-[0.2em] uppercase animate-pulse drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                Click or press Enter to begin
              </p>
            </div>
          )}
        </div>
      )}

      {/* =========================================
          HERO SECTION (Desktop Locked / Mobile Overhaul)
      ========================================= */}
      <section className="relative h-screen w-full overflow-hidden bg-[#050505] flex flex-col justify-between">

        {/* LAYER 0: STUDIO FLOOR GRADIENT */}
        <div className="absolute bottom-0 left-0 w-full h-[65%] md:h-[60%] bg-gradient-to-t from-[#84cc16]/15 via-[#050505]/80 md:via-[#050505]/50 to-transparent z-0 pointer-events-none"></div>
        
        {/* LAYER 0b: RADIAL GREEN SPOTLIGHT — enhanced on mobile */}
        <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[90%] md:w-[70%] h-[260px] md:h-[200px] bg-[#84cc16]/10 blur-[100px] md:blur-[80px] rounded-[100%] z-0 pointer-events-none"></div>

        {/* LAYER 1: BACKGROUND MASSIVE TEXT */}
        <div className="absolute top-[30%] md:top-[45%] left-0 w-full -translate-y-1/2 flex items-center justify-center z-0 pointer-events-none overflow-hidden">
          <h1 
            className="text-[24vw] md:text-[18vw] font-['Anton'] font-normal uppercase tracking-[0.12em] ml-[0.5em] leading-none select-none bg-gradient-to-b from-white/80 via-gray-500/60 to-[#0a0a0a] bg-clip-text text-transparent drop-shadow-xl will-change-transform"
          >
            NEW ERA
          </h1>
        </div>

        {/* LAYER 2: THE VEHICLE
            Mobile:  130vw viewport-width, shifted right via -translate-x-[45%]
                     Breaks out of all container padding — no gaps.
            Desktop: centered, w-[65%], max-w-6xl — UNCHANGED
        */}
        <div className="
          absolute z-10 pointer-events-none
          top-[38%] left-1/2 -translate-x-[45%] w-[130vw] max-w-none
          md:top-[58%] md:left-1/2 md:-translate-x-1/2 md:w-[65%] md:max-w-6xl
          -translate-y-1/2 flex items-center
        ">
          <img 
            src="/voltmotox.png" 
            alt="Premium Vehicle" 
            className="w-full object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)] md:drop-shadow-[0_40px_70px_rgba(0,0,0,0.9)] will-change-transform"
          />
        </div>

        {/* TOP SPACER FOR FLEX LAYOUT */}
        <div className="h-24 md:h-32 w-full"></div>

        {/* LAYER 3: BOTTOM CONTENT */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 pb-10 md:pb-12 mt-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 md:gap-12 pb-2">

            {/* ── BOTTOM LEFT ── */}
            <div className="max-w-md w-full animate-gsap will-change-transform">
              <p className="text-white/70 md:text-white/60 text-[11px] md:text-sm font-light leading-relaxed mb-6 md:mb-6 pr-4">
                Choose from our exclusive lineup of premium electric motorcycles. Zero emissions, instant torque, uncompromising design.
              </p>
              <button className="inline-block bg-white text-[#050505] px-10 py-3.5 md:py-3 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] hover:bg-gray-200 transition-all rounded-sm shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
                Explore Inventory
              </button>
            </div>

            {/* ── BOTTOM RIGHT ── */}
            <div className="text-left md:text-right flex flex-col items-start md:items-end w-full mt-4 md:mt-0">
              {/* Mobile: Anton-weight headline. Desktop: existing font-black preserved */}
              <h2 className="animate-gsap w-full font-black uppercase tracking-tighter text-white mb-5 md:mb-4 leading-[1.05] md:leading-[1.1] will-change-transform
                text-4xl md:text-5xl lg:text-5xl">
                Find The Perfect <br className="hidden md:block"/> Ride For You
              </h2>
              <button className="animate-gsap flex items-center gap-3 text-white text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase hover:text-[#84cc16] transition-colors group will-change-transform">
                Book a Test Ride 
                <ArrowRight size={16} className="text-[#84cc16] group-hover:translate-x-2 transition-transform" />
              </button>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
};

export default Hero;