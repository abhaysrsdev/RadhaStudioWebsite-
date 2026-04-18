"use client";

import { motion } from "framer-motion";
import { Award, Factory, Users, Zap, ShieldCheck, Globe } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "25+ Years Experience",
    description: "Since 1998, we have been a cornerstone of the Gandhi Nagar textile market, specializing in premium craft.",
  },
  {
    icon: Factory,
    title: "Bulk Production",
    description: "Large-scale manufacturing facilities capable of delivering thousands of units monthly for retailers globally.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Rigorous quality checks on every garment to ensure boutique-standard finish even in bulk wholesale.",
  },
  {
    icon: Users,
    title: "Artisan Skilled Team",
    description: "Our unit houses hundreds of skilled artisans specializing in traditional Indian embroidery and modern cuts.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Efficient supply chain management ensures your shop inventory stays updated with the latest trends.",
  },
  {
    icon: Globe,
    title: "Global Supply Chain",
    description: "We export to major fashion hubs across USA, UK, Canada, and UAE, maintaining international standards.",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-brand-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-primary font-bold uppercase tracking-widest text-sm mb-2 block"
          >
            The Shree Radha Advantage
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold"
          >
            Why Business Partners Trust Us
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-start bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-brand-primary/5 group"
            >
              <div className="bg-brand-background p-4 rounded-xl mb-6 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                <feature.icon size={28} className="text-brand-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">{feature.title}</h3>
              <p className="text-brand-text/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
