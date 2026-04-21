"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, LayoutDashboard, LogIn, FileText } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useModals } from "@/components/providers/ModalProvider";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Collection", href: "/products" },
  { name: "Gallery", href: "/gallery" },
  { name: "Wholesale", href: "/wholesale" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const { data: session, status } = useSession();
  const { openCatalog } = useModals();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Cinematic Reading Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand-primary origin-left z-[100] pointer-events-none"
        style={{ scaleX: scrollYProgress }}
      />

      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6",
          isScrolled
            ? "bg-brand-background/70 backdrop-blur-2xl border-b border-brand-primary/5 py-3 shadow-luxury"
            : "bg-transparent py-6"
        )}
      >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center space-x-4 group z-50">
          <div className="relative w-12 h-12 overflow-hidden rounded-full border border-brand-primary/20 bg-brand-background shadow-inner">
            <Image 
              src="/logo.png" 
              alt="Shree Radha Studio" 
              fill 
              sizes="48px"
              className="object-cover scale-90 group-hover:scale-100 transition-transform duration-700"
            />
          </div>
          <div className="flex flex-col">
            <span className="brand-text text-xl md:text-2xl font-bold tracking-widest text-[#1A1512]">
              SHREE RADHA
            </span>
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.6em] font-medium text-brand-primary/70 -mt-1">
              Studio &amp; Manufacturing
            </span>
          </div>
        </Link>

        {/* Desktop Centered Links */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative text-[13px] font-medium transition-colors tracking-[0.2em] uppercase text-brand-text/80 hover:text-brand-primary"
            >
              <span>{link.name}</span>
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-6">
          <button 
            onClick={openCatalog}
            className="flex items-center space-x-2 text-[12px] font-bold uppercase tracking-widest text-brand-primary border border-brand-primary/20 px-6 py-2.5 rounded-full hover:bg-brand-primary hover:text-brand-text transition-all duration-500 glow-gold"
          >
            <FileText size={14} />
            <span>Request Catalog</span>
          </button>
          
          {status === "authenticated" ? (
            <Link
              href={(session?.user as any)?.role === "admin" ? "/admin" : "/dashboard/client"}
              className="p-2.5 rounded-full glass border-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white transition-all shadow-luxury"
            >
              <LayoutDashboard size={18} />
            </Link>
          ) : (
            <Link
              href="/login"
              className="p-2.5 rounded-full border border-brand-text/5 text-brand-text/60 hover:text-brand-primary transition-all"
            >
              <LogIn size={18} />
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-brand-text z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Navigation Full-screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-brand-background z-40 flex flex-col justify-center items-center lg:hidden"
          >
            <div className="flex flex-col items-center space-y-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className="text-4xl font-serif text-brand-text hover:text-brand-primary transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-brand-primary text-brand-text px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm shadow-xl"
                onClick={() => {
                  setIsOpen(false);
                  openCatalog();
                }}
              >
                Request Catalog
              </motion.button>
            </div>
            
            {/* Elegant Mobile Footer */}
            <div className="absolute bottom-10 text-center">
              <p className="text-[10px] uppercase tracking-[0.4em] text-brand-text/40">Established in 1998</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </nav>
    </>
  );
}
