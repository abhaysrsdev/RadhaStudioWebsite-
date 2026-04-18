"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Premium Ethnic Wear"
          fill
          priority
          className="object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-text/50 to-transparent z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl text-white"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-block text-brand-primary font-semibold tracking-[0.2em] uppercase text-sm mb-4"
          >
            Since 1998 • Gandhi Nagar, Delhi
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-6 shadow-text">
            Premium Ethnic Wear <br />
            <span className="text-brand-primary">Manufacturer</span> & <br />
            Wholesale Supplier
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 font-light leading-relaxed max-w-lg">
            Elevating Indian traditions through high-quality manufacturing and timeless designs. Serving thousands of retailers across India.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/products"
              className="bg-brand-primary text-brand-text px-8 py-4 rounded-full font-bold flex items-center justify-center space-x-2 group hover:bg-brand-background transition-all duration-300"
            >
              <span>View Collection</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/wholesale"
              className="bg-transparent border border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-brand-text transition-all duration-300 flex items-center justify-center"
            >
              Contact for Bulk Orders
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-brand-primary to-transparent" />
      </motion.div>
    </section>
  );
}
