"use client";

import HomeLayout from "@/components/layout/HomeLayout";
import Hero from "@/components/sections/Hero";
import FeaturedCollections from "@/components/sections/FeaturedCollections";
import Craftsmanship from "@/components/sections/Craftsmanship";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import Testimonials from "@/components/sections/Testimonials";
import { useModals } from "@/components/providers/ModalProvider";

export default function Home() {
  const { openCatalog } = useModals();

  return (
    <HomeLayout>
      <Hero />
      <FeaturedCollections />
      <div id="craftsmanship">
        <Craftsmanship />
      </div>
      <ProcessTimeline />
      <Testimonials />
      
      {/* Premium Bulk Order CTA Card */}
      <section className="py-32 bg-brand-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-[3rem] overflow-hidden bg-brand-text p-12 md:p-24 text-center">
            {/* Background Texture/Shimmer */}
            <div className="absolute inset-0 bg-[url('/hero-bg.png')] opacity-10 bg-cover bg-center mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 via-transparent to-transparent" />
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <span className="text-brand-primary font-bold uppercase tracking-[0.5em] text-xs">
                Wholesale Partnership
              </span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
                Empower Your Boutique with <span className="text-gold-gradient italic">Shree Radha</span> Artistry.
              </h2>
              <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto">
                Join our network of premium retailers across the globe. Access seasonal catalogs, exclusive wholesale pricing, and bespoke manufacturing services.
              </p>
              <div className="pt-8">
                <button 
                  onClick={openCatalog}
                  className="bg-brand-primary text-brand-text px-12 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white transition-all duration-500 glow-gold"
                >
                  Inquire for Partnership
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </HomeLayout>
  );
}
