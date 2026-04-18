"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { 
  Plus, 
  Upload, 
  Sparkles, 
  X, 
  Loader2, 
  Package, 
  Search,
  MoreVertical,
  Filter
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function AdminProductsPage() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [aiTags, setAiTags] = useState<{ category: string, color: string, fabric: string } | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadPreview(URL.createObjectURL(file));
      simulateAiTagging();
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'image/*': [] },
    multiple: false 
  });

  const simulateAiTagging = () => {
    setIsAnalyzing(true);
    setAiTags(null);
    
    // Simulating AI processing time
    setTimeout(() => {
      setIsAnalyzing(false);
      setAiTags({
        category: "Lehenga",
        color: "Royal Gold",
        fabric: "Pure Velvet"
      });
    }, 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-text">Product Registry</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your design catalogue with AI-powered tagging.</p>
        </div>
        <button 
          onClick={() => setIsAddOpen(true)}
          className="bg-brand-primary text-brand-text px-6 py-3 rounded-2xl font-bold flex items-center space-x-2 shadow-xl shadow-brand-primary/20 hover:scale-105 transition-transform"
        >
          <Plus size={20} />
          <span>Add Design</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
           <input 
             type="text" 
             placeholder="Search by SKU, Name or Category..." 
             className="w-full pl-12 pr-4 py-3 bg-gray-50 border-0 rounded-2xl text-sm focus:ring-2 focus:ring-brand-primary/50 outline-none"
           />
        </div>
        <div className="flex items-center space-x-3">
           <button className="flex items-center space-x-2 px-4 py-3 bg-gray-50 rounded-2xl text-xs font-bold text-gray-500 hover:bg-gray-100 transition-all border border-transparent">
              <Filter size={16} />
              <span>Filters</span>
           </button>
           <button className="flex items-center space-x-2 px-4 py-3 bg-gray-50 rounded-2xl text-xs font-bold text-gray-500 hover:bg-gray-100 transition-all border border-transparent">
              <Package size={16} />
              <span>Bulk Action</span>
           </button>
        </div>
      </div>

      {/* Product List Table Mock */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
         <table className="w-full text-left">
            <thead className="bg-gray-50/50">
               <tr>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Design Image</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Product Title</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Retail Price</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Stock Status</th>
                  <th className="px-8 py-5 text-[10px] uppercase tracking-widest text-gray-400 font-bold text-right">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {[1,2,3,4,5].map((i) => (
                 <tr key={i} className="hover:bg-gray-50/50 transition-all group">
                    <td className="px-8 py-4">
                       <div className="w-16 h-20 bg-gray-100 rounded-xl relative overflow-hidden">
                          <Image src="/hero.png" alt="Product" fill className="object-cover" />
                       </div>
                    </td>
                    <td className="px-8 py-4">
                       <h4 className="font-bold text-brand-text text-sm">Design #SRD-99{i}</h4>
                       <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1">Bridal Saree • Silk</p>
                    </td>
                    <td className="px-8 py-4">
                       <p className="font-bold text-sm">₹8,500 <span className="text-[10px] text-gray-400 font-normal">/pc</span></p>
                       <p className="text-[10px] text-brand-primary font-bold">MOQ: 10pcs</p>
                    </td>
                    <td className="px-8 py-4">
                       <span className="flex items-center space-x-2 text-green-600">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                          <span className="text-xs font-bold">In Stock (120)</span>
                       </span>
                    </td>
                    <td className="px-8 py-4 text-right">
                       <button className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-all">
                          <MoreVertical size={18} />
                       </button>
                    </td>
                 </tr>
               ))}
            </tbody>
         </table>
      </div>

      {/* Add Product Modal (SaaS Style) */}
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddOpen(false)}
              className="absolute inset-0 bg-brand-text/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-4xl rounded-[40px] shadow-2xl relative z-10 overflow-hidden flex flex-col md:flex-row h-[90vh] md:h-auto"
            >
               {/* Left: Uploader */}
               <div className="md:w-1/2 bg-gray-50/50 p-10 border-r border-gray-100">
                  <div className="flex items-center space-x-3 mb-8">
                     <div className="p-2 bg-brand-primary/10 text-brand-primary rounded-lg italic">
                        <Sparkles size={20} />
                     </div>
                     <h3 className="text-xl font-serif font-bold">AI Smart Uploader</h3>
                  </div>

                  <div 
                    {...getRootProps()} 
                    className={cn(
                      "aspect-[3/4] border-2 border-dashed rounded-[32px] flex flex-col items-center justify-center p-8 transition-all cursor-pointer",
                      isDragActive ? "border-brand-primary bg-brand-primary/5" : "border-gray-200 hover:border-brand-primary/50 hover:bg-gray-50"
                    )}
                  >
                    <input {...getInputProps()} />
                    {uploadPreview ? (
                      <div className="relative w-full h-full rounded-2xl overflow-hidden group">
                        <Image src={uploadPreview} alt="Preview" fill className="object-cover" />
                        <div className="absolute inset-0 bg-brand-text/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <p className="text-white text-xs font-bold ring-1 ring-white/20 p-2 rounded-lg">Replace Image</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-gray-400 shadow-sm mb-4">
                           <Upload size={32} />
                        </div>
                        <p className="text-sm font-bold text-gray-500">Drag & Drop Product Image</p>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-2">Maximum file size: 5MB</p>
                      </>
                    )}
                  </div>

                  <AnimatePresence>
                     {isAnalyzing && (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="mt-6 p-4 bg-brand-text text-white rounded-2xl flex items-center justify-between"
                        >
                           <div className="flex items-center space-x-3">
                              <Loader2 size={18} className="animate-spin text-brand-primary" />
                              <span className="text-xs font-bold tracking-wide italic">AI is detecting details...</span>
                           </div>
                        </motion.div>
                     )}
                     
                     {aiTags && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-6 space-y-3"
                        >
                           <p className="text-[10px] font-bold uppercase tracking-widest text-blue-500 ml-1">AI Detected Labels √</p>
                           <div className="flex flex-wrap gap-2">
                              {Object.entries(aiTags).map(([key, val]) => (
                                <span key={key} className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-bold uppercase tracking-wide border border-blue-100 italic">
                                   {key}: {val}
                                </span>
                              ))}
                           </div>
                        </motion.div>
                     )}
                  </AnimatePresence>
               </div>

               {/* Right: Form */}
               <div className="md:w-1/2 p-10 space-y-8 overflow-y-auto max-h-full">
                  <div className="flex justify-between items-start">
                     <h3 className="text-2xl font-serif font-bold">Product Details</h3>
                     <button onClick={() => setIsAddOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-400"><X size={20} /></button>
                  </div>

                  <form className="space-y-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Title / SKU</label>
                        <input type="text" defaultValue={aiTags ? `Designer ${aiTags.category} - #${Math.floor(Math.random()*1000)}` : ""} className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-0 focus:ring-2 focus:ring-brand-primary/50 outline-none text-sm font-medium" />
                     </div>
                     
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Category</label>
                           <select className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-0 focus:ring-2 focus:ring-brand-primary/50 outline-none text-sm font-medium">
                              <option>{aiTags?.category || "Select Category"}</option>
                              <option>Saree</option>
                              <option>Lehenga</option>
                              <option>Gown</option>
                           </select>
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Wholesale Price</label>
                           <input type="number" placeholder="₹" className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-0 focus:ring-2 focus:ring-brand-primary/50 outline-none text-sm font-medium" />
                        </div>
                     </div>

                     <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Description</label>
                        <textarea rows={3} className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-0 focus:ring-2 focus:ring-brand-primary/50 outline-none text-sm font-medium" placeholder="Describe the craft..." />
                     </div>

                     <button type="submit" className="w-full bg-brand-text text-white py-5 rounded-2xl font-bold hover:bg-brand-primary hover:text-brand-text transition-all shadow-xl">
                        Publish to Catalogue
                     </button>
                  </form>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
