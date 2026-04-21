"use client";

import { motion } from "framer-motion";
import { MessageSquare, Phone, Mail, Clock, Calendar, ArrowUpRight, CheckCircle, Search } from "lucide-react";

const inquiries = [
  { id: 1, name: "Prerna Sethi", store: "Vogue Boutique", phone: "+91 91234 56789", category: "Bridal", status: "New", date: "10 Mins ago" },
  { id: 2, name: "Amit Khanna", store: "Silk House", phone: "+91 88888 77777", category: "Wholesale", status: "Followed Up", date: "2 Hours ago" },
  { id: 3, name: "Zara International", store: "Export Unit", phone: "+44 20 7946 0958", category: "Global Export", status: "New", date: "Today" },
  { id: 4, name: "Luxe Couture", store: "Premium Outlet", phone: "+91 99999 11111", category: "Custom Saree", status: "Converted", date: "Yesterday" },
];

export default function AdminInquiries() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-text">Lead Management</h1>
          <p className="text-sm text-gray-500 mt-1">Review and process catalog requests from potential boutique partners.</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 flex items-center space-x-2 shadow-sm">
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <span className="text-[10px] font-bold uppercase tracking-widest text-brand-text">4 Live Inquiries Today</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {inquiries.map((inquiry, i) => (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            key={inquiry.id}
            className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-luxury group hover:border-brand-primary/20 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-brand-background rounded-3xl flex items-center justify-center text-brand-primary border border-brand-primary/10 shadow-sm fle-shrink-0">
                <MessageSquare size={28} />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-brand-text mb-1">{inquiry.name} <span className="text-sm font-normal text-gray-400">— {inquiry.store}</span></h3>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <Phone size={14} className="text-brand-primary" />
                    <span>{inquiry.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <Calendar size={14} className="text-brand-primary" />
                    <span>{inquiry.date}</span>
                  </div>
                  <span className="bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {inquiry.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
               <div className="text-right hidden sm:block">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Status</p>
                  <p className={cn(
                    "text-xs font-bold",
                    inquiry.status === "New" ? "text-brand-primary" : "text-gray-600"
                  )}>{inquiry.status}</p>
               </div>
               <div className="flex space-x-3">
                  <button className="px-6 py-3 bg-brand-primary text-brand-text rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-brand-text hover:text-white transition-all shadow-md">
                     Contact via WhatsApp
                  </button>
                  <button className="p-3 bg-white border border-gray-200 rounded-2xl text-gray-400 hover:text-brand-primary hover:border-brand-primary transition-all shadow-sm">
                     <CheckCircle size={20} />
                  </button>
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-brand-text text-white p-12 rounded-[56px] shadow-2xl relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/10 blur-[120px] -z-0" />
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left">
            <div className="max-w-xl space-y-4">
               <h2 className="text-3xl md:text-4xl font-serif font-bold italic text-gold-gradient">Master the Art of B2B Scale</h2>
               <p className="text-white/60 font-light leading-relaxed">The inquiry dashboard aggregates all entry points—WhatsApp, Website, and Direct Calls—into a single luxury management interface for your sales team.</p>
            </div>
            <button className="flex items-center space-x-3 bg-brand-primary text-brand-text px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white transition-all duration-500 shadow-xl upscale-hover">
               <span>Configure Auto-Response</span>
               <ArrowUpRight size={18} />
            </button>
         </div>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
