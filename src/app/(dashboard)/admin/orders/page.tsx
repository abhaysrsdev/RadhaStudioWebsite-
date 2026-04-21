"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Search, Filter, ArrowUpRight, CheckCircle2, Clock, Truck, AlertCircle } from "lucide-react";

const orders = [
  { id: "#SR-9821", retailer: "Kuhu Boutiques", city: "Jaipur", amount: "₹84,500", status: "In Production", date: "2 Hours ago" },
  { id: "#SR-9820", retailer: "Heritage Silks", city: "Surat", amount: "₹1,24,000", status: "Shipped", date: "5 Hours ago" },
  { id: "#SR-9819", retailer: "Bridal Dreams", city: "Mumbai", amount: "₹2,10,000", status: "Delivered", date: "Yesterday" },
  { id: "#SR-9818", retailer: "Ethnic Vibes", city: "Delhi", amount: "₹45,200", status: "Pending Payment", date: "Yesterday" },
];

export default function AdminOrders() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-text">Bulk Orders</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and track your B2B manufacturing shipments.</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-primary transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Search by ID or Retailer..."
              className="bg-white border border-gray-200 pl-11 pr-4 py-3 rounded-2xl text-sm outline-none focus:border-brand-primary/50 transition-all w-64 shadow-sm"
            />
          </div>
          <button className="p-3 bg-white border border-gray-200 rounded-2xl text-gray-500 hover:text-brand-primary hover:border-brand-primary transition-all shadow-sm">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Active Production", value: "24", icon: Clock, color: "text-blue-500", bg: "bg-blue-50" },
          { label: "Ready to Dispatch", value: "08", icon: Package, color: "text-amber-500", bg: "bg-amber-50" },
          { label: "Transit", value: "12", icon: Truck, color: "text-brand-primary", bg: "bg-brand-primary/5" },
          { label: "Issues", value: "02", icon: AlertCircle, color: "text-red-500", bg: "bg-red-50" },
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex items-center space-x-4"
          >
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">{stat.label}</p>
              <p className="text-2xl font-serif font-bold text-brand-text">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-[40px] border border-gray-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-400">Order Details</th>
                <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-400">Retailer</th>
                <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-400">Amount</th>
                <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-400">Status</th>
                <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map((order, i) => (
                <tr key={order.id} className="hover:bg-gray-50/30 transition-colors">
                  <td className="px-8 py-6">
                    <div>
                      <p className="font-bold text-brand-text">{order.id}</p>
                      <p className="text-xs text-gray-400">{order.date}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div>
                      <p className="font-bold text-brand-text tracking-tight">{order.retailer}</p>
                      <p className="text-xs text-gray-400">{order.city}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="font-bold text-brand-text">{order.amount}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                      order.status === "In Production" ? "bg-blue-50 text-blue-600 border-blue-100" :
                      order.status === "Shipped" ? "bg-amber-50 text-amber-600 border-amber-100" :
                      order.status === "Delivered" ? "bg-green-50 text-green-600 border-green-100" :
                      "bg-gray-50 text-gray-600 border-gray-100"
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-brand-primary hover:text-brand-text transition-colors p-2 hover:bg-brand-primary/10 rounded-xl">
                      <ArrowUpRight size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Fixed missing import for Package icon
const Package = ({ size }: { size: number }) => (
  <ShoppingBag size={size} />
);

import { cn } from "@/lib/utils";
