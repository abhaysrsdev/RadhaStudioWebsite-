"use client";

import { useState } from "react";
import HomeLayout from "@/components/layout/HomeLayout";
import { Send, CheckCircle, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function WholesalePage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    phone: "",
    email: "",
    requirement: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Error connecting to server. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <HomeLayout>
      <section className="pt-40 pb-20 bg-brand-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
             {/* Left Column: Info */}
             <div className="space-y-12">
                <div className="space-y-4">
                  <h1 className="text-5xl md:text-6xl font-serif font-bold text-brand-text">Bulk & Wholesale <br /><span className="text-brand-primary">Inquiry</span></h1>
                  <p className="text-brand-text/60 text-lg">Partner with Shree Radha Studio for premium ethnic wear at factory-direct pricing.</p>
                </div>

                <div className="space-y-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-primary shadow-sm border border-brand-primary/10 flex-shrink-0">
                      <span className="font-bold underline">01</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Direct Manufacturing</h4>
                      <p className="text-brand-text/50 text-sm italic leading-relaxed">No middlemen involved. We manufacture in our Gandhi Nagar unit, ensuring the best margins for your retail business.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-primary shadow-sm border border-brand-primary/10 flex-shrink-0">
                       <span className="font-bold underline">02</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Global Shipping</h4>
                      <p className="text-brand-text/50 text-sm italic leading-relaxed">We ship to over 20 countries. Specialized packing for export ensures that lehengas and gowns reach in pristine condition.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-primary shadow-sm border border-brand-primary/10 flex-shrink-0">
                       <span className="font-bold underline">03</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Private Labeling</h4>
                      <p className="text-brand-text/50 text-sm italic leading-relaxed">Launching your own brand? We provide white-label manufacturing services for large-scale boutique owners.</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-brand-secondary/30 rounded-3xl flex items-start space-x-4 border border-brand-primary/10">
                   <Info className="text-brand-primary flex-shrink-0" size={24} />
                   <p className="text-xs text-brand-text/60 italic">Note: Wholesale orders are subject to a Minimum Order Quantity (MOQ). Retail-only inquiries may not be entertained in this section.</p>
                </div>
             </div>

             {/* Right Column: Form */}
             <div className="relative">
                <div className="absolute inset-0 bg-brand-primary/5 rounded-[40px] blur-3xl z-0" />
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative z-10 bg-white p-10 md:p-12 rounded-[40px] shadow-2xl border border-brand-primary/10"
                >
                  {isSubmitted ? (
                    <div className="py-20 text-center space-y-6">
                       <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                          <CheckCircle size={48} />
                       </div>
                       <h3 className="text-3xl font-serif font-bold">Inquiry Received!</h3>
                       <p className="text-brand-text/60">Thank you for reaching out. Our wholesale representative will contact you via phone/WhatsApp within 24 hours.</p>
                       <button onClick={() => setIsSubmitted(false)} className="text-brand-primary font-bold hover:underline">Submit another inquiry</button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-text/50 ml-1">Your Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-brand-background px-6 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-text/50 ml-1">Business Name</label>
                          <input 
                            type="text" 
                            className="w-full bg-brand-background px-6 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none"
                            placeholder="Your Store/Brand Name"
                            value={formData.businessName}
                            onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-text/50 ml-1">Phone / WhatsApp</label>
                          <input 
                            required
                            type="tel" 
                            className="w-full bg-brand-background px-6 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none"
                            placeholder="+91..."
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-brand-text/50 ml-1">Email Address</label>
                          <input 
                            required
                            type="email" 
                            className="w-full bg-brand-background px-6 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none"
                            placeholder="contact@business.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-text/50 ml-1">Requirement Details</label>
                        <textarea 
                          required
                          rows={4}
                          className="w-full bg-brand-background px-6 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none"
                          placeholder="Please mention categories, expected quantity, and any customization needs."
                          value={formData.requirement}
                          onChange={(e) => setFormData({...formData, requirement: e.target.value})}
                        />
                      </div>

                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-brand-primary text-brand-text py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-brand-text hover:text-white transition-all shadow-xl group disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span>{isSubmitting ? "Sending Inquiry..." : "Submit Bulk Inquiry"}</span>
                        {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                      </button>
                    </form>
                  )}
                </motion.div>
             </div>
          </div>
        </div>
      </section>
    </HomeLayout>
  );
}
