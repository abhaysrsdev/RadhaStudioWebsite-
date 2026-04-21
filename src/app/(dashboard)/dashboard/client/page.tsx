"use client";

import { motion } from "framer-motion";
import { 
  ShoppingBag, 
  Heart, 
  Clock, 
  Wallet, 
  MessageCircle,
  ArrowRight,
  TrendingUp,
  Download
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const buyerStats = [
  { name: "Total Purchased", value: "₹8.4L", icon: Wallet, color: "bg-gold-500" },
  { name: "Current Orders", value: "3 Active", icon: ShoppingBag, color: "bg-blue-500" },
  { name: "Saved Designs", value: "12 Items", icon: Heart, color: "bg-red-500" },
  { name: "Credit Limit", value: "₹2.5L", icon: TrendingUp, color: "bg-green-500" },
];

const myOrders = [
  { id: "#ORD-9901", status: "In Transit", items: 45, date: "12 Oct", total: "₹1,25,000" },
  { id: "#ORD-9852", status: "Delivered", items: 20, date: "05 Oct", total: "₹65,000" },
];

export default function ClientDashboard() {
  return (
    <div className="space-y-10">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-brand-text p-10 rounded-[40px] text-white relative overflow-hidden shadow-2xl">
         <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
         <div className="relative z-10 space-y-2">
            <h1 className="text-3xl font-serif font-bold">Namaste, Manish!</h1>
            <p className="text-white/50 text-sm">Your business has grown <span className="text-brand-primary font-bold">15%</span> this month. Explore new designs.</p>
         </div>
         <Link href="/products" className="relative z-10 mt-6 md:mt-0 bg-brand-primary text-brand-text px-8 py-4 rounded-2xl font-bold flex items-center space-x-2 hover:bg-white transition-all shadow-xl shadow-brand-primary/20">
            <span>Explore Catalogue</span>
            <ArrowRight size={18} />
         </Link>
      </div>

      {/* Buyer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {buyerStats.map((stat, i) => (
           <motion.div
             key={stat.name}
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: i * 0.1 }}
             className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-4"
           >
              <div className={cn("p-4 rounded-2xl text-white", stat.color)}>
                 <stat.icon size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">{stat.name}</p>
                <h3 className="text-xl font-bold text-brand-text">{stat.value}</h3>
              </div>
           </motion.div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Live Order Tracking */}
         <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center px-4">
               <h3 className="font-serif text-2xl font-bold">Active Transfers</h3>
               <Link href="/client/orders" className="text-xs font-bold text-brand-primary underline uppercase tracking-widest">History</Link>
            </div>
            
            <div className="space-y-4">
               {myOrders.map((order) => (
                 <div key={order.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-4">
                       <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-brand-text font-bold">
                          <ShoppingBag size={20} />
                       </div>
                       <div>
                          <h4 className="font-bold text-brand-text">{order.id}</h4>
                          <p className="text-xs text-gray-400">{order.items} Items • {order.date}</p>
                       </div>
                    </div>
                    
                    <div className="flex flex-col items-center">
                       <div className="flex items-center space-x-12 mb-2">
                          <div className={cn("w-2 h-2 rounded-full", order.status === "Delivered" ? "bg-green-500" : "bg-blue-500")} />
                          <div className="h-[1px] w-24 bg-gray-100" />
                          <div className="w-2 h-2 rounded-full bg-gray-200" />
                       </div>
                       <p className="text-[10px] uppercase font-bold tracking-widest text-brand-primary">{order.status}</p>
                    </div>

                    <div className="text-right">
                       <p className="font-bold text-brand-text">{order.total}</p>
                       <button className="text-[10px] font-bold text-gray-400 hover:text-brand-primary uppercase mt-1">Track Shipment</button>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         {/* Digital Catalogue Card */}
         <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden flex flex-col">
            <div className="relative aspect-video">
               <Image src="/hero.png" alt="Catalogue" fill className="object-cover" />
               <div className="absolute inset-0 bg-brand-text/40 flex items-center justify-center">
                  <div className="w-12 h-12 bg-brand-primary rounded-full flex items-center justify-center text-brand-text">
                     <Download size={20} />
                  </div>
               </div>
            </div>
            <div className="p-8 space-y-4 flex-grow">
               <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-widest rounded-full">New Release</span>
               <h3 className="text-xl font-serif font-bold">Winter Bridal 2024</h3>
               <p className="text-xs text-brand-text/50 leading-relaxed italic">Exclusive bulk catalogue for our verified network. Contains over 150+ unpublished designs.</p>
               <button className="w-full bg-brand-secondary/50 text-brand-text py-4 rounded-xl text-xs font-bold hover:bg-brand-primary transition-all mt-4 border border-brand-primary/10">
                  Open Digital Flipbook
               </button>
               <button className="w-full text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2 hover:text-brand-primary">Share via WhatsApp</button>
            </div>
         </div>
      </div>

      {/* Recommended Section Area */}
      <div className="bg-brand-secondary/20 p-10 rounded-[40px] border border-brand-primary/5">
         <div className="flex justify-between items-center mb-10">
            <div>
               <h3 className="font-serif text-2xl font-bold">Trending For Your Store</h3>
               <p className="text-brand-text/40 text-sm mt-1">AI-curated based on your previous orders.</p>
            </div>
            <button className="text-xs font-bold text-brand-primary underline uppercase tracking-widest">See Recommendations</button>
         </div>

         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1,2,3,4].map(i => (
              <div key={i} className="group cursor-pointer">
                 <div className="aspect-[3/4] relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all mb-4">
                    <Image src="/hero.png" alt="Trend" fill className="object-cover" />
                    <div className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                       <Heart size={16} className="text-red-500" />
                    </div>
                 </div>
                 <h4 className="font-bold text-sm text-brand-text line-clamp-1">Heavy Zardozi Fusion #{i}</h4>
                 <p className="text-xs text-brand-primary font-bold">₹12,500 / carton</p>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
