"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, ShoppingCart, DollarSign, ArrowUpRight, ArrowDownRight, Sparkles } from "lucide-react";

export default function AdminAnalytics() {
  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-text">Performance Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Real-time data insights into your manufacturing ecosystem.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
          {['7D', '1M', '1Y', 'ALL'].map((tab) => (
            <button 
              key={tab}
              className={`px-6 py-2 text-[10px] uppercase tracking-widest font-bold rounded-xl transition-all ${
                tab === '1M' ? 'bg-brand-primary text-brand-text shadow-md' : 'text-gray-400 hover:text-brand-text'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { label: "Gross Revenue", value: "₹42.8L", trend: "+12.5%", positive: true, icon: DollarSign },
          { label: "Active Retailers", value: "1,280", trend: "+4.2%", positive: true, icon: Users },
          { label: "Units Manufactured", value: "8,642", trend: "-2.1%", positive: false, icon: ShoppingCart },
          { label: "Export Ratio", value: "32%", trend: "+8.4%", positive: true, icon: TrendingUp },
        ].map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label}
            className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-luxury relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-700" />
            <div className="relative z-10 space-y-4">
              <div className="w-12 h-12 bg-brand-background rounded-2xl flex items-center justify-center text-brand-primary">
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 mb-1">{stat.label}</p>
                <div className="flex items-end space-x-3">
                  <h3 className="text-3xl font-serif font-bold text-brand-text">{stat.value}</h3>
                  <div className={`flex items-center text-[10px] font-bold mb-1 ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    <span>{stat.trend}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[48px] border border-gray-100 shadow-xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-serif font-bold text-brand-text">Revenue Projection</h3>
            <Sparkles className="text-brand-primary animate-pulse" size={20} />
          </div>
          {/* Mock Chart Area */}
          <div className="h-64 flex items-end justify-between px-4">
            {[40, 60, 35, 90, 65, 80, 55, 95, 70, 85, 45, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 1, delay: i * 0.05 }}
                className="w-8 bg-brand-primary/20 hover:bg-brand-primary transition-colors cursor-pointer rounded-t-xl relative group/bar"
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-brand-text text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity">
                  ₹{h}k
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between mt-6 px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <span>Jan</span>
            <span>Jun</span>
            <span>Dec</span>
          </div>
        </div>

        <div className="bg-brand-text text-white p-10 rounded-[48px] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-[100px]" />
          <h3 className="text-xl font-serif font-bold mb-10 relative z-10">Category Mix</h3>
          <div className="space-y-8 relative z-10">
            {[
              { name: "Couture Lehenga", percent: 45 },
              { name: "Heritage Sarees", percent: 30 },
              { name: "Luxury Gowns", percent: 15 },
              { name: "Indo-Western", percent: 10 },
            ].map((cat) => (
              <div key={cat.name} className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-white/60">{cat.name}</span>
                  <span className="font-bold text-brand-primary">{cat.percent}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${cat.percent}%` }}
                    className="h-full bg-brand-primary"
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-12 py-4 border border-white/10 rounded-2xl text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-brand-text transition-all tracking-[0.3em]">
            Export Full Report
          </button>
        </div>
      </div>
    </div>
  );
}
