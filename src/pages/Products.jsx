import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    id:    'light-bee-x',
    name:  'Light Bee X',
    tag:   'Lightweight Enduro',
    desc:  'The ultimate lightweight electric dirt bike. Agile, powerful, and ready to conquer any terrain. At just 125 lbs, it goes where no conventional bike can.',
    specs: [
      { label: 'Power',    value: '8.0 kW'  },
      { label: 'Range',    value: '46.6 mi' },
      { label: 'Weight',   value: '125 lbs' },
      { label: 'Top Speed',value: '46.6 mph'},
    ],
    img:   '/lbx-blue.webp',
    color: '#0055FF',
    handle:'light-bee-x',
  },
  {
    id:    'ultra-bee',
    name:  'Ultra Bee',
    tag:   'Performance Beast',
    desc:  'Maximum torque. Maximum range. The Ultra Bee delivers 21 kW of raw electric power with 71.5 miles of range — built for riders who refuse to compromise.',
    specs: [
      { label: 'Power',    value: '21 kW'   },
      { label: 'Range',    value: '71.5 mi' },
      { label: 'Weight',   value: '195 lbs' },
      { label: 'Top Speed',value: '59 mph'  },
    ],
    img:   '/UBG.webp',
    color: '#84cc16',
    handle:'ultra-bee',
  },
  {
    id:    'hyper-bee',
    name:  'Hyper Bee',
    tag:   'Urban Explorer',
    desc:  'Compact, nimble, and unstoppable in the urban jungle. The Hyper Bee is the lightest in the range — perfect for tight trails and first-time electric riders.',
    specs: [
      { label: 'Power',    value: '5.0 kW'  },
      { label: 'Range',    value: '31 mi'   },
      { label: 'Weight',   value: '85.9 lbs'},
      { label: 'Top Speed',value: '34 mph'  },
    ],
    img:   '/hb-yellow.webp',
    color: '#FFD700',
    handle:'hyper-bee',
  },
];

export default function Products() {
  const containerRef = useRef();

  useGSAP(() => {
    const items = gsap.utils.toArray('.product-item');
    items.forEach((item, i) => {
      const img  = item.querySelector('.product-img');
      const text = item.querySelector('.product-text');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      });
      tl.from(img,  { x: i % 2 === 0 ? -80 : 80, opacity: 0, duration: 1,   ease: 'power3.out' })
        .from(text, { x: i % 2 === 0 ? 80 : -80,  opacity: 0, duration: 1,   ease: 'power3.out' }, '-=0.8');
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-[#050505] text-white overflow-hidden">

      {/* ── PAGE HEADER ─────────────────────────────────────────────────────── */}
      <section className="pt-40 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
        <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-[#84cc16] mb-5">
          Electric Lineup
        </p>
        <h1 className="text-[14vw] md:text-[8vw] font-black uppercase tracking-tighter leading-[0.88]">
          Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/50 to-white">Arsenal</span>
        </h1>
        <p className="text-white/40 text-base font-light mt-6 max-w-xl leading-relaxed">
          Three machines. One mission. Choose your weapon.
        </p>
      </section>

      {/* ── PRODUCT SECTIONS ────────────────────────────────────────────────── */}
      <div className="border-t border-white/[0.07]">
        {PRODUCTS.map((product, index) => {
          const isOdd = index % 2 !== 0;
          return (
            <div
              key={product.id}
              className="product-item border-b border-white/[0.07] py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto"
            >
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center
                ${isOdd ? 'md:[&>*:first-child]:order-2' : ''}`}>

                {/* Image */}
                <div className={`product-img relative ${isOdd ? 'md:order-2' : ''}`}>
                  <div
                    className="absolute inset-0 blur-[120px] opacity-15 rounded-full pointer-events-none"
                    style={{ backgroundColor: product.color }}
                  />
                  <img
                    src={product.img}
                    alt={product.name}
                    className="relative z-10 w-full object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)]
                      hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>

                {/* Text */}
                <div className={`product-text space-y-6 ${isOdd ? 'md:order-1' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: product.color }} />
                    <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/40">
                      {product.tag}
                    </span>
                  </div>

                  <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[1.0]">
                    {product.name}
                  </h2>

                  <p className="text-white/50 text-base md:text-lg font-light leading-relaxed max-w-md">
                    {product.desc}
                  </p>

                  {/* Spec grid */}
                  <div className="grid grid-cols-2 gap-px border border-white/[0.08] mt-4">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="flex flex-col p-4 border border-white/[0.06]">
                        <span className="text-[8px] font-bold tracking-[0.25em] uppercase text-white/30 mb-1">
                          {spec.label}
                        </span>
                        <span className="text-xl font-black text-white tracking-tight">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-2">
                    <Link
                      to="/shop"
                      className="inline-block bg-white text-black px-8 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm hover:bg-[#CCFF00] transition-colors"
                    >
                      Configure & Buy
                    </Link>
                    <Link
                      to={`/product/${product.handle}`}
                      className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors"
                    >
                      View Specs →
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* ── BOTTOM CTA ──────────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-20 max-w-7xl mx-auto text-center">
        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">
          Can't decide? Visit us in store.
        </h3>
        <p className="text-white/40 text-sm font-light mb-8">
          Book a free test ride at our Manchester showroom and feel the difference.
        </p>
        <Link
          to="/about"
          className="inline-block border border-white/20 text-white px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-white hover:text-black transition-colors"
        >
          Find Our Showroom
        </Link>
      </section>

    </div>
  );
}

