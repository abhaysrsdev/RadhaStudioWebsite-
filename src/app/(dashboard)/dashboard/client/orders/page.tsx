"use client";

import { motion } from "framer-motion";
import { Package, Truck, Clock, CheckCircle, ArrowRight, ExternalLink } from "lucide-react";

const clientOrders = [
  { id: "#SR-9821", date: "April 21, 2024", items: 5, amount: "₹84,500", status: "In Production", icon: Clock, color: "text-blue-500", bg: "bg-blue-50" },
  { id: "#SR-9710", date: "March 15, 2024", items: 12, amount: "₹1,42,000", status: "Delivered", icon: CheckCircle, color: "text-green-500", bg: "bg-green-50" },
];

export default function ClientOrders() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-serif font-bold text-brand-text">My Orders</h1>
        <p className="text-sm text-gray-500 mt-1">Track your wholesale procurement and manufacturing status.</p>
      </div>

      <div className="space-y-6">
        {clientOrders.map((order, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={order.id}
            className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-luxury group overflow-hidden relative"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="flex items-center space-x-6">
                <div className={`w-16 h-16 ${order.bg} ${order.color} rounded-3xl flex items-center justify-center flex-shrink-0`}>
                  <order.icon size={28} />
                </div>
                <div>
                  <div className="flex items-center space-x-3 mb-1">
                    <h3 className="text-xl font-bold text-brand-text">{order.id}</h3>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                      order.status === "Delivered" ? "bg-green-50 text-green-600 border-green-100" : "bg-blue-50 text-blue-600 border-blue-100"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 font-medium">Placed on {order.date} • {order.items} Masterpieces</p>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end md:space-x-12 border-t md:border-t-0 pt-6 md:pt-0 border-gray-50">
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Total Amount</p>
                  <p className="text-xl font-serif font-bold text-brand-text">{order.amount}</p>
                </div>
                <button className="flex items-center space-x-2 bg-brand-background text-brand-text px-6 py-3 rounded-2xl font-bold text-sm hover:bg-brand-primary transition-all group/btn">
                  <span>View Full Details</span>
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Status Progress Visualization */}
            <div className="mt-8 pt-8 border-t border-gray-50 grid grid-cols-4 gap-4">
               {[
                 { label: "Confirmed", active: true },
                 { label: "Manufacturing", active: order.status === "In Production" || order.status === "Delivered" },
                 { label: "Quality Check", active: order.status === "Delivered" },
                 { label: "Shipped", active: order.status === "Delivered" }
               ].map((step, idx) => (
                 <div key={idx} className="space-y-3">
                   <div className={`h-1.5 rounded-full transition-all duration-1000 ${step.active ? 'bg-brand-primary' : 'bg-gray-100'}`} />
                   <p className={`text-[9px] uppercase tracking-[0.2em] font-bold text-center ${step.active ? 'text-brand-primary' : 'text-gray-300'}`}>
                     {step.label}
                   </p>
                 </div>
               ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-brand-secondary/30 p-10 rounded-[48px] border border-brand-primary/10 flex flex-col md:flex-row items-center justify-between gap-8">
         <div className="flex items-center space-x-6">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-primary shadow-sm border border-brand-primary/10">
               <ExternalLink size={24} />
            </div>
            <div>
               <h4 className="font-serif font-bold text-xl text-brand-text">Need Assistance?</h4>
               <p className="text-sm text-brand-text/50">Our logistics concierge is available 24/7 for shipping queries.</p>
            </div>
         </div>
         <button className="px-10 py-4 bg-brand-text text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-brand-primary hover:text-brand-text transition-all shadow-xl">
            Open Support Ticket
         </button>
      </div>
    </div>
  );
}
