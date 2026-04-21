"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AboutPreview() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={containerRef} className="py-24 overflow-hidden relative">
      {/* Decorative background element */}
      <motion.div 
        style={{ y: textY }}
        className="absolute top-20 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl -z-10" 
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex-1 relative aspect-square w-full max-w-xl"
          >
            <div className="absolute -inset-4 border border-brand-primary/20 rounded-2xl rotate-3 z-0" />
            <div className="absolute -inset-4 bg-brand-secondary/50 rounded-2xl -rotate-2 z-0" />
            <div className="relative z-10 w-full h-full overflow-hidden rounded-2xl shadow-2xl">
              <motion.div style={{ y: imgY }} className="relative w-full h-[120%] -top-[10%]">
                <Image
                  src="/about-workshop.png"
                  alt="Manufacturing Hub"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
            {/* Stats Overlay */}
            <motion.div 
              style={{ y: textY }}
              className="absolute -bottom-8 -right-8 z-20 bg-brand-text text-white p-8 rounded-2xl shadow-2xl hidden md:block"
            >
              <div className="text-4xl font-serif font-bold text-brand-primary">25+</div>
              <div className="text-sm uppercase tracking-widest text-white/60">Years of Heritage</div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex-1 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-brand-primary font-bold uppercase tracking-widest text-sm">About Shree Radha Studio</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                Delhi's Heart for Ethnic <br />
                Craftsmanship & Innovation.
              </h2>
            </div>
            
            <p className="text-brand-text/70 leading-relaxed text-lg">
              Established in 1998 in Gandhi Nagar, Delhi (Asia's largest textile hub), Shree Radha Studio has evolved from a boutique unit to an enterprise-scale manufacturing powerhouse. 
            </p>
            
            <p className="text-brand-text/70 leading-relaxed">
              We bridge the gap between traditional Indian handwork and modern production efficiency. Our collections are designed for the confident woman and manufactured for the successful retailer.
            </p>

            <ul className="space-y-4">
              {["Industrial Scale Manufacturing", "Global Export Logistics", "Bespoke Design Unit", "Direct Wholesale Pricing"].map((item) => (
                <li key={item} className="flex items-center space-x-3 font-medium">
                  <div className="w-2 h-2 rounded-full bg-brand-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="inline-block border-b-2 border-brand-primary pb-1 font-bold text-brand-text hover:text-brand-primary transition-colors mt-4"
            >
              Explore Our History & Legacy
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
