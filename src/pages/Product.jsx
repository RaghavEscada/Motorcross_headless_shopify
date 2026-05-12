import React, { useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Product() {
  const { handle } = useParams();
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.product-detail', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.2
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="pt-32 pb-24 min-h-screen bg-[#050505] text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/*
          This context loads the specific product data based on the URL handle.
        */}
        <shopify-context type="product" handle={handle}>
          <template dangerouslySetInnerHTML={{ __html: `
            <div class="product-detail grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              
              <!-- Left side: Product Image -->
              <div class="bg-zinc-900/50 rounded-2xl p-8 border border-zinc-800/50 flex justify-center items-center">
                <shopify-media 
                  query="product.selectedOrFirstAvailableVariant.image" 
                  class="w-full max-h-[600px] object-contain rounded-xl drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                ></shopify-media>
              </div>
              
              <!-- Right side: Product Information -->
              <div class="space-y-8">
                
                <div class="space-y-4">
                  <h1 class="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                    <shopify-data query="product.title"></shopify-data>
                  </h1>
                  <p class="text-3xl font-mono text-[#CCFF00]">
                    <shopify-money format="money_with_currency" query="product.selectedOrFirstAvailableVariant.price"></shopify-money>
                  </p>
                </div>

                <div class="prose prose-invert prose-p:text-zinc-400 font-light text-lg">
                  <shopify-data query="product.descriptionHtml"></shopify-data>
                </div>

                <div class="pt-4 pb-4">
                  <shopify-variant-selector></shopify-variant-selector>
                </div>

                <div class="flex flex-col sm:flex-row gap-4">
                  <button 
                    onclick="document.getElementById('cart').addLine(event).showModal();"
                    class="flex-1 bg-[#CCFF00] text-black font-bold uppercase tracking-widest py-5 px-8 rounded-sm hover:bg-white transition-colors duration-300 shadow-[0_4px_20px_rgba(204,255,0,0.2)]"
                  >
                    Add to Cart
                  </button>
                  <button 
                    onclick="document.querySelector('shopify-store').buyNow(event)"
                    class="flex-1 bg-transparent border-2 border-white text-white font-bold uppercase tracking-widest py-5 px-8 rounded-sm hover:bg-white hover:text-black transition-colors duration-300"
                  >
                    Buy Now
                  </button>
                </div>
                
              </div>
            </div>
          `}} />
          
          {/* Loading state before the product data is fetched */}
          <div shopify-loading-placeholder>
            <div className="flex justify-center items-center min-h-[50vh]">
              <p className="text-[#CCFF00] font-mono text-xl animate-pulse tracking-widest uppercase">Initializing Machine Interface...</p>
            </div>
          </div>
        </shopify-context>
      </div>
    </div>
  );
}
