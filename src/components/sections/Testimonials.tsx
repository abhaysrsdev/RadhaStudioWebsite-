"use client";

import { motion } from "framer-motion";
import { Quote, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Khanna",
    role: "Boutique Owner, Mumbai",
    content: "The quality of couture from Shree Radha Studio is unmatched in the Indian market. Their consistency in delivering bulk orders with designer precision is remarkable.",
  },
  {
    name: "Sunita Verma",
    role: "International Exporter, UAE",
    content: "As a long-term partner, we've seen their growth into a manufacturing powerhouse. Their understanding of global ethnic trends makes them our top choice.",
  },
  {
    name: "Deepak Mehra",
    role: "Wholesale Partner, Kolkata",
    content: "Transparent pricing and heritage craftsmanship. They represent the best of Gandhi Nagar's manufacturing excellence for the modern retail era.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-brand-background relative overflow-hidden">
      {/* Decorative Brand Initials Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
        <span className="text-[40rem] font-serif font-bold text-brand-text">SR</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-brand-primary mb-6"
          >
            <Sparkles size={14} />
            <span className="text-[10px] uppercase tracking-[0.6em] font-bold">Trusted by Retailers</span>
            <Sparkles size={14} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold text-brand-text"
          >
            Voices of Our <span className="text-gold-gradient italic">Partners</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute -top-6 left-10 text-brand-primary opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                <Quote size={60} />
              </div>
              
              <div className="bg-white p-12 rounded-[2rem] shadow-luxury h-full flex flex-col justify-between border border-brand-primary/5 group-hover:border-brand-primary/20 transition-all duration-500">
                <p className="text-brand-text/70 font-light leading-relaxed mb-10 italic text-lg lg:text-xl">
                   &quot;{t.content}&quot;
                </p>
                
                <div>
                  <div className="w-12 h-[1px] bg-brand-primary mb-6" />
                  <h4 className="text-xl font-serif font-bold text-brand-text group-hover:text-brand-primary transition-colors">
                    {t.name}
                  </h4>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-text/40 mt-1">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Brand Bar / Logos Placeholder */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-32 pt-16 border-t border-brand-primary/10 flex flex-wrap justify-between items-center opacity-30 grayscale gap-8 md:gap-0"
        >
          {["Vogue Retail", "Ethnics Dubai", "London Couture", "Heritage Silk", "Modern Bride"].map((brand) => (
            <span key={brand} className="text-2xl font-serif font-bold italic tracking-tighter mx-auto md:mx-0">
               {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
