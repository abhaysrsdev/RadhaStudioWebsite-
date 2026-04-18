"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import HomeLayout from "@/components/layout/HomeLayout";
import { ChevronRight, Ruler, Truck, MessageCircle } from "lucide-react";

const products = [
  { id: 1, title: "Royal Zardozi Lehenga", category: "lehenga", fabric: "Silk Velvet", work: "Handmade Zardozi", image: "/lehenga.png" },
  { id: 2, title: "Pure Banarasi Silk Saree", category: "saree", fabric: "Banarasi Silk", work: "Woven Gold Zari", image: "/saree.png" },
  { id: 3, title: "Evening Fusion Gown", category: "gown", fabric: "Stiff Net & Satin", work: "Bead & Crystal", image: "/gown.png" },
  { id: 4, title: "Pastel Embroidery Suit", category: "coord", fabric: "Soft Georgette", work: "Thread Embroidery", image: "/hero.png" },
];

export default function ProductDetailPage() {
  const params = useParams();
  const id = Number(params.slug);
  const product = products.find(p => p.id === id) || products[0];

  return (
    <HomeLayout>
      <section className="pt-32 pb-20 bg-brand-background">
        <div className="max-w-7xl mx-auto px-6">
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-brand-text/40 mb-12">
            <Link href="/" className="hover:text-brand-primary">Home</Link>
            <ChevronRight size={12} />
            <Link href="/products" className="hover:text-brand-primary">Collection</Link>
            <ChevronRight size={12} />
            <span className="text-brand-primary font-bold">{product.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Image Gallery Mockup */}
            <div className="space-y-4">
              <div className="aspect-[3/4] relative rounded-3xl overflow-hidden bg-brand-secondary/20 shadow-2xl">
                <Image src={product.image} alt={product.title} fill className="object-cover" />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="aspect-square relative rounded-xl overflow-hidden bg-brand-secondary/30 border border-brand-primary/10 cursor-pointer hover:border-brand-primary transition-all">
                    <Image src={product.image} alt="Thumbnail" fill className="object-cover opacity-60 hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details & Bulk Desk */}
            <div className="lg:col-span-1 space-y-10">
              <BulkOrderForm product={product} />
            </div>
          </div>
        </div>
      </section>
    </HomeLayout>
  );
}

import BulkOrderForm from "@/components/products/BulkOrderForm";
