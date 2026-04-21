"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Camera, MessageCircle, Mail, Phone, Globe, Sparkles, ExternalLink } from "lucide-react";

interface SocialPresenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const socialChannels = [
  { 
    name: "Instagram", 
    handle: "@shreeradhastudio", 
    icon: Camera, 
    color: "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500",
    desc: "Behind the scenes of Gandhi Nagar's finest manufacturing process."
  },
  { 
    name: "WhatsApp", 
    handle: "Direct B2B Line", 
    icon: MessageCircle, 
    color: "bg-green-500",
    desc: "Instant cataloging and wholesale inventory updates."
  },
  { 
    name: "Email Support", 
    handle: "official@shreeradha.studio", 
    icon: Mail, 
    color: "bg-blue-500",
    desc: "Export queries and long-term manufacturing partnerships."
  },
  { 
    name: "Studio Phone", 
    handle: "+91 91234 56789", 
    icon: Phone, 
    color: "bg-brand-primary",
    desc: "Direct coordination for studio visits and collection reviews."
  },
];

export default function SocialPresenceModal({ isOpen, onClose }: SocialPresenceModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-text/90 backdrop-blur-xl"
        />

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="relative bg-white w-full max-w-4xl rounded-[56px] overflow-hidden shadow-2xl border border-brand-primary/10"
        >
          {/* Header */}
          <div className="relative p-12 lg:p-16 text-center bg-brand-background overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('/hero-bg.png')] opacity-[0.03] grayscale pointer-events-none" />
             <motion.div
               animate={{ rotate: [0, 360] }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute -top-24 -right-24 w-64 h-64 border border-brand-primary/10 rounded-full"
             />
             
             <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center space-x-2 text-brand-primary">
                   <Sparkles size={16} />
                   <span className="text-[10px] uppercase tracking-[0.5em] font-bold">The Digital Atelier</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-text">Connect with the <span className="text-gold-gradient italic">Source</span></h2>
                <p className="text-sm text-brand-text/50 font-light max-w-lg mx-auto">Real-time access to manufacturing updates, live shoots, and B2B announcements.</p>
             </div>
             
             <button
               onClick={onClose}
               className="absolute top-10 right-10 p-3 bg-brand-text text-white rounded-full hover:bg-brand-primary hover:text-brand-text transition-all"
             >
               <X size={20} />
             </button>
          </div>

          {/* Social Grid */}
          <div className="p-8 lg:p-16 grid grid-cols-1 md:grid-cols-2 gap-6">
             {socialChannels.map((channel, i) => (
               <motion.a
                 key={channel.name}
                 href="#"
                 initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ delay: i * 0.1 }}
                 className="group bg-brand-background p-8 rounded-[32px] border border-gray-100 hover:border-brand-primary/20 hover:shadow-luxury transition-all flex items-center justify-between"
               >
                 <div className="flex items-center space-x-6">
                    <div className={`w-14 h-14 ${channel.color} rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:rotate-6 transition-transform`}>
                       <channel.icon size={24} />
                    </div>
                    <div>
                       <h3 className="font-bold text-brand-text group-hover:text-brand-primary transition-colors">{channel.name}</h3>
                       <p className="text-[10px] uppercase tracking-widest text-brand-text/40 font-bold mb-1">{channel.handle}</p>
                       <p className="text-[10px] text-gray-400 font-medium leading-tight max-w-[150px]">{channel.desc}</p>
                    </div>
                 </div>
                 <ExternalLink size={18} className="text-gray-200 group-hover:text-brand-primary transition-colors" />
               </motion.a>
             ))}
          </div>

          {/* Footer Branding */}
          <div className="bg-brand-text p-8 text-center">
             <div className="flex items-center justify-center space-x-3 text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary/40">
                <Globe size={12} />
                <span>Global Manufacturing Network hub.shreeradha.studio</span>
             </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
