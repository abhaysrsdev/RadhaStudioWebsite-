"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HomeLayout from "@/components/layout/HomeLayout";
import { Search, Filter, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const products = [
  { id: 1, title: "Royal Zardozi Lehenga", category: "lehenga", price: "wholesale", image: "/categories/lehenga.png" },
  { id: 2, title: "Pure Banarasi Silk Saree", category: "saree", price: "wholesale", image: "/categories/saree.png" },
  { id: 3, title: "Evening Fusion Gown", category: "gown", price: "wholesale", image: "/categories/gown.png" },
  { id: 4, title: "Pastel Embroidery Suit", category: "coord", price: "wholesale", image: "/categories/indo-west.png" },
  { id: 5, title: "Bridal Red Saree", category: "saree", price: "wholesale", image: "/categories/saree.png" },
  { id: 6, title: "Velvet Party Lehenga", category: "lehenga", price: "wholesale", image: "/categories/lehenga.png" },
  { id: 7, title: "Sequin Cocktail Gown", category: "gown", price: "wholesale", image: "/categories/gown.png" },
  { id: 8, title: "Chiffon Daily Wear Set", category: "coord", price: "wholesale", image: "/categories/indo-west.png" },
];

const categories = ["all", "lehenga", "saree", "gown", "coord"];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <HomeLayout>
      {/* Header */}
      <section className="bg-brand-secondary/30 pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-serif font-bold mb-4">Our Catalogue</h1>
          <p className="text-brand-text/60">Exquisite designs manufactured for the modern business.</p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-[80px] z-40 bg-brand-background/90 backdrop-blur-md border-y border-brand-primary/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex bg-white p-1 rounded-full border border-brand-primary/20 overflow-x-auto no-scrollbar max-w-full">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold capitalize transition-all whitespace-nowrap ${
                  activeCategory === cat ? "bg-brand-primary text-brand-text shadow-md" : "hover:bg-brand-secondary/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/30" size={18} />
            <input
              type="text"
              placeholder="Search designs..."
              className="w-full pl-12 pr-4 py-3 rounded-full border border-brand-primary/20 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-brand-background">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence mode="popLayout">
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
              layout
            >
              {filteredProducts.map(product => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link href={`/products/${product.id}`} className="group block">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-brand-secondary/20 mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-brand-text/0 group-hover:bg-brand-text/10 transition-colors" />
                      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 shadow-lg">
                        <ShoppingBag size={20} className="text-brand-primary" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-widest text-brand-primary font-bold">{product.category}</p>
                      <h3 className="font-serif text-lg font-bold group-hover:text-brand-primary transition-colors">{product.title}</h3>
                      <p className="text-sm font-medium text-brand-text/50">Wholesale Enquiry Only</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-40">
              <p className="text-brand-text/40 text-lg">No designs found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </HomeLayout>
  );
}
