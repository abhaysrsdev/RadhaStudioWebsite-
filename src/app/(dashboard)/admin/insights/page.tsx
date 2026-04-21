"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Filter, BarChart3, LineChart, Globe, Zap } from "lucide-react";

export default function AdminInsights() {
  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-text">AI Powered Insights</h1>
          <p className="text-sm text-gray-500 mt-1">Advanced machine learning analysis of your manufacturing trends.</p>
        </div>
        <div className="flex items-center space-x-2 bg-brand-primary/10 px-6 py-2.5 rounded-full border border-brand-primary/20">
          <Zap className="text-brand-primary" size={16} />
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">Engine: SmartOS-v4</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8">
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
                  <Sparkles className="text-brand-primary/20" size={120} />
               </motion.div>
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-serif font-bold text-brand-text mb-6">Market Prediction</h3>
              <p className="text-brand-text/60 max-w-lg mb-10 leading-relaxed font-light">Based on current global retail trends, our AI predicts a **35% surge** in demand for Hand-Embroidered Velvet collections over the next quarter.</p>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                   { label: "Confidence", val: "92%" },
                   { label: "Vol. Change", val: "+14k" },
                   { label: "Risk Level", val: "Low" },
                   { label: "Priority", val: "High" }
                 ].map(stat => (
                   <div key={stat.label} className="bg-brand-background p-5 rounded-3xl border border-brand-primary/5">
                      <p className="text-[9px] uppercase tracking-widest font-bold text-gray-400 mb-1">{stat.label}</p>
                      <p className="text-xl font-serif font-bold text-brand-text">{stat.val}</p>
                   </div>
                 ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-luxury">
                <div className="flex items-center space-x-4 mb-6">
                   <div className="w-10 h-10 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary">
                      <TrendingUp size={20} />
                   </div>
                   <h4 className="font-serif font-bold text-lg">Top Growing category</h4>
                </div>
                <div className="space-y-4">
                   <div className="flex justify-between items-end">
                      <p className="text-sm font-bold text-brand-text">Indo-Western Suits</p>
                      <p className="text-xl font-serif font-bold text-green-500">+124%</p>
                   </div>
                   <div className="h-1 bg-gray-50 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: "85%" }} className="h-full bg-brand-primary" />
                   </div>
                </div>
             </div>
             
             <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-luxury">
                <div className="flex items-center space-x-4 mb-6">
                   <div className="w-10 h-10 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary">
                      <Globe size={20} />
                   </div>
                   <h4 className="font-serif font-bold text-lg">Regional Hotspots</h4>
                </div>
                <div className="space-y-3">
                   {['Mumbai, India', 'London, UK', 'Toronto, CA'].map(city => (
                     <div key={city} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                        <span className="text-xs font-medium text-gray-500">{city}</span>
                        <span className="text-[10px] font-bold text-brand-primary">EXPANDING</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>

        <div className="bg-brand-text text-white p-10 rounded-[48px] shadow-2xl relative overflow-hidden flex flex-col justify-between">
           <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 blur-[80px]" />
           <div className="relative z-10 space-y-6">
              <h3 className="text-xl font-serif font-bold italic text-gold-gradient">Supply Chain Optimization</h3>
              <p className="text-sm font-light text-white/40 leading-relaxed">AI suggests decreasing raw silk inventory for the monsoon season and increasing focus on Lightweight Georgette production.</p>
              <ul className="space-y-4 pt-10">
                 {[
                   "Auto-reorder fabric triggers active",
                   "Labor efficiency: +12% optimized",
                   "Energy overhead reduction: -5%",
                 ].map(item => (
                   <li key={item} className="flex items-start space-x-4 text-xs font-medium group">
                      <div className="w-4 h-4 bg-brand-primary rounded-full flex items-center justify-center text-brand-text">
                         <LineChart size={10} />
                      </div>
                      <span className="group-hover:text-brand-primary transition-colors">{item}</span>
                   </li>
                 ))}
              </ul>
           </div>
           
           <div className="relative z-10 mt-12 bg-white/5 p-6 rounded-3xl border border-white/5">
              <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-3">AI Consultation Status</p>
              <div className="flex items-center justify-between">
                 <span className="font-bold">Next Sync In 12h</span>
                 <BarChart3 className="text-brand-primary" size={20} />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
