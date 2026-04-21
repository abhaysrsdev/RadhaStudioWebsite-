"use client";

import { motion } from "framer-motion";
import { PenTool, Scissors, Sparkles, Truck, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: PenTool,
    title: "Client Conceptualization",
    description: "Collaborate on bespoke designs or select from our curated seasonal trend-sets.",
  },
  {
    icon: Scissors,
    title: "Precision Tailoring",
    description: "Expert cutters and master tailors transform fabrics into architectural masterpieces.",
  },
  {
    icon: Sparkles,
    title: "Intricate Artistry",
    description: "Hand-embroidery, zari work, and sequin detailing by lineage artisans.",
  },
  {
    icon: CheckCircle,
    title: "Couture Quality Check",
    description: "Rigorous 3-tier inspection ensuring zero-defect delivery for your boutique.",
  },
  {
    icon: Truck,
    title: "Global Logistics",
    description: "Premium packaging and secure door-step delivery across India and worldwide.",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="py-32 bg-brand-text text-white relative overflow-hidden">
      {/* Abstract Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-primary/5 -skew-x-12 translate-x-20" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-primary font-bold uppercase tracking-[0.5em] text-xs block mb-4"
          >
            Behind The Scenes
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold text-white max-w-3xl mx-auto leading-tight"
          >
            The Manufacturing <span className="text-brand-primary italic">Legacy</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-brand-primary/0 via-brand-primary/50 to-brand-primary/0 hidden lg:block" />

          <div className="space-y-20 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row items-center group ${
                  index % 2 === 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content Side */}
                <div className="w-full lg:w-1/2 px-10 text-center lg:text-left">
                  <div className={`flex flex-col ${index % 2 === 0 ? "lg:items-end lg:text-right" : "lg:items-start"}`}>
                    <div className="mb-4 text-brand-primary p-3 rounded-2xl glass-dark inline-block border border-brand-primary/20 group-hover:bg-brand-primary group-hover:text-brand-text transition-all duration-500">
                      <step.icon size={24} />
                    </div>
                    <h3 className="text-2xl font-serif font-bold mb-4">{step.title}</h3>
                    <p className="text-white/50 font-light leading-relaxed max-w-sm">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Point on Timeline */}
                <div className="relative flex items-center justify-center w-20 h-20 my-8 lg:my-0">
                  <div className="absolute inset-0 bg-brand-primary/20 rounded-full animate-ping" />
                  <div className="w-4 h-4 bg-brand-primary rounded-full z-10 shadow-[0_0_20px_rgba(197,160,71,1)]" />
                </div>

                {/* Space for next card */}
                <div className="w-full lg:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
