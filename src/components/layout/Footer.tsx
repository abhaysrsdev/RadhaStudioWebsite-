import Link from "next/link";
import Image from "next/image";
import { Globe, Briefcase, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-text text-brand-background pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div className="space-y-6">
          <Link href="/" className="flex flex-col items-start group">
            <div className="flex items-center space-x-3 mb-2">
              <div className="relative w-10 h-10 overflow-hidden rounded-full ring-2 ring-brand-primary/20 group-hover:ring-brand-primary/50 transition-all duration-300">
                <Image 
                  src="/logo.png" 
                  alt="Shree Radha Studio Logo" 
                  fill 
                  className="object-cover"
                />
              </div>
              <span className="brand-text text-xl font-bold tracking-tight">
                SHREE RADHA
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.4em] font-semibold text-brand-primary/80">
              Studio & Manufacturing
            </span>
          </Link>
          <p className="text-sm text-brand-background/60 leading-relaxed max-w-xs pt-2">
            Premium Ethnic Wear Manufacturer & Global Wholesale Supplier. Serving the textile industry since 1998 with quality, craft, and scale.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-brand-background/10 rounded-full hover:bg-brand-primary transition-colors">
              <Globe size={20} />
            </a>
            <a href="#" className="p-2 bg-brand-background/10 rounded-full hover:bg-brand-primary transition-colors">
              <Briefcase size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg font-semibold mb-6 text-brand-primary">Useful Links</h4>
          <ul className="space-y-4 text-sm text-brand-background/70">
            <li><Link href="/" className="hover:text-brand-primary transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-brand-primary transition-colors">About Us</Link></li>
            <li><Link href="/products" className="hover:text-brand-primary transition-colors">Our Collection</Link></li>
            <li><Link href="/gallery" className="hover:text-brand-primary transition-colors">Catalogue Shoot</Link></li>
            <li><Link href="/wholesale" className="hover:text-brand-primary transition-colors">Wholesale Inquiry</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-serif text-lg font-semibold mb-6 text-brand-primary">Collections</h4>
          <ul className="space-y-4 text-sm text-brand-background/70">
            <li><Link href="/products?category=lehenga" className="hover:text-brand-primary transition-colors">Designer Lehengas</Link></li>
            <li><Link href="/products?category=saree" className="hover:text-brand-primary transition-colors">Premium Sarees</Link></li>
            <li><Link href="/products?category=gown" className="hover:text-brand-primary transition-colors">Indo-Western Gowns</Link></li>
            <li><Link href="/products?category=coord" className="hover:text-brand-primary transition-colors">Suit Sets & Co-ords</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-serif text-lg font-semibold mb-6 text-brand-primary">Get In Touch</h4>
          <ul className="space-y-4 text-sm text-brand-background/70">
            <li className="flex items-start space-x-3">
              <MapPin size={28} className="text-brand-primary flex-shrink-0" />
              <span>Gandhi Nagar, Delhi - 110031, India <br/><span className="text-xs">(Asia's Largest Textile Market)</span></span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-brand-primary flex-shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-brand-primary flex-shrink-0" />
              <span>contact@shreeradhastudio.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-brand-background/10 flex flex-col md:flex-row justify-between items-center text-xs text-brand-background/40 gap-4">
        <p>© {currentYear} Shree Radha Studio. All Rights Reserved.</p>
        <div className="flex space-x-6">
          <Link href="/privacy" className="hover:text-brand-background/70">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-brand-background/70">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
