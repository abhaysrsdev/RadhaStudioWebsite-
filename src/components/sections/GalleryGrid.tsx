"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useModals } from "@/components/providers/ModalProvider";

interface GalleryImage {
  id: string;
  title: string;
  url: string;
  span: string;
  category?: string;
}

const categories = ["All", "Lehenga", "Saree", "Gown", "Bridal", "Wholesale"];

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const { openCatalog } = useModals();

  const filteredImages = activeCategory === "All" 
    ? images 
    : images.filter(img => img.category?.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="space-y-12">
      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-8 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.3em] transition-all duration-500 border",
              activeCategory === cat
                ? "bg-brand-primary border-brand-primary text-brand-text shadow-lg shadow-brand-primary/20"
                : "border-brand-text/10 text-brand-text/40 hover:border-brand-primary/40 hover:text-brand-primary"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 auto-rows-[250px] md:auto-rows-[350px]">
        <AnimatePresence mode="popLayout">
          {filteredImages.map((img, index) => (
            <motion.div
              layout
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: index * 0.05 }}
              className={`relative rounded-[2.5rem] overflow-hidden group shadow-luxury ${img.span}`}
            >
              <Image
                src={img.url}
                alt={img.title}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Luxury Hover Overlay */}
              <div className="absolute inset-0 bg-brand-text/0 group-hover:bg-brand-text/50 transition-all duration-500 flex flex-col items-center justify-center p-6 text-center">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="w-10 h-10 rounded-full glass flex items-center justify-center mx-auto text-brand-primary">
                    <Maximize2 size={18} />
                  </div>
                  <div>
                    <h3 className="text-white font-serif text-xl font-bold mb-1">{img.title}</h3>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-brand-primary font-bold">
                       {img.category || "Couture View"}
                    </p>
                  </div>
                  <button 
                    onClick={() => setSelectedImage(img)}
                    className="bg-white text-brand-text px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-brand-primary transition-colors"
                  >
                    Quick Preview
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          >
            <div className="absolute inset-0 bg-brand-text/95 backdrop-blur-xl" onClick={() => setSelectedImage(null)} />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-brand-background w-full max-w-6xl aspect-video md:aspect-auto md:h-[80vh] rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl"
            >
              {/* Image Side */}
              <div className="relative w-full md:w-2/3 h-64 md:h-full">
                <Image
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                />
              </div>

              {/* Info Side */}
              <div className="w-full md:w-1/3 p-10 md:p-16 flex flex-col justify-between bg-brand-background">
                <div className="space-y-8">
                  <div className="flex justify-between items-start">
                    <span className="text-brand-primary font-bold uppercase tracking-[0.4em] text-xs">
                       {selectedImage.category || "Luxury Collection"}
                    </span>
                    <button 
                      onClick={() => setSelectedImage(null)}
                      className="p-2 hover:bg-brand-text/5 rounded-full transition-colors"
                    >
                      <X size={24} />
                    </button>
                  </div>
                  
                  <h2 className="text-4xl font-serif font-bold text-brand-text leading-tight">
                    {selectedImage.title}
                  </h2>
                  <p className="text-brand-text/60 font-light leading-relaxed">
                    A masterpiece from our Gandhi Nagar studio, featuring high-grade fabric and artisan-led craftsmanship. Designed for boutiques who value luxury and tradition.
                  </p>

                  <div className="grid grid-cols-2 gap-6 pt-6">
                    <div className="border border-brand-text/5 p-4 rounded-2xl bg-brand-secondary/10">
                      <p className="text-[10px] uppercase tracking-widest text-brand-text/40 mb-1">Price Range</p>
                      <p className="font-bold text-brand-primary tracking-wide">Inquire Individually</p>
                    </div>
                    <div className="border border-brand-text/5 p-4 rounded-2xl bg-brand-secondary/10">
                      <p className="text-[10px] uppercase tracking-widest text-brand-text/40 mb-1">Standard MOQ</p>
                      <p className="font-bold text-brand-text tracking-wide">Customisable</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-10">
                  <button 
                    onClick={() => {
                      setSelectedImage(null);
                      openCatalog();
                    }}
                    className="w-full bg-brand-text text-white py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-primary hover:text-brand-text transition-all duration-500 glow-gold"
                  >
                    Request Full Catalog
                  </button>
                  <p className="text-center text-[10px] text-brand-text/30 tracking-widest font-medium">B2B EXCLUSIVE ACCESS</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
