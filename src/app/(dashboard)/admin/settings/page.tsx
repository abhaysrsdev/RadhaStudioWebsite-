"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Shield, Bell, Globe, Palette, Save, LogOut, ChevronRight } from "lucide-react";

export default function AdminSettings() {
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  return (
    <div className="max-w-4xl space-y-10 pb-20">
      <div>
        <h1 className="text-3xl font-serif font-bold text-brand-text">Platform Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Configure your manufacturing ecosystem and account preferences.</p>
      </div>

      <div className="space-y-6">
        {[
          { title: "Brand Identity", desc: "Logo, Typography, and Luxury Palette", icon: Palette },
          { title: "Security & Access", desc: "Two-factor authentication and role permissions", icon: Shield },
          { title: "Notification Center", desc: "Wholesale inquiry alerts and system logs", icon: Bell },
          { title: "Regional & Currency", desc: "GST handling and international export settings", icon: Globe },
        ].map((item, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={item.title}
            className="group bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-luxury hover:border-brand-primary/20 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-brand-background rounded-2xl flex items-center justify-center text-brand-primary border border-brand-primary/10">
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-brand-text mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-400 font-medium tracking-wide">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="text-gray-300 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" size={20} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl space-y-8 overflow-hidden relative">
         <div className="flex items-center justify-between pb-6 border-b border-gray-50">
            <h3 className="text-xl font-serif font-bold text-brand-text">Quick Actions</h3>
            <span className="text-[10px] uppercase tracking-widest font-bold text-brand-primary">Cloud Status: Active</span>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button 
              disabled={isBackingUp}
              onClick={() => {
                setIsBackingUp(true);
                setTimeout(() => setIsBackingUp(false), 3000);
              }}
              className="flex flex-col items-start p-6 bg-brand-background rounded-3xl hover:bg-brand-primary group transition-all relative overflow-hidden"
            >
               <Save size={20} className="text-brand-primary group-hover:text-brand-text mb-4 relative z-10" />
               <span className="font-bold text-brand-text group-hover:text-brand-text relative z-10">Backup Database</span>
               <span className="text-[10px] text-gray-400 group-hover:text-brand-text/60 mt-1 uppercase tracking-widest relative z-10">
                 {isBackingUp ? "Encrypting..." : "Last backup 12h ago"}
               </span>
               {isBackingUp && (
                 <motion.div 
                   initial={{ scaleX: 0 }} 
                   animate={{ scaleX: 1 }} 
                   transition={{ duration: 3 }}
                   className="absolute bottom-0 left-0 h-1 bg-brand-primary w-full origin-left" 
                 />
               )}
            </button>
            <button 
              disabled={isClearing}
              onClick={() => {
                setIsClearing(true);
                setTimeout(() => setIsClearing(false), 2000);
              }}
              className="flex flex-col items-start p-6 bg-red-50 rounded-3xl hover:bg-red-500 group transition-all relative overflow-hidden"
            >
               <LogOut size={20} className="text-red-500 group-hover:text-white mb-4 relative z-10" />
               <span className="font-bold text-red-600 group-hover:text-white uppercase tracking-widest text-xs relative z-10">
                 {isClearing ? "Rebooting Nodes..." : "Clear Server Cache"}
               </span>
               <span className="text-[10px] text-red-400 group-hover:text-white/60 mt-1 uppercase tracking-widest leading-tight relative z-10">Requires full platform reboot</span>
               {isClearing && (
                 <motion.div 
                   initial={{ scaleX: 0 }} 
                   animate={{ scaleX: 1 }} 
                   transition={{ duration: 2 }}
                   className="absolute bottom-0 left-0 h-1 bg-red-500 w-full origin-left" 
                 />
               )}
            </button>
         </div>
      </div>

      <div className="pt-10 flex justify-end items-center space-x-6">
         <button className="text-sm font-bold text-gray-400 hover:text-brand-text transition-colors">Discard Changes</button>
         <button className="bg-brand-primary text-brand-text px-10 py-4 rounded-2xl font-bold text-sm shadow-xl hover:bg-brand-text hover:text-white transition-all transform hover:-translate-y-1">
            Save All Preferences
         </button>
      </div>
    </div>
  );
}
