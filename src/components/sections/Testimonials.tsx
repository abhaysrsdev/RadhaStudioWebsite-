"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Khanna",
    role: "Retailer, Mumbai",
    content: "The quality of lehengas from Shree Radha Studio is unmatched in the Gandhi Nagar market. My boutique customers love the finish and the unique designs.",
    rating: 5,
  },
  {
    name: "Sunita Verma",
    role: "Exporter, UAE",
    content: "We've been sourcing bulk orders for our Dubai showrooms for 5 years. Their production speed and international packaging standards are top-notch.",
    rating: 5,
  },
  {
    name: "Deepak Mehra",
    role: "Wholesaler, Kolkata",
    content: "Direct wholesale pricing without compromising on embroidery detail. They are our most reliable supply partner for the festive season.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">Client Testimonials</h2>
          <p className="text-brand-text/60">Voices of our trusted business partners and retail pioneers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-brand-secondary/20 p-8 rounded-3xl relative border border-brand-primary/5 shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote className="absolute top-6 right-8 text-brand-primary/20" size={40} />
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < t.rating ? "text-brand-primary fill-brand-primary" : "text-brand-primary/20"}
                  />
                ))}
              </div>
              <p className="text-brand-text/80 mb-6 italic leading-relaxed">&quot;{t.content}&quot;</p>
              <div>
                <h4 className="font-bold text-lg">{t.name}</h4>
                <p className="text-sm text-brand-primary font-medium">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
