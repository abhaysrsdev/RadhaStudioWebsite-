"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, ShoppingBag, Eye, ArrowRight, Share2 } from "lucide-react";
import Image from "next/image";
import { useModals } from "@/components/providers/ModalProvider";

interface ProductGlanceProps {
  product: any;
  onClose: () => void;
}

export default function ProductGlanceModal({ product, onClose }: ProductGlanceProps) {
  const { openCatalog } = useModals();

  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
        {/* Backdrop with unique blur effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-text/95 backdrop-blur-2xl"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, rotateY: -10 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          exit={{ scale: 0.9, opacity: 0, rotateY: 10 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative bg-brand-background w-full max-w-7xl h-[90vh] md:h-[80vh] rounded-[48px] overflow-hidden flex flex-col lg:flex-row shadow-2xl border border-white/10"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-8 right-8 z-[110] p-4 bg-white/10 hover:bg-brand-primary text-white hover:text-brand-text rounded-full backdrop-blur-md transition-all duration-500 hover:rotate-90"
          >
            <X size={24} />
          </button>

          {/* Cinematic Image Section */}
          <div className="w-full lg:w-3/5 h-1/2 lg:h-full relative group">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-cover transition-transform duration-[3000ms] group-hover:scale-110"
            />
            {/* Elegant Glows */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-10 left-10 p-8 glass backdrop-blur-xl rounded-3xl border border-white/20 hidden md:block select-none">
               <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary mb-2">Artisan Authenticated</p>
               <h3 className="text-xl font-serif text-white font-bold italic">Heritage Masterpiece</h3>
            </div>
          </div>

          {/* Unique Content Section */}
          <div className="w-full lg:w-2/5 p-12 lg:p-20 flex flex-col justify-between relative overflow-y-auto custom-scrollbar">
            {/* Decorative Gold Initial */}
            <div className="absolute top-0 right-0 opacity-[0.03] select-none pointer-events-none translate-x-1/4 -translate-y-1/4">
               <span className="text-[20rem] font-serif font-bold text-brand-text">SR</span>
            </div>

            <div className="space-y-10 relative z-10">
              <div className="space-y-4">
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="inline-flex items-center space-x-2 text-brand-primary"
                >
                  <Sparkles size={14} className="animate-pulse" />
                  <span className="text-[10px] uppercase tracking-[1em] font-bold">In-Depth Glance</span>
                </motion.div>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-text leading-[1.1]">
                  {product.title}
                </h2>
                <div className="flex items-center space-x-4 pt-2">
                   <div className="h-[1px] w-12 bg-brand-primary" />
                   <p className="text-sm font-medium text-brand-text/40">{product.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8">
                 <div className="space-y-2">
                    <p className="text-[9px] uppercase tracking-[0.4em] font-bold text-gray-400">Exclusive Specs</p>
                    <div className="flex flex-wrap gap-3">
                       <span className="px-4 py-2 bg-brand-secondary/30 rounded-xl text-xs font-bold text-brand-text/60">MOQ: {product.moq}</span>
                       <span className="px-4 py-2 bg-brand-secondary/30 rounded-xl text-xs font-bold text-brand-text/60">Fabric: {product.fabric}</span>
                       <span className="px-4 py-2 bg-brand-secondary/30 rounded-xl text-xs font-bold text-brand-text/60">Export Quality</span>
                    </div>
                 </div>
                 
                 <div className="space-y-3">
                    <p className="text-[9px] uppercase tracking-[0.4em] font-bold text-gray-400">Cinematic Description</p>
                    <p className="text-sm font-light text-brand-text/60 leading-relaxed italic">
                      &quot;Crafted in the heart of our Delhi atelier, this piece embodies the convergence of ancient weaving techniques and contemporary elegance. Each bead is hand-placed by our master artisans.&quot;
                    </p>
                 </div>
              </div>
            </div>

            <div className="pt-20 space-y-4 relative z-10">
              <button 
                onClick={() => {
                  onClose();
                  openCatalog();
                }}
                className="w-full bg-brand-text text-white py-6 rounded-full font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-brand-primary hover:text-brand-text transition-all duration-700 shadow-2xl flex items-center justify-center space-x-3 group/btn hover:scale-[1.02] transform"
              >
                <span>Initiate Procurement Request</span>
                <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
              </button>
              
              <div className="flex items-center justify-center gap-6">
                 <button className="flex items-center space-x-2 text-[9px] uppercase tracking-widest font-bold text-brand-text/40 hover:text-brand-primary transition-colors">
                    <Share2 size={12} />
                    <span>Share Essence</span>
                 </button>
                 <div className="w-1.5 h-1.5 rounded-full bg-brand-primary/20" />
                 <button className="flex items-center space-x-2 text-[9px] uppercase tracking-widest font-bold text-brand-text/40 hover:text-brand-primary transition-colors">
                    <Eye size={12} />
                    <span>View Technical File</span>
                 </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
