"use client";

import { MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const phoneNumber = "919999XXXXXX"; // Updated to reflect user preference if provided, or keeping placeholder
  const message = "Hello Shree Radha Studio, I am interested in a premium wholesale partnership. Please share the latest catalog.";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.9 }}
        className="relative flex items-center justify-center group"
        aria-label="Contact Luxury Concierge"
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-brand-primary rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
        
        {/* Button */}
        <div className="relative bg-[#1A1512] text-white p-5 rounded-full shadow-2xl border border-brand-primary/30 flex items-center justify-center transition-transform duration-500 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-transparent" />
          <MessageCircle size={28} className="relative z-10" />
          
          {/* Shimmer Effect */}
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 translate-x-1/2"
          />
        </div>

        {/* Hover Label */}
        <span className="absolute right-full mr-6 glass border-brand-primary/20 text-brand-text px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none flex items-center space-x-2">
          <Sparkles size={12} className="text-brand-primary" />
          <span>Luxury Concierge</span>
        </span>
      </motion.a>
    </div>
  );
}
