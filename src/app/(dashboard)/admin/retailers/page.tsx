"use client";

import { motion } from "framer-motion";
import { Users, Mail, Phone, MapPin, Search, Plus, MoreHorizontal, ShieldCheck } from "lucide-react";

const retailers = [
  { name: "Ananya Sharma", boutique: "Kuhu Boutiques", city: "Jaipur", status: "Premium Partner", email: "ananya@kuhu.in", orders: 12 },
  { name: "Rajesh Mehra", boutique: "Heritage Silks", city: "Surat", status: "Verified Shop", email: "rajesh@heritage.com", orders: 45 },
  { name: "Meera Kapoor", boutique: "Bridal Dreams", city: "Mumbai", status: "Premium Partner", email: "meera@bridal.in", orders: 8 },
  { name: "Sanjay Gupta", boutique: "Ethnic Vibes", city: "Delhi", status: "New Retailer", email: "sanjay@vibes.com", orders: 2 },
];

export default function AdminRetailers() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-text">Boutique Partners</h1>
          <p className="text-sm text-gray-500 mt-1">Directory of verified retailers and wholesale partners.</p>
        </div>
        <button className="bg-brand-primary text-brand-text px-6 py-3 rounded-2xl font-bold text-sm flex items-center space-x-2 hover:bg-brand-text hover:text-white transition-all shadow-lg active:scale-95">
          <Plus size={18} />
          <span>Add New Partner</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {retailers.map((retailer, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={retailer.name}
            className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-luxury group hover:border-brand-primary/30 transition-all"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-brand-background rounded-[20px] flex items-center justify-center text-brand-primary font-bold text-xl border border-brand-primary/10">
                {retailer.name[0]}
              </div>
              <button className="text-gray-300 hover:text-brand-text transition-colors">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <div className="space-y-1 mb-6">
              <h3 className="font-serif font-bold text-xl text-brand-text leading-tight">{retailer.name}</h3>
              <p className="text-sm text-brand-primary font-medium flex items-center space-x-1">
                 <ShieldCheck size={14} />
                 <span className="text-[10px] uppercase tracking-widest">{retailer.status}</span>
              </p>
            </div>
            
            <div className="space-y-3 pt-6 border-t border-gray-50">
              <div className="flex items-center space-x-3 text-gray-400">
                 <MapPin size={14} className="text-brand-primary" />
                 <span className="text-xs font-medium">{retailer.boutique}, {retailer.city}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                 <Mail size={14} />
                 <span className="text-xs">{retailer.email}</span>
              </div>
            </div>

            <div className="mt-8">
               <button className="w-full py-3 bg-brand-background rounded-xl text-[10px] uppercase tracking-widest font-bold text-brand-text hover:bg-brand-primary transition-all">
                  View Order History ({retailer.orders})
               </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
