"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    title: "Timeless Design",
    description: "Each garment is a masterpiece born from centuries-old Indian traditions and modern silhouettes.",
  },
  {
    title: "Master Weavers",
    description: "Our artisans carry the legacy of intricate zari work, hand-beading, and precision tailoring.",
  },
  {
    title: "Quality Integrity",
    description: "From silk sourcing to final stitching, every piece undergoes rigorous quality assessment.",
  },
];

export default function Craftsmanship() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1.05]);
  const yDetail = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section ref={containerRef} className="py-32 bg-brand-background overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image Composition */}
          <motion.div 
            style={{ scale }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden rounded-t-[200px]">
              <div className="absolute -inset-4 border border-brand-primary/20 rounded-t-[200px] -z-10 translate-x-8 translate-y-8" />
              <Image
                src="/about-workshop.png"
                alt="Artisans at work"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            
            {/* Floating Detail Image */}
            <motion.div 
              style={{ y: yDetail }}
              className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full border-8 border-brand-background overflow-hidden shadow-2xl hidden md:block"
            >
              <Image
                src="/lehenga.png"
                alt="Intricate detail"
                fill
                sizes="200px"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Content */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-brand-primary font-bold uppercase tracking-[0.4em] text-xs block mb-4">
                Our Narrative
              </span>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-brand-text leading-tight">
                Crafting <span className="italic">Heritage</span> <br />
                Into Every Thread.
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-brand-text/60 font-light leading-relaxed max-w-lg"
            >
              For over two decades, Shree Radha Studio has been at the forefront of ethnic wear manufacturing. Our Gandhi Nagar facility blends traditional craftsmanship with industrial precision, serving boutique owners who demand nothing less than perfection.
            </motion.p>

            <div className="space-y-8">
              {features.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-6 group"
                >
                  <div className="w-12 h-12 rounded-full border border-brand-primary/20 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-brand-text transition-all duration-500 shrink-0">
                    <span className="text-xs font-bold">0{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold mb-2">{item.title}</h3>
                    <p className="text-brand-text/50 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
