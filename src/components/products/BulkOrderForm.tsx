"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, 
  Truck, 
  ChevronRight, 
  ShoppingBag, 
  X,
  Plus,
  Minus,
  MessageCircle,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SetOption {
  id: string;
  name: string;
  pieces: number;
  colors: string[];
}

const sizeSets: SetOption[] = [
  { id: "s1", name: "Standard Mix", pieces: 12, colors: ["Red", "Gold", "Cream"] },
  { id: "s2", name: "Premium Assorted", pieces: 24, colors: ["Pink", "Emerald", "Maroon", "Gold"] },
  { id: "s3", name: "Boutique Pack", pieces: 6, colors: ["Custom"] },
];

export default function BulkOrderForm({ product }: { product: any }) {
  const [selectedSet, setSelectedSet] = useState<SetOption | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const calculateTotalPieces = () => {
    if (!selectedSet) return 0;
    return selectedSet.pieces * quantity;
  };

  return (
    <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-xl space-y-8 h-full flex flex-col">
      <div className="flex items-center space-x-3 mb-2">
         <div className="p-2 bg-brand-primary/10 text-brand-primary rounded-lg italic">
            <ShoppingBag size={20} />
         </div>
         <h3 className="text-xl font-serif font-bold">B2B Order Desk</h3>
      </div>

      <div className="space-y-4">
        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Select Packing Set</label>
        <div className="space-y-3">
          {sizeSets.map((set) => (
            <button
              key={set.id}
              onClick={() => setSelectedSet(set)}
              className={cn(
                "w-full p-4 rounded-2xl border transition-all text-left flex justify-between items-center group",
                selectedSet?.id === set.id 
                  ? "border-brand-primary bg-brand-primary/5 ring-1 ring-brand-primary" 
                  : "border-gray-100 hover:border-brand-primary/30"
              )}
            >
              <div>
                 <p className="text-sm font-bold text-brand-text">{set.name}</p>
                 <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-tighter">{set.pieces} Pieces / Set • {set.colors.join(", ")}</p>
              </div>
              <div className={cn(
                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                selectedSet?.id === set.id ? "border-brand-primary bg-brand-primary" : "border-gray-200"
              )}>
                 {selectedSet?.id === set.id && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Box Quantity</label>
        <div className="flex items-center space-x-6 bg-gray-50 p-4 rounded-2xl border border-gray-100">
           <button 
             onClick={() => setQuantity(Math.max(1, quantity - 1))}
             className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-text hover:bg-brand-primary transition-all disabled:opacity-30"
             disabled={quantity === 1}
           >
              <Minus size={18} />
           </button>
           <div className="flex-1 text-center">
              <span className="text-2xl font-serif font-bold text-brand-text">{quantity}</span>
              <span className="text-xs text-brand-text/40 block font-bold uppercase tracking-widest">Sets</span>
           </div>
           <button 
             onClick={() => setQuantity(quantity + 1)}
             className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-text hover:bg-brand-primary transition-all"
           >
              <Plus size={18} />
           </button>
        </div>
      </div>

      <div className="flex-grow flex flex-col justify-end pt-10 border-t border-gray-50 space-y-6">
         <div className="flex justify-between items-end">
            <div>
               <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Total Items for Enquiry</p>
               <h3 className="text-3xl font-serif font-bold text-brand-text">{calculateTotalPieces()} <span className="text-sm text-gray-400">Pieces</span></h3>
            </div>
            <div className="text-right">
               <p className="text-[10px] uppercase font-bold tracking-widest text-brand-primary">Direct Factory Price</p>
               <p className="text-xs font-bold text-brand-text">Approval Required</p>
            </div>
         </div>

         <div className="space-y-3">
            <button 
              onClick={() => setShowConfirmation(true)}
              disabled={!selectedSet}
              className="w-full bg-brand-text text-white py-5 rounded-3xl font-bold flex items-center justify-center space-x-3 shadow-xl hover:bg-brand-primary hover:text-brand-text transition-all disabled:opacity-30 group"
            >
               <span>Request Wholesale Quote</span>
               <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full py-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] hover:text-brand-primary transition-colors">
               Compare with other designs
            </button>
         </div>
      </div>

      {/* Mini Legend */}
      <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-50">
         <div className="flex items-center space-x-3 text-gray-400">
            <Clock size={16} />
            <span className="text-[10px] font-bold uppercase tracking-wider">7-10 Days Lead</span>
         </div>
         <div className="flex items-center space-x-3 text-gray-400">
            <Truck size={16} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Pan India Supply</span>
         </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showConfirmation && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setShowConfirmation(false)} className="absolute inset-0 bg-brand-text/60 backdrop-blur-sm" />
             <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-12 rounded-[40px] shadow-2xl relative z-10 max-w-sm w-full text-center">
                <div className="w-16 h-16 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mx-auto mb-6">
                   <MessageCircle size={32} />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">Request Sent!</h3>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed">Our wholesale team has received your request for <span className="font-bold text-brand-text">{calculateTotalPieces()} pieces</span> of {product.title}. We will revert with custom pricing shortly.</p>
                <button onClick={() => setShowConfirmation(false)} className="w-full py-4 bg-brand-text text-white rounded-2xl font-bold text-sm">Close Dashboard</button>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
