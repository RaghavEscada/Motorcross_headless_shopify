import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// ─── BRAND STATS ──────────────────────────────────────────────────────────────
const STATS = [
  { value: '71',  unit: 'mi',  label: 'Max Range'     },
  { value: '59',  unit: 'mph', label: 'Top Speed'     },
  { value: '0',   unit: 'g',   label: 'CO₂ Emissions' },
];

// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay } },
});

const fadeIn = (delay = 0) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut', delay } },
});

// ─── COMPONENT ────────────────────────────────────────────────────────────────
const FinalCTA = () => {
  const sectionRef = useRef(null);
  const isInView   = useInView(sectionRef, { once: true, margin: '-8%' });
  const v          = isInView ? 'visible' : 'hidden';

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#050505]"
    >
      {/* ══════════════════════════════════════════════════════════════════════
          BACKGROUND IMAGE — object-center on mobile, object-top on desktop
      ══════════════════════════════════════════════════════════════════════ */}
      <motion.img
        variants={fadeIn(0)}
        initial="hidden"
        animate={v}
        src="/bike.png"
        alt="Volt MotoX in action"
        className="absolute inset-0 w-full h-full
          object-cover object-center md:object-top
          scale-[1.02]"
      />

      {/* ══════════════════════════════════════════════════════════════════════
          CINEMATIC SCRIM — soft, non-destructive
          Goal: darken edges / bottom for readability while keeping photo alive
      ══════════════════════════════════════════════════════════════════════ */}

      {/* ── MOBILE ONLY: dark base overlay — tames the bright sky ─────────── */}
      <div className="md:hidden absolute inset-0 z-10 pointer-events-none bg-[#050505]/20" />

      {/* ── MOBILE ONLY: heavy bottom scrim — content area is clean ──────── */}
      <div className="md:hidden absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #050505 0%, #050505 38%, #050505e0 52%, #05050560 68%, transparent 72%)',
        }}
      />

      {/* ── DESKTOP ONLY: soft bottom fade — preserves mid-photo sky ─────── */}
      <div className="hidden md:block absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #050505 0%, #050505cc 20%, #05050580 34%, transparent 55%)',
        }}
      />

      {/* Left edge vignette — desktop only, for text panel */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden md:block"
        style={{
          background: 'linear-gradient(to right, #050505e6 0%, #05050580 28%, transparent 52%)',
        }}
      />

      {/* Right edge subtle dark — fills empty desktop right without blackout */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden md:block"
        style={{
          background: 'linear-gradient(to left, #050505cc 0%, #05050540 18%, transparent 40%)',
        }}
      />

      {/* Top vignette — only 12% to frame torn-paper edge, very subtle */}
      <div className="absolute top-0 left-0 w-full z-10 pointer-events-none h-28"
        style={{ background: 'linear-gradient(to bottom, #050505aa 0%, transparent 100%)' }}
      />

      {/* ══════════════════════════════════════════════════════════════════════
          MOBILE CONTENT — centered, bottom-anchored
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="md:hidden absolute inset-0 z-20 flex flex-col justify-end px-6 pb-14">

        {/* Badge */}
        <motion.div variants={fadeUp(0.1)} initial="hidden" animate={v}
          className="flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] shadow-[0_0_8px_rgba(132,204,22,0.9)]" />
          <span className="text-[9px] font-bold tracking-[0.32em] uppercase text-[#84cc16]">
            Limited Production · 2025
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2 variants={fadeUp(0.2)} initial="hidden" animate={v}
          className="font-black uppercase text-white leading-[0.92] tracking-tighter
            text-[15vw] mb-4">
          Own The<br />Dirt.<br />Own The<br />Future.
        </motion.h2>

        {/* Subheadline */}
        <motion.p variants={fadeUp(0.3)} initial="hidden" animate={v}
          className="text-white/55 font-light text-[11px] tracking-wider leading-relaxed
            mb-6 max-w-[240px]">
          Hand-crafted performance. Zero emissions. Zero compromise.
        </motion.p>

        {/* CTA */}
        <motion.div variants={fadeUp(0.4)} initial="hidden" animate={v}>
          <button className="group relative inline-flex items-center gap-3
            bg-[#84cc16] text-[#050505]
            px-8 py-4 rounded-sm
            text-[10px] font-black uppercase tracking-[0.22em]
            shadow-[0_0_40px_rgba(132,204,22,0.45),0_8px_24px_rgba(0,0,0,0.5)]
            hover:bg-[#95d926] hover:scale-[1.02] active:scale-[0.98]
            transition-all duration-300">
            Pre-Order Your Volt
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5
              translate-x-0 group-hover:translate-x-1 transition-transform duration-300"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </motion.div>

        {/* Mobile stats row */}
        <motion.div variants={fadeUp(0.5)} initial="hidden" animate={v}
          className="flex gap-6 mt-6 pt-5 border-t border-white/10">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col">
              <div className="flex items-baseline gap-0.5 leading-none mb-0.5">
                <span className="text-2xl font-black text-white tracking-tighter">{s.value}</span>
                <span className="text-[9px] font-bold text-white/50 uppercase">{s.unit}</span>
              </div>
              <span className="text-[7px] font-bold tracking-[0.18em] uppercase text-white/35">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>

      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          DESKTOP CONTENT — split: left panel for copy, right panel for stats
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="hidden md:flex absolute inset-0 z-20 items-end justify-between px-16 pb-20">

        {/* LEFT — headline + CTA */}
        <div className="flex flex-col max-w-lg">
          <motion.div variants={fadeUp(0.1)} initial="hidden" animate={v}
            className="flex items-center gap-2 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] shadow-[0_0_8px_rgba(132,204,22,0.9)]" />
            <span className="text-[9px] font-bold tracking-[0.35em] uppercase text-[#84cc16]">
              Limited Production · 2025
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp(0.2)} initial="hidden" animate={v}
            className="font-black uppercase text-white leading-[0.93] tracking-tighter
              text-[6.5vw] lg:text-[5.5vw] mb-5">
            Own The Dirt.<br />Own The Future.
          </motion.h2>

          <motion.p variants={fadeUp(0.3)} initial="hidden" animate={v}
            className="text-white/50 font-light text-sm tracking-wider leading-relaxed mb-8 max-w-xs">
            Hand-crafted performance. Zero emissions. Zero compromise.
          </motion.p>

          <motion.div variants={fadeUp(0.4)} initial="hidden" animate={v}>
            <button className="group relative inline-flex items-center gap-4
              bg-[#84cc16] text-[#050505]
              px-11 py-4 rounded-sm
              text-[10px] font-black uppercase tracking-[0.22em]
              shadow-[0_0_50px_rgba(132,204,22,0.4),0_10px_30px_rgba(0,0,0,0.5)]
              hover:shadow-[0_0_80px_rgba(132,204,22,0.6)] hover:bg-[#95d926]
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-300">
              Pre-Order Your Volt
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4
                translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </motion.div>
        </div>

        {/* RIGHT — vertical stat stack, fills empty right side */}
        <motion.div variants={fadeIn(0.35)} initial="hidden" animate={v}
          className="flex flex-col items-end gap-8 mb-1">
          {/* Thin green top accent */}
          <div className="w-px h-14 bg-gradient-to-b from-[#84cc16]/80 to-transparent self-end" />

          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp(0.3 + i * 0.1)}
              initial="hidden"
              animate={v}
              className="flex flex-col items-end"
            >
              <div className="flex items-baseline gap-1 leading-none mb-1">
                <span className="text-4xl lg:text-5xl font-black text-white tracking-tighter leading-none">
                  {s.value}
                </span>
                <span className="text-sm font-bold text-white/50 uppercase">{s.unit}</span>
              </div>
              <span className="text-[8px] font-bold tracking-[0.28em] uppercase text-white/40">
                {s.label}
              </span>
            </motion.div>
          ))}

          {/* Bottom accent */}
          <div className="w-px h-8 bg-gradient-to-b from-[#84cc16]/40 to-transparent self-end" />
        </motion.div>

      </div>


    </section>
  );
};

export default FinalCTA;
