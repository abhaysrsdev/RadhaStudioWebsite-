"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useModals } from "@/components/providers/ModalProvider";

const collections = [
  {
    title: "The Regal Bride",
    subtitle: "Couture Lehenga",
    moq: "5 Pieces",
    fabric: "Premium Raw Silk & Velvet",
    image: "/categories/lehenga.png",
    href: "/products?category=lehenga",
  },
  {
    title: "Heritage Weaves",
    subtitle: "Designer Saree",
    moq: "10 Pieces",
    fabric: "Pure Banarasi & Organza",
    image: "/categories/saree.png",
    href: "/products?category=saree",
  },
  {
    title: "Couture Fusion",
    subtitle: "Luxury Gown",
    moq: "5 Pieces",
    fabric: "Italian Net & Swarovski",
    image: "/categories/gown.png",
    href: "/products?category=gown",
  },
  {
    title: "Boutique Essentials",
    subtitle: "Suit & Co-ords",
    moq: "12 Pieces",
    fabric: "Premium Crepe & Chiffon",
    image: "/categories/indo-west.png",
    href: "/products?category=coord",
  },
];

export default function FeaturedCollections() {
  const { openGlance } = useModals();

  return (
    <section className="py-32 bg-brand-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-brand-primary font-bold uppercase tracking-[0.5em] text-xs block mb-4"
            >
              The 2024 Edit
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-serif font-bold text-brand-text"
            >
              Featured <span className="text-gold-gradient italic">Collections</span>
            </motion.h2>
          </div>
          <Link 
            href="/products" 
            className="group flex items-center space-x-3 text-brand-primary font-bold uppercase tracking-widest text-sm border-b border-brand-primary/20 pb-2 hover:border-brand-primary transition-all duration-500"
          >
            <span>View All Masterpieces</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {collections.map((item, index) => {
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => openGlance(item)}
              >
                <div className="flex flex-col h-full">
                  {/* Image Card */}
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-luxury mb-6">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    {/* Subtle Overlay */}
                    <div className="absolute inset-0 bg-brand-text/0 group-hover:bg-brand-text/30 transition-all duration-500" />
                    
                    {/* Floating MOQ Label */}
                    <div className="absolute top-6 right-6 glass px-4 py-1.5 rounded-full z-10 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">MOQ: {item.moq}</span>
                    </div>

                    {/* Hover Quick View Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="bg-white text-brand-text px-8 py-3 rounded-full font-bold uppercase tracking-[0.2em] text-xs shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-500">
                        Immersive Glance
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-2 px-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-primary/60">
                        {item.subtitle}
                      </span>
                      <Sparkles size={12} className="text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-brand-text group-hover:text-brand-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-brand-text/40 uppercase tracking-widest font-medium">
                      Fabric: {item.fabric}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
