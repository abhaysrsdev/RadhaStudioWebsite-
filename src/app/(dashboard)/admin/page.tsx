"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Users, 
  Package, 
  DollarSign, 
  AlertCircle,
  ArrowUpRight,
  Plus
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area 
} from "recharts";

const stats = [
  { name: "Total Revenue", value: "₹42.5L", change: "+12.5%", icon: DollarSign, color: "bg-blue-500" },
  { name: "Total Orders", value: "1,280", change: "+8.2%", icon: Package, color: "bg-purple-500" },
  { name: "Active Retailers", value: "850", change: "+4.1%", icon: Users, color: "bg-green-500" },
  { name: "B2B Conversion", value: "24.5%", change: "+2.4%", icon: TrendingUp, color: "bg-orange-500" },
];

const data = [
  { name: "Jan", revenue: 4000, orders: 2400 },
  { name: "Feb", revenue: 3000, orders: 1398 },
  { name: "Mar", revenue: 2000, orders: 9800 },
  { name: "Apr", revenue: 2780, orders: 3908 },
  { name: "May", revenue: 1890, orders: 4800 },
  { name: "Jun", revenue: 2390, orders: 3800 },
];

const recentOrders = [
  { id: "#ORD-7281", customer: "Raj Textiles", amount: "₹85,000", status: "Processing" },
  { id: "#ORD-7282", customer: "Modern Ethnic", amount: "₹1,20,000", status: "Dispatched" },
  { id: "#ORD-7283", customer: "Saree Sansar", amount: "₹45,000", status: "Pending" },
  { id: "#ORD-7284", customer: "Mehra Bros", amount: "₹92,500", status: "Delivered" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-text">Platform Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Real-time snapshots of your manufacturing ecosystem.</p>
        </div>
        <div className="flex space-x-3">
           <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold bg-white hover:bg-gray-50 transition-all">Download Report</button>
           <button className="px-4 py-2 bg-brand-primary text-brand-text rounded-xl text-sm font-bold shadow-lg shadow-brand-primary/20 flex items-center space-x-2">
              <Plus size={18} />
              <span>Add New Design</span>
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-3 rounded-2xl text-white", stat.color)}>
                <stat.icon size={20} />
              </div>
              <span className="text-green-500 text-xs font-bold bg-green-50 px-2 py-1 rounded-lg">
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{stat.name}</p>
              <h3 className="text-2xl font-bold text-brand-text mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-10">
              <h3 className="font-serif text-xl font-bold">Revenue Growth</h3>
              <select className="bg-gray-50 border-0 text-xs font-bold rounded-lg px-3 py-2 outline-none">
                 <option>Last 6 Months</option>
                 <option>Year to Date</option>
              </select>
           </div>
           <div style={{ width: '100%', height: 300, minHeight: 300, position: 'relative' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} dx={-10} />
                  <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="bg-brand-text text-white p-8 rounded-[40px] shadow-xl relative overflow-hidden flex flex-col justify-between">
           <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
           <div>
              <h3 className="text-xl font-serif font-bold mb-2">Smart Insights</h3>
              <p className="text-white/40 text-xs">AI-generated platform suggestions</p>
           </div>
           
           <div className="space-y-4 mt-8">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                 <div className="flex items-center space-x-3 mb-2">
                    <TrendingUp size={16} className="text-brand-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">Demand Surge</span>
                 </div>
                 <p className="text-xs text-white/60 leading-relaxed">"Indo-Western Gowns" are seeing a 40% increase in inquiries from UAE based retailers.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                 <div className="flex items-center space-x-3 mb-2">
                    <AlertCircle size={16} className="text-orange-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-400">Inventory Alert</span>
                 </div>
                 <p className="text-xs text-white/60 leading-relaxed">Raw fabric stocks for "Banarasi Silk" are low. 4 bulk orders pending production.</p>
              </div>
           </div>

           <button className="w-full mt-8 py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-xs font-bold transition-all border border-white/5">
              Generate Detailed Report
           </button>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
         <div className="flex justify-between items-center mb-8">
            <h3 className="font-serif text-xl font-bold">Recent Bulk Orders</h3>
            <Link href="/admin/orders" className="text-xs font-bold text-brand-primary underline uppercase tracking-widest">View All Orders</Link>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                  <tr className="border-b border-gray-50">
                     <th className="pb-4 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Order ID</th>
                     <th className="pb-4 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Customer</th>
                     <th className="pb-4 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Amount</th>
                     <th className="pb-4 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Status</th>
                     <th className="pb-4 text-[10px] uppercase tracking-widest text-gray-400 font-bold text-right">Action</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="group hover:bg-gray-50/50 transition-all">
                       <td className="py-5 font-bold text-sm text-brand-text">{order.id}</td>
                       <td className="py-5 text-sm text-gray-600 font-medium">{order.customer}</td>
                       <td className="py-5 text-sm font-bold text-brand-text">{order.amount}</td>
                       <td className="py-5">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter",
                            order.status === "Dispatched" ? "bg-green-50 text-green-600" :
                            order.status === "Processing" ? "bg-blue-50 text-blue-600" :
                            "bg-orange-50 text-orange-600"
                          )}>
                             {order.status}
                          </span>
                       </td>
                       <td className="py-5 text-right">
                          <button className="p-2 hover:bg-brand-primary/10 rounded-lg text-brand-text transition-all">
                             <ArrowUpRight size={18} />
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

import { cn } from "@/lib/utils";
