import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Shop() {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.shop-header', {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power4.out',
      delay: 0.1,
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-[#050505] text-white overflow-hidden">

      {/* ── PAGE HEADER ──────────────────────────────────────────────────────── */}
      <section className="pt-40 pb-12 px-6 md:px-12 max-w-7xl mx-auto shop-header">
        <p className="text-[9px] font-bold tracking-[0.35em] uppercase text-[#84cc16] mb-5">
          Official Gear
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-10">
          <h1 className="text-[14vw] md:text-[7vw] font-black uppercase tracking-tighter leading-[0.88]">
            The <span className="text-[#CCFF00]">Store</span>
          </h1>
          <p className="text-white/40 text-sm font-light max-w-xs leading-relaxed">
            Authentic Volt MotoX merchandise and accessories. Only available here.
          </p>
        </div>
      </section>

      {/* ── PRODUCT GRID ─────────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          <shopify-list-context type="product" query="products" first="12">
            <template dangerouslySetInnerHTML={{ __html: `
              <div
                class="shop-product-card group cursor-pointer"
                onclick="window.location.href='/product/' + this.dataset.handle"
                shopify-attr--data-handle="product.handle"
              >
                <!-- IMAGE CONTAINER -->
                <div class="relative bg-zinc-900/40 aspect-square rounded-lg mb-4 overflow-hidden
                  border border-white/[0.06] hover:border-white/20 transition-colors duration-500
                  flex items-center justify-center p-6">

                  <!-- Hover overlay -->
                  <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10"></div>

                  <!-- Product image -->
                  <shopify-media
                    query="product.featuredImage"
                    class="w-full h-full object-contain relative z-0
                      group-hover:scale-105 transition-transform duration-700 ease-out"
                  ></shopify-media>

                  <!-- Add to Cart hover button -->
                  <button
                    onclick="event.stopPropagation(); document.getElementById('cart').addLine(event).showModal();"
                    class="absolute bottom-4 left-4 right-4 z-20
                      translate-y-3 opacity-0
                      group-hover:translate-y-0 group-hover:opacity-100
                      transition-all duration-300
                      bg-[#CCFF00] text-black font-black uppercase tracking-widest text-[10px]
                      py-3 px-4 rounded-sm"
                  >
                    Add to Cart
                  </button>
                </div>

                <!-- PRODUCT INFO -->
                <div class="flex justify-between items-start px-1">
                  <h3 class="text-sm font-bold uppercase tracking-tight text-white/80
                    group-hover:text-white transition-colors leading-tight max-w-[65%]">
                    <shopify-data query="product.title"></shopify-data>
                  </h3>
                  <p class="text-sm font-mono text-[#84cc16] shrink-0">
                    <shopify-money format="money_with_currency" query="product.selectedOrFirstAvailableVariant.price"></shopify-money>
                  </p>
                </div>
              </div>
            `}} />

            {/* Loading placeholder */}
            <div shopify-loading-placeholder className="col-span-full">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="aspect-square rounded-lg bg-white/[0.04] animate-pulse" />
                ))}
              </div>
            </div>
          </shopify-list-context>
        </div>
      </section>

    </div>
  );
}

