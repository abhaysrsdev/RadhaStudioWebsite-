"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingBag, Eye, Trash2, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const wishlistItems = [
  { id: 1, name: "Regal Velvet Lehenga", category: "Bridal Wear", price: "₹24,500", image: "/categories/lehenga.png" },
  { id: 2, name: "Banarasi Heritage Saree", category: "Luxury Saree", price: "₹8,900", image: "/categories/saree.png" },
  { id: 3, name: "Crystal Embellished Gown", category: "Indo-Western", price: "₹18,200", image: "/categories/gown.png" },
];

export default function ClientWishlist() {
  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-text">My Curated Wishlist</h1>
          <p className="text-sm text-gray-500 mt-1">Saved masterpieces for your next luxury procurement.</p>
        </div>
        <button className="flex items-center space-x-2 bg-brand-primary text-brand-text px-6 py-3 rounded-2xl font-bold text-sm shadow-lg hover:bg-brand-text hover:text-white transition-all">
          <ShoppingBag size={18} />
          <span>Move All to Bulk Order</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {wishlistItems.map((item, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={item.id}
            className="group bg-white rounded-[40px] overflow-hidden border border-gray-100 shadow-luxury transition-all hover:border-brand-primary/20"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
               <Image 
                 src={item.image} 
                 alt={item.name} 
                 fill 
                 className="object-cover transition-transform duration-1000 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-brand-text/0 group-hover:bg-brand-text/20 transition-all duration-500" />
               <button className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-md rounded-2xl text-red-500 shadow-xl hover:bg-red-500 hover:text-white transition-all">
                  <Trash2 size={18} />
               </button>
            </div>
            
            <div className="p-8 space-y-4">
              <div className="flex justify-between items-start">
                 <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-brand-primary mb-1">{item.category}</p>
                    <h3 className="text-xl font-serif font-bold text-brand-text">{item.name}</h3>
                 </div>
                 <p className="text-lg font-bold text-brand-text">{item.price}</p>
              </div>
              
              <div className="flex gap-3 pt-4">
                 <button className="flex-1 bg-brand-primary text-brand-text py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-brand-text hover:text-white transition-all">
                    Add to Inquiry
                 </button>
                 <Link href="/products" className="p-3 bg-brand-background text-brand-text rounded-xl hover:bg-gray-200 transition-all">
                    <Eye size={18} />
                 </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {wishlistItems.length === 0 && (
        <div className="py-32 text-center space-y-6">
           <div className="w-20 h-20 bg-brand-background rounded-full flex items-center justify-center mx-auto text-gray-300">
              <Heart size={40} />
           </div>
           <h3 className="text-2xl font-serif font-bold text-brand-text">Your list is currently empty.</h3>
           <Link href="/products" className="inline-flex items-center space-x-2 text-brand-primary font-bold uppercase tracking-widest text-sm hover:underline">
              <span>Continue Browsing Collections</span>
              <ArrowUpRight size={18} />
           </Link>
        </div>
      )}
    </div>
  );
}
