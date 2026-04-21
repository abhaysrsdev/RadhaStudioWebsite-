"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CinematicIntro() {
  const [shouldShow, setShouldShow] = useState(true);

  useEffect(() => {
    // Check if we've already shown the intro in this session
    const hasShown = sessionStorage.getItem("hasShownIntro");
    if (hasShown) {
      setShouldShow(false);
    } else {
      const timer = setTimeout(() => {
        setShouldShow(false);
        sessionStorage.setItem("hasShownIntro", "true");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1] } 
          }}
          className="fixed inset-0 z-[200] bg-brand-text flex items-center justify-center overflow-hidden"
        >
          {/* Background Branding Elements */}
          <div className="absolute inset-0 opacity-[0.03] select-none pointer-events-none flex items-center justify-center overflow-hidden">
             <span className="text-[30rem] font-serif font-bold text-white whitespace-nowrap">SHREE RADHA</span>
          </div>

          <div className="text-center relative z-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="w-24 h-24 border border-brand-primary/20 rounded-full mx-auto flex items-center justify-center bg-brand-background/5 p-4">
                 <img src="/logo.png" alt="Logo" className="w-full h-full object-contain grayscale brightness-200" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-4"
            >
              <h1 className="text-white text-3xl md:text-5xl font-serif font-bold tracking-widest uppercase">
                SHREE <span className="text-brand-primary">RADHA</span>
              </h1>
              <div className="flex items-center justify-center space-x-4">
                 <div className="h-[1px] w-8 bg-brand-primary/50" />
                 <p className="text-[10px] uppercase tracking-[0.5em] text-white/40">Since 1998</p>
                 <div className="h-[1px] w-8 bg-brand-primary/50" />
              </div>
            </motion.div>

            {/* Loading Bar */}
            <div className="mt-16 w-48 h-[1px] bg-white/10 mx-auto relative overflow-hidden">
               <motion.div
                 initial={{ x: "-100%" }}
                 animate={{ x: "100%" }}
                 transition={{ duration: 2, ease: "linear" }}
                 className="absolute inset-0 bg-brand-primary"
               />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
