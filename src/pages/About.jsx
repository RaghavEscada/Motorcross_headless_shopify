import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VALUES = [
  { label: 'Founded',    value: '2022'         },
  { label: 'HQ',         value: 'Manchester'   },
  { label: 'Emissions',  value: '0g CO₂'       },
  { label: 'Models',     value: '3 + Counting' },
];

export default function About() {
  const containerRef = useRef();

  useGSAP(() => {
    const reveals = gsap.utils.toArray('.reveal-text');
    reveals.forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      });
    });

    gsap.from('.about-bike', {
      scrollTrigger: {
        trigger: '.about-bike',
        start: 'top 80%',
        scrub: 1,
      },
      y: 120,
      scale: 0.95,
      duration: 2,
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-[#050505] text-white overflow-hidden">

      {/* ── HERO INTRO ──────────────────────────────────────────────────────── */}
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="reveal-text">
          <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-[#84cc16] mb-6">
            Our Story
          </p>
          <h1 className="text-[15vw] md:text-[9vw] font-black uppercase tracking-tighter leading-[0.9] mb-8">
            Redefine<br />The Ride.
          </h1>
        </div>
        <div className="reveal-text max-w-2xl ml-auto mt-8 md:mt-0">
          <div className="w-12 h-[1px] bg-white/20 mb-6" />
          <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed">
            We are Volt MotoX — born in Manchester, engineered for the edge of electric off-road performance. We replace noise with instant, bone-snapping torque.
          </p>
        </div>
      </section>

      {/* ── VALUE STRIP ─────────────────────────────────────────────────────── */}
      <section className="border-y border-white/[0.07] px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.07]">
          {VALUES.map((v) => (
            <div key={v.label} className="flex flex-col py-10 px-6 md:px-8">
              <span className="text-3xl md:text-4xl font-black text-white tracking-tighter leading-none mb-2">
                {v.value}
              </span>
              <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/30">
                {v.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 1: MISSION ──────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Bike image */}
          <div className="order-2 md:order-1 relative">
            <div className="absolute inset-0 bg-[#84cc16] blur-[120px] opacity-10 rounded-full" />
            <img
              src="/bike.png"
              alt="Volt MotoX in action"
              className="about-bike relative z-10 w-full object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.8)]"
            />
          </div>

          {/* Text */}
          <div className="order-1 md:order-2 space-y-6 reveal-text">
            <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-white/30">
              Mission
            </p>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[1.05]">
              Not To Iterate.<br />
              <span className="text-[#84cc16]">To Dominate.</span>
            </h2>
            <p className="text-lg text-white/50 font-light leading-relaxed max-w-md">
              We strip away the unnecessary to leave only the raw, unadulterated essence of power and precision. Every gram of weight. Every watt of power. Every line of design — purposeful.
            </p>
          </div>

        </div>
      </section>

      {/* ── SECTION 2: PHILOSOPHY ───────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/[0.07]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div className="space-y-6 reveal-text">
            <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-white/30">
              Philosophy
            </p>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[1.05]">
              Silence Is<br />The New Loud.
            </h2>
            <p className="text-lg text-white/50 font-light leading-relaxed max-w-md">
              The revolution is quiet. No roar, no exhaust — just pure, immediate acceleration that pins you to the seat and grins back at you.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-3 mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#84cc16] hover:text-white transition-colors"
            >
              Explore The Range
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Desaturated image */}
          <div className="relative reveal-text">
            <img
              src="/UBG.webp"
              alt="Ultra Bee G electric motorcycle"
              className="w-full object-cover rounded-2xl saturate-0 hover:saturate-100 transition-all duration-700 drop-shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* ── BOTTOM CTA STRIP ────────────────────────────────────────────────── */}
      <section className="border-t border-white/[0.07] px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter reveal-text">
              Ready to ride electric?
            </h3>
            <p className="text-white/40 text-sm mt-2 font-light">
              Book a test ride at our Manchester showroom.
            </p>
          </div>
          <Link
            to="/shop"
            className="shrink-0 bg-[#CCFF00] text-black px-10 py-4 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm hover:bg-white transition-colors"
          >
            Visit The Store →
          </Link>
        </div>
      </section>

    </div>
  );
}

