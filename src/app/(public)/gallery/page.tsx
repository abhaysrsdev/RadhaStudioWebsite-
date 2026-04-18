"use client";

import Image from "next/image";
import HomeLayout from "@/components/layout/HomeLayout";
import { motion } from "framer-motion";

const galleryImages = [
  { id: 1, title: "Bridal Shoot 2024", image: "/hero-bg.png", span: "row-span-2 col-span-2" },
  { id: 2, title: "Summer Silk Collection", image: "/categories/saree.png", span: "row-span-1 col-span-1" },
  { id: 3, title: "Fusion Gowns", image: "/categories/gown.png", span: "row-span-1 col-span-1" },
  { id: 4, title: "Manufacturing Hub", image: "/about-workshop.png", span: "row-span-2 col-span-1" },
  { id: 5, title: "Designer Lehenga", image: "/categories/lehenga.png", span: "row-span-1 col-span-1" },
  { id: 6, title: "Wholesale Catalogue", image: "/categories/saree.png", span: "row-span-1 col-span-2" },
  { id: 7, title: "Ethnic Fusion", image: "/categories/indo-west.png", span: "row-span-1 col-span-1" },
];

export default function GalleryPage() {
  return (
    <HomeLayout>
      <section className="bg-brand-text text-brand-background pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-serif font-bold mb-4">Catalogue Shoots</h1>
          <p className="text-brand-background/60">A visual journey through our latest designs and manufacturing excellence.</p>
        </div>
      </section>

      <section className="py-20 bg-brand-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
            {galleryImages.map((img, index) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-3xl overflow-hidden group shadow-lg ${img.span}`}
              >
                <Image
                  src={img.image}
                  alt={img.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-text/0 group-hover:bg-brand-text/40 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all text-center p-4">
                    <h3 className="font-serif text-xl font-bold mb-1">{img.title}</h3>
                    <p className="text-xs uppercase tracking-widest text-brand-primary font-bold">Inquire Now</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Brand CTA */}
      <section className="py-20 bg-brand-secondary/30 text-center">
        <div className="max-w-2xl mx-auto px-6">
           <h2 className="text-3xl font-serif font-bold mb-6">Want a Custom Shoot for Your Range?</h2>
           <p className="text-brand-text/60 mb-8">We provide complete design-to-catalogue services for wholesale partners, including professional fashion photography services in-house.</p>
           <button className="bg-brand-primary text-brand-text px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-2xl transition-all">
             Partner With Us
           </button>
        </div>
      </section>
    </HomeLayout>
  );
}
