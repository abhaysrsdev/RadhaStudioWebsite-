"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Phone, ArrowUpRight, Sparkles } from "lucide-react";
import { useModals } from "@/components/providers/ModalProvider";

const footerLinks = [
  {
    title: "Collections",
    links: [
      { name: "Bridal Wear", href: "/products?category=bridal" },
      { name: "Luxury Sarees", href: "/products?category=saree" },
      { name: "Designer Gowns", href: "/products?category=gown" },
      { name: "Indo-Western", href: "/products?category=indo-western" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Our Story", href: "/about" },
      { name: "Craftsmanship", href: "/#craftsmanship" },
      { name: "Wholesale", href: "/wholesale" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Request Catalog", href: "/#catalog" },
      { name: "Bulk Orders", href: "/wholesale" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy" },
    ],
  },
];

export default function Footer() {
  const { openSocials } = useModals();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-text text-white pt-24 pb-12 overflow-hidden relative">
      {/* Decorative Gold Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-8">
            <Link href="/" className="flex flex-col group">
              <span className="brand-text text-3xl font-bold tracking-[0.2em] mb-1">SHREE RADHA</span>
              <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-brand-primary/60">Studio & Manufacturing</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm font-light">
              Since 1998, we have been crafting the finest ethnic couture in the heart of Gandhi Nagar, Delhi. Our legacy is built on the pillars of quality, artistry, and the trust of thousands of retailers across India.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: Sparkles, name: "Instagram" },
                { Icon: MessageCircle, name: "WhatsApp" },
                { Icon: Mail, name: "Email" },
                { Icon: Phone, name: "Phone" }
              ].map((social, i) => {
                return (
                  <motion.button
                    key={i}
                    onClick={openSocials}
                    whileHover={{ y: -5, color: "#C5A047" }}
                    className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-white/60 transition-colors border border-white/5"
                    aria-label={social.name}
                  >
                    <social.Icon size={18} />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            {footerLinks.map((group) => (
              <div key={group.title} className="space-y-6">
                <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-brand-primary">
                  {group.title}
                </h4>
                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href} 
                        className="text-sm text-white/50 hover:text-white transition-all flex items-center group/link"
                      >
                        <span>{link.name}</span>
                        <ArrowUpRight size={12} className="ml-1 opacity-0 group-hover/link:opacity-100 transition-all -translate-y-1 group-hover/link:translate-y-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact/Location Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-y border-white/5 mb-12">
          <div className="flex items-center space-x-4">
            <div className="text-brand-primary"><MapPin size={20} /></div>
            <div className="text-sm">
              <p className="text-white/40 uppercase text-[10px] tracking-widest mb-1">Visit Factory</p>
              <p className="text-white/80 font-medium">Gandhi Nagar, Delhi-110031</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-brand-primary"><Phone size={20} /></div>
            <div className="text-sm">
              <p className="text-white/40 uppercase text-[10px] tracking-widest mb-1">B2B Inquiries</p>
              <p className="text-white/80 font-medium">+91-9999XXXXXX</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-brand-primary"><Mail size={20} /></div>
            <div className="text-sm">
              <p className="text-white/40 uppercase text-[10px] tracking-widest mb-1">Official Support</p>
              <p className="text-white/80 font-medium">info@shreeradha.studio</p>
            </div>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/20 space-y-4 md:space-y-0">
          <p>© {currentYear} SHREE RADHA STUDIO & MANUFACTURING. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8">
            <Link href="/privacy" className="hover:text-brand-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-primary transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
