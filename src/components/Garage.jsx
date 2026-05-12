import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── DATA MODEL ───────────────────────────────────────────────────────────────
const MODELS = [
  {
    id: 'ultra-bee',
    name: 'Ultra Bee',
    specs: [
      { label: 'MAX POWER',   value: '21 kW'     },
      { label: 'TOP SPEED',   value: '59 mph'    },
      { label: 'CURB WEIGHT', value: '195 lbs'   },
      { label: 'MAX RANGE',   value: '71.5 mi'   },
      { label: 'SEAT HEIGHT', value: '35.8 in'   },
    ],
    image: '/UBG.webp',
  },
  {
    id: 'light-bee',
    name: 'Light Bee X',
    specs: [
      { label: 'MAX POWER',   value: '8.0 kW'    },
      { label: 'TOP SPEED',   value: '46.6 mph'  },
      { label: 'CURB WEIGHT', value: '125.6 lbs' },
      { label: 'MAX RANGE',   value: '46.6 mi'   },
      { label: 'SEAT HEIGHT', value: '32.6 in'   },
    ],
    image: '/lbx-blue.webp',
  },
  {
    id: 'hyper-bee',
    name: 'Hyper Bee',
    specs: [
      { label: 'MAX POWER',   value: '5.0 kW'    },
      { label: 'TOP SPEED',   value: '34 mph'    },
      { label: 'CURB WEIGHT', value: '85.9 lbs'  },
      { label: 'MAX RANGE',   value: '31 mi'     },
      { label: 'SEAT HEIGHT', value: '26.9 in'   },
    ],
    image: '/hb-yellow.webp',
  },
];

// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────
// Mobile  — fast fade only (no translate, prevents jank on low-end devices)
const mobileFade = {
  initial:  { opacity: 0 },
  animate:  { opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } },
  exit:     { opacity: 0, transition: { duration: 0.2, ease: 'easeIn'  } },
};

// Desktop — opposing slide + fade
const desktopLeft = {
  initial:  { x: -50, opacity: 0 },
  animate:  { x: 0,   opacity: 1, transition: { duration: 0.45, ease: 'easeOut' } },
  exit:     { x: -50, opacity: 0, transition: { duration: 0.22, ease: 'easeIn'  } },
};
const desktopRight = {
  initial:  { x:  50, opacity: 0 },
  animate:  { x: 0,   opacity: 1, transition: { duration: 0.45, ease: 'easeOut' } },
  exit:     { x:  50, opacity: 0, transition: { duration: 0.22, ease: 'easeIn'  } },
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────
const Garage = () => {
  const [activeId, setActiveId] = useState(MODELS[0].id);
  const model = MODELS.find((m) => m.id === activeId);

  return (
    /* Root: strict 100dvh, no scroll ─────────────────────────────────────── */
    <section className="h-[100dvh] w-full bg-[#050505] overflow-hidden flex flex-col">

      {/* ── TABS ─────────────────────────────────────────────────────────── */}
      <div className="flex justify-center gap-6 md:gap-14 pt-8 md:pt-10 pb-4 md:pb-8 shrink-0 mt-4 md:mt-0">
        {MODELS.map((m) => {
          const active = m.id === activeId;
          return (
            <button
              key={m.id}
              onClick={() => setActiveId(m.id)}
              className="relative flex flex-col items-center pb-2.5 focus:outline-none"
            >
              <span className={`text-[10px] md:text-sm tracking-widest uppercase font-bold
                transition-colors duration-300
                ${active ? 'text-white' : 'text-white/40 hover:text-white/70'}`}>
                {m.name}
              </span>
              {/* Animated underline */}
              <motion.span
                layout
                className="absolute bottom-0 left-0 h-[1.5px] bg-[#84cc16]"
                initial={false}
                animate={{ width: active ? '100%' : '0%' }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </button>
          );
        })}
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          DESKTOP — asymmetric 12-col grid (col-5 specs / col-7 bike)
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="hidden md:grid md:grid-cols-12 md:gap-8 flex-1 min-h-0 px-12 lg:px-20 pb-12">

        {/* LEFT — Specs panel (col-span-5) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`specs-${activeId}`}
            className="md:col-span-5 flex flex-col justify-center"
            variants={desktopLeft}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* Section label */}
            <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-3">
              Model
            </p>

            {/* Model name */}
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter
              text-white leading-[1.0] mb-8 lg:mb-10">
              {model.name}
            </h2>

            {/* Spec rows */}
            <div className="flex flex-col w-full max-w-xs">
              {model.specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className={`flex items-center justify-between py-3 lg:py-4
                    ${i < model.specs.length - 1 ? 'border-b border-white/10' : ''}`}
                >
                  <span className="text-[9px] md:text-[10px] text-white/50 tracking-widest uppercase">
                    {spec.label}
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl md:text-2xl font-black text-white uppercase leading-none">
                      {spec.value.split(' ')[0]}
                    </span>
                    <span className="text-[10px] md:text-[12px] font-bold text-white/70 uppercase">
                      {spec.value.split(' ').slice(1).join(' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button className="mt-8 lg:mt-10 self-start text-[10px] font-bold tracking-widest
              uppercase text-[#84cc16] hover:text-white transition-colors duration-300">
              CONFIGURE MODEL →
            </button>
          </motion.div>
        </AnimatePresence>

        {/* RIGHT — Bike panel (col-span-7) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`bike-${activeId}`}
            className="md:col-span-7 flex items-center justify-center relative overflow-hidden"
            variants={desktopRight}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* Green glow */}
            <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2
              w-[70%] h-[200px] bg-[#84cc16]/8 blur-[90px] rounded-full pointer-events-none" />
            {/* Bike — scaled up and pulled toward center */}
            <img
              src={model.image}
              alt={model.name}
              className="relative z-10 w-[120%] scale-110 -translate-x-8 object-contain
                drop-shadow-[0_40px_80px_rgba(0,0,0,0.85)]"
            />
          </motion.div>
        </AnimatePresence>

      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          MOBILE — flex-col, bike dominates, compact specs below
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="md:hidden flex flex-col flex-1 min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={`mobile-${activeId}`}
            className="flex flex-col flex-1 min-h-0 overflow-hidden"
            variants={mobileFade}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* Model name — hidden on mobile (active tab acts as title), shown on desktop */}
            <div className="hidden md:block px-6 pt-3 pb-1 shrink-0">
              <h2 className="text-2xl font-black uppercase tracking-tighter text-white leading-none">
                {model.name}
              </h2>
            </div>

            {/* BIKE — flex-1 so it fills all available space between title area and specs */}
            <div className="relative flex-1 flex items-center justify-center w-[110vw] -translate-x-4 -my-2 min-h-0">
              <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2
                w-3/4 h-[100px] bg-[#84cc16]/8 blur-[60px] rounded-full z-0 pointer-events-none" />
              <img
                src={model.image}
                alt={model.name}
                className="relative z-10 w-full h-full object-contain scale-[1.15]
                  drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
              />
            </div>

            {/* SPECS — compact rows, no unnecessary margins */}
            <div className="flex flex-col shrink-0 px-6 pt-1 pb-4">
              <div className="flex flex-col">
                {model.specs.map((spec, i) => (
                  <div
                    key={spec.label}
                    className={`flex items-center justify-between py-[7px]
                      ${i < model.specs.length - 1 ? 'border-b border-white/10' : ''}`}
                  >
                    <span className="text-[8px] text-white/50 tracking-widest uppercase">
                      {spec.label}
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-base font-black text-white uppercase leading-none">
                        {spec.value.split(' ')[0]}
                      </span>
                      <span className="text-[8px] font-bold text-white/70 uppercase">
                        {spec.value.split(' ').slice(1).join(' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile CTA */}
              <button className="self-start text-[9px] font-bold tracking-widest
                uppercase text-[#84cc16] hover:text-white transition-colors duration-300 mt-3">
                CONFIGURE MODEL →
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
};

export default Garage;
