"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const categories = [
  {
    title: "Lehenga",
    description: "Bridal & Party wear lehengas with intricate zardozi work.",
    image: "/categories/lehenga.png",
    href: "/products?category=lehenga",
  },
  {
    title: "Saree",
    description: "Premium silk and designer sarees for every occasion.",
    image: "/categories/saree.png",
    href: "/products?category=saree",
  },
  {
    title: "Gown",
    description: "Modern Indo-Western fusion gowns for the contemporary woman.",
    image: "/categories/gown.png",
    href: "/products?category=gown",
  },
  {
    title: "Suits & Co-ords",
    description: "Elegant daily wear and boutique collection suit sets.",
    image: "/categories/indo-west.png",
    href: "/products?category=coord",
  },
];

export default function Categories() {
  return (
    <section className="py-24 bg-brand-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            Featured Collections
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-1 bg-brand-primary mx-auto mb-6"
          />
          <p className="text-brand-text/60 max-w-lg mx-auto">
            Discover our curated range of premium ethnic wear, designed with passion and crafted with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={cat.href} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-text/90 via-brand-text/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-serif font-bold mb-2 text-brand-primary">{cat.title}</h3>
                  <p className="text-sm text-white/70 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {cat.description}
                  </p>
                  <div className="mt-4 flex items-center space-x-2 text-xs uppercase tracking-widest font-bold">
                    <span>Explore</span>
                    <div className="w-8 h-[1px] bg-brand-primary group-hover:w-12 transition-all" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
