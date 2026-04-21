"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const HERO_IMAGES = [
  "/hero-bg.png",
  "/hero.png",
  "/saree.png",
  "/gown.png",
  "/about-workshop.png",
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const nextSlide = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section 
      ref={containerRef}
      className="relative h-[110vh] min-h-[800px] flex items-center overflow-hidden bg-brand-text"
    >
      {/* Parallax Background Wrapper */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={HERO_IMAGES[currentImageIndex]}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={HERO_IMAGES[currentImageIndex]}
              alt="Premium Ethnic Wear"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Multi-layered Premium Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-brand-text/80 z-10" />
            <div className="absolute inset-0 bg-brand-text/20 backdrop-sepia-[0.2] z-10" />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Manual Navigation Arrows (Luxury Style) */}
      <div className="absolute inset-y-0 left-10 z-30 flex items-center pointer-events-none">
        <button
          onClick={prevSlide}
          className="p-4 rounded-full border border-white/10 text-white/50 hover:text-brand-primary hover:border-brand-primary transition-all duration-500 pointer-events-auto backdrop-blur-sm group"
          aria-label="Previous slide"
        >
          <ChevronLeft size={32} className="group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>
      <div className="absolute inset-y-0 right-10 z-30 flex items-center pointer-events-none">
        <button
          onClick={nextSlide}
          className="p-4 rounded-full border border-white/10 text-white/50 hover:text-brand-primary hover:border-brand-primary transition-all duration-500 pointer-events-auto backdrop-blur-sm group"
          aria-label="Next slide"
        >
          <ChevronRight size={32} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-20">
        <motion.div
          style={{ opacity }}
          className="max-w-4xl"
        >
          {/* Since 1998 Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center space-x-3 mb-8 glass-dark px-6 py-2 rounded-full border border-brand-primary/30"
          >
            <Sparkles size={16} className="text-brand-primary animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.5em] font-bold text-brand-primary">
              Heritage Excellence Since 1998
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white leading-[1] mb-8 relative">
            <span className="sr-only">The Art of Crafting Elegance</span>
            <div className="flex flex-col" aria-hidden="true">
              <div className="flex flex-wrap overflow-hidden">
                {"The Art of".split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
                    className="mr-[0.25em] block"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex flex-wrap overflow-hidden">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="text-gold-gradient italic mr-[0.25em]"
                >
                  Crafting
                </motion.span>
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  Elegance.
                </motion.span>
              </div>
            </div>
            
            {/* Cinematic Floating Particles container */}
            <div className="absolute -top-20 -left-20 w-screen h-screen pointer-events-none opacity-20">
               {[...Array(20)].map((_, i) => (
                 <motion.div
                   key={i}
                   initial={{ 
                     x: Math.random() * 100 + "%", 
                     y: Math.random() * 100 + "%",
                     opacity: 0 
                   }}
                   animate={{ 
                     y: [null, "-20%"],
                     opacity: [0, 1, 0]
                   }}
                   transition={{ 
                     duration: 5 + Math.random() * 5, 
                     repeat: Infinity, 
                     delay: Math.random() * 5 
                   }}
                   className="absolute w-1 h-1 bg-brand-primary rounded-full blur-[1px]"
                 />
               ))}
            </div>
          </h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="text-lg md:text-2xl text-white/70 mb-12 font-light leading-relaxed max-w-xl font-sans tracking-wide"
          >
            Elevating Indian traditions through master-class manufacturing and timeless couture. India&apos;s leading partner for premium retail boutiques.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link
              href="/products"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const shimmer = document.createElement("div");
                shimmer.className = "absolute inset-0 bg-white/30 animate-ping pointer-events-none rounded-full";
                e.currentTarget.appendChild(shimmer);
                setTimeout(() => shimmer.remove(), 1000);
              }}
              className="bg-brand-primary text-brand-text px-10 py-5 rounded-full font-bold flex items-center justify-center space-x-3 group relative overflow-hidden hover:bg-white transition-all duration-500 shadow-2xl shadow-brand-primary/20 upscale-hover glow-gold"
            >
              <span className="uppercase tracking-[0.2em] text-sm relative z-10">Explore Collection</span>
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform relative z-10" />
            </Link>
            <Link
              href="/wholesale"
              className="glass-dark border border-white/20 text-white px-10 py-5 rounded-full font-bold hover:bg-white hover:text-brand-text transition-all duration-500 flex items-center justify-center group"
            >
              <span className="uppercase tracking-[0.2em] text-sm">B2B Wholesale</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Slide indicators (Luxury Style) */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 flex items-end space-x-4">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className="group relative flex flex-col items-center"
            aria-label={`Go to slide ${index + 1}`}
          >
            <span className={cn(
              "text-[10px] font-bold mb-2 transition-all duration-500",
              index === currentImageIndex ? "text-brand-primary opacity-100" : "text-white opacity-0"
            )}>
              0{index + 1}
            </span>
            <div className={cn(
              "w-1 transition-all duration-1000 ease-out bg-brand-primary",
              index === currentImageIndex ? "h-16" : "h-6 opacity-30 group-hover:opacity-60"
            )} />
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 z-20 flex flex-col items-center space-y-4"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 rotate-90 mb-10 origin-bottom-right">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-primary to-transparent" />
      </motion.div>
    </section>
  );
}
