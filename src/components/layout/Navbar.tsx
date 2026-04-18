"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LayoutDashboard, LogIn } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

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
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled
          ? "bg-brand-background/80 backdrop-blur-md border-b border-brand-primary/10 py-3 shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative w-10 h-10 overflow-hidden rounded-full ring-2 ring-brand-primary/20 group-hover:ring-brand-primary/50 transition-all duration-300">
            <Image 
              src="/logo.png" 
              alt="Shree Radha Studio Logo" 
              fill 
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="brand-text brand-text-shimmer text-xl md:text-2xl font-bold tracking-tight">
              SHREE RADHA
            </span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] font-semibold text-brand-primary/80 -mt-1">
              Studio &amp; Manufacturing
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium hover:text-brand-primary transition-colors tracking-wide uppercase"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center space-x-6">
          {status === "authenticated" ? (
            <Link
              href="/admin"
              className="flex items-center space-x-2 text-sm font-semibold bg-brand-primary text-brand-text px-6 py-2 rounded-full hover:bg-brand-text hover:text-white transition-all duration-300 shadow-lg shadow-brand-primary/20"
            >
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="flex items-center space-x-2 text-sm font-semibold text-brand-primary border border-brand-primary/30 px-6 py-2 rounded-full hover:bg-brand-primary hover:text-white transition-all duration-300"
            >
              <LogIn size={16} />
              <span>Login</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-brand-text"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-background border-b border-brand-primary/10 overflow-hidden"
          >
            <div className="flex flex-col space-y-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium hover:text-brand-primary transition-colors pb-2 border-b border-brand-primary/5"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/wholesale"
                className="bg-brand-primary text-white text-center py-3 rounded-md font-semibold mt-4"
                onClick={() => setIsOpen(false)}
              >
                Inquire for Wholesale
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
