"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Send, User, Building, Mail, Phone, Info, Loader2 } from "lucide-react";
import { useState } from "react";

export default function CatalogModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    requirement: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        // Reset form
        setFormData({
            name: "",
            businessName: "",
            email: "",
            phone: "",
            requirement: "",
        });
      } else {
        const data = await response.json();
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Failed to connect to server. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
        >
          <div className="absolute inset-0 bg-brand-text/90 backdrop-blur-xl" onClick={onClose} />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-brand-background w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            {/* Decoration Side */}
            <div className="hidden md:block w-1/3 bg-brand-text p-12 text-white relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-transparent" />
               <div className="relative z-10 space-y-12">
                  <div className="space-y-4">
                    <span className="text-brand-primary font-bold uppercase tracking-[0.4em] text-[10px]">Since 1998</span>
                    <h3 className="text-3xl font-serif font-bold">Luxury <br /> B2B Access</h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4 text-white/60">
                      <div className="w-8 h-[1px] bg-brand-primary" />
                      <p className="text-[10px] uppercase tracking-widest">Seasonal Trend-sets</p>
                    </div>
                    <div className="flex items-center space-x-4 text-white/60">
                      <div className="w-8 h-[1px] bg-brand-primary" />
                      <p className="text-[10px] uppercase tracking-widest">Fabric Swatch Access</p>
                    </div>
                    <div className="flex items-center space-x-4 text-white/60">
                      <div className="w-8 h-[1px] bg-brand-primary" />
                      <p className="text-[10px] uppercase tracking-widest">Exclusive Wholesale Pricing</p>
                    </div>
                  </div>

                  <div className="pt-10">
                    <p className="text-xs text-white/40 leading-relaxed italic">
                      "Granting boutique owners the craftsmanship they deserve."
                    </p>
                  </div>
               </div>
            </div>

            {/* Form Side */}
            <div className="flex-1 p-10 md:p-16 overflow-y-auto max-h-[90vh]">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-brand-text mb-2">Request Catalog</h2>
                  <p className="text-brand-text/40 text-sm">Please provide your business details for exclusive access.</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-brand-text/5 rounded-full transition-colors font-bold uppercase tracking-widest text-[10px]">
                  <X size={24} />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                  >
                    {error && (
                        <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold border border-red-100">
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/40 ml-2">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
                          <input 
                            required 
                            type="text" 
                            placeholder="John Doe" 
                            className="w-full bg-brand-secondary/5 border border-brand-text/10 rounded-2xl py-4 pl-12 pr-6 focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-brand-text/20"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/40 ml-2">Boutique/Company</label>
                        <div className="relative">
                          <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
                          <input 
                            required 
                            type="text" 
                            placeholder="Radha Designs" 
                            className="w-full bg-brand-secondary/5 border border-brand-text/10 rounded-2xl py-4 pl-12 pr-6 focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-brand-text/20"
                            value={formData.businessName}
                            onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/40 ml-2">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
                          <input 
                            required 
                            type="email" 
                            placeholder="john@boutique.com" 
                            className="w-full bg-brand-secondary/5 border border-brand-text/10 rounded-2xl py-4 pl-12 pr-6 focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-brand-text/20"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/40 ml-2">Contact Number</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
                          <input 
                            required 
                            type="tel" 
                            placeholder="+91 XXXX XXX XXX" 
                            className="w-full bg-brand-secondary/5 border border-brand-text/10 rounded-2xl py-4 pl-12 pr-6 focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-brand-text/20"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/40 ml-2">Brief Interest</label>
                      <div className="relative">
                        <Info className="absolute left-4 top-4 text-brand-primary/40" size={18} />
                        <textarea 
                            rows={3} 
                            placeholder="Tell us about your requirements..." 
                            className="w-full bg-brand-secondary/5 border border-brand-text/10 rounded-2xl py-4 pl-12 pr-6 focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-brand-text/20 resize-none"
                            value={formData.requirement}
                            onChange={(e) => setFormData({...formData, requirement: e.target.value})}
                        ></textarea>
                      </div>
                    </div>

                    <button 
                        disabled={isLoading}
                        type="submit" 
                        className="w-full bg-brand-text text-white py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs flex items-center justify-center space-x-3 hover:bg-brand-primary hover:text-brand-text transition-all duration-500 glow-gold shadow-xl disabled:opacity-50"
                    >
                      {isLoading ? <Loader2 className="animate-spin" size={18} /> : (
                        <>
                            <Send size={14} />
                            <span>Request Access</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-10 text-center space-y-6"
                  >
                    <div className="w-20 h-20 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center shadow-inner">
                       <Send size={40} className="animate-bounce" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-brand-text">Application Received</h3>
                    <p className="text-brand-text/40 max-w-sm mx-auto">
                      Our concierge team will review your boutique's profile and contact you within 24 hours with the full digital catalog.
                    </p>
                    <button 
                        onClick={onClose}
                        className="text-brand-primary font-bold hover:underline text-sm"
                    >
                        Close
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
