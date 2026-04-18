import HomeLayout from "@/components/layout/HomeLayout";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";

export default function ContactPage() {
  return (
    <HomeLayout>
      <section className="bg-brand-secondary/30 pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-serif font-bold mb-4">Visit Our Studio</h1>
          <p className="text-brand-text/60">Connect with us for partnerships, custom orders, or studio visits.</p>
        </div>
      </section>

      <section className="py-24 bg-brand-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Cards */}
            <div className="space-y-6">
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-brand-primary/5 flex items-start space-x-6 hover:shadow-lg transition-shadow">
                  <div className="p-4 bg-brand-secondary/50 rounded-2xl text-brand-primary"><MapPin size={24} /></div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Address</h4>
                    <p className="text-sm text-brand-text/60 leading-relaxed">
                      Main Market Road, Gandhi Nagar, <br />
                      Delhi - 110031, India
                    </p>
                    <a href="https://maps.google.com" target="_blank" className="text-xs font-bold text-brand-primary uppercase tracking-widest mt-3 inline-block">Get Directions</a>
                  </div>
               </div>

               <div className="bg-white p-8 rounded-3xl shadow-sm border border-brand-primary/5 flex items-start space-x-6 hover:shadow-lg transition-shadow">
                  <div className="p-4 bg-brand-secondary/50 rounded-2xl text-brand-primary"><Phone size={24} /></div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone & WhatsApp</h4>
                    <p className="text-sm text-brand-text/60 leading-relaxed">+91 98765 43210</p>
                    <p className="text-xs text-brand-text/40 mt-1">Available 10 AM - 8 PM IST</p>
                  </div>
               </div>

               <div className="bg-white p-8 rounded-3xl shadow-sm border border-brand-primary/5 flex items-start space-x-6 hover:shadow-lg transition-shadow">
                  <div className="p-4 bg-brand-secondary/50 rounded-2xl text-brand-primary"><Mail size={24} /></div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email Inquiry</h4>
                    <p className="text-sm text-brand-text/60 leading-relaxed">contact@shreeradhastudio.com</p>
                    <p className="text-sm text-brand-text/60 leading-relaxed">sales@shreeradhastudio.com</p>
                  </div>
               </div>
            </div>

            {/* Map Placeholder */}
            <div className="lg:col-span-2 relative rounded-[40px] overflow-hidden shadow-2xl min-h-[400px]">
               {/* Embed Google Maps Iframe here */}
               <div className="absolute inset-0 bg-brand-secondary/50 flex items-center justify-center flex-col text-center p-12">
                  <MapPin size={48} className="text-brand-primary mb-4 animate-bounce" />
                  <h3 className="text-2xl font-serif font-bold mb-2">Interactive Map</h3>
                  <p className="text-brand-text/50">Visit us in the heart of Gandhi Nagar, Delhi - India's Largest Textile Hub.</p>
                  <div className="mt-8 bg-brand-background px-6 py-3 rounded-full text-xs font-bold border border-brand-primary/20">
                    LAT: 28.6593 • LONG: 77.2662
                  </div>
               </div>
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14006.18274641978!2d77.2662!3d28.6593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfcedf5511555%3A0x6a005085ba3b49e2!2sGandhi%20Nagar%2C%20Delhi%2C%20110031!5e0!3m2!1sen!2sin!4v1713446000000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0 grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
               />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ / Timing Section */}
      <section className="py-24 bg-brand-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-serif font-bold">Studio Hours</h2>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-brand-primary/10 pb-2">
                  <span className="font-semibold">Monday - Saturday</span>
                  <span className="text-brand-text/60">10:30 AM - 08:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-brand-primary/10 pb-2">
                  <span className="font-semibold">Sunday</span>
                  <span className="text-brand-primary font-bold">Closed (Market Holiday)</span>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-6 bg-white rounded-2xl shadow-sm border border-brand-primary/10">
                <Clock className="text-brand-primary" />
                <p className="text-sm">Please book an appointment for boutique/bespoke consultations.</p>
              </div>
            </div>
            
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-xl">
               <Image src="/hero.png" alt="Studio Interior" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    </HomeLayout>
  );
}

// Ensure Image is imported
import Image from "next/image";
