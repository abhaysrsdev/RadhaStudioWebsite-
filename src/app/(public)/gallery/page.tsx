import fs from "fs";
import path from "path";
import HomeLayout from "@/components/layout/HomeLayout";
import GalleryGrid from "@/components/sections/GalleryGrid";
import { Sparkles } from "lucide-react";

export default function GalleryPage() {
  const imagesDirectory = path.join(process.cwd(), "public/images");
  let images: any[] = [];

  try {
    const filenames = fs.readdirSync(imagesDirectory);
    const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".svg"];
    
    const validImages = filenames.filter((file) => 
      imageExtensions.includes(path.extname(file).toLowerCase())
    );

    // Predefined spans for a luxury masonry effect
    const spans = [
      "md:col-span-2 md:row-span-2",
      "md:col-span-1 md:row-span-1",
      "md:col-span-1 md:row-span-2",
      "md:col-span-1 md:row-span-1",
      "md:col-span-2 md:row-span-1",
      "md:col-span-1 md:row-span-1",
      "md:col-span-1 md:row-span-1",
    ];

    // Categories to assign randomly or by filename for demo
    const galleryCategories = ["Lehenga", "Saree", "Gown", "Bridal"];

    images = validImages.map((file, index) => {
      const fileNameLower = file.toLowerCase();
      let category = galleryCategories[index % galleryCategories.length];
      
      // Simple filename based categorization
      if (fileNameLower.includes("lehenga")) category = "Lehenga";
      else if (fileNameLower.includes("saree")) category = "Saree";
      else if (fileNameLower.includes("gown")) category = "Gown";
      else if (fileNameLower.includes("bridal")) category = "Bridal";

      const title = file
        .replace(/\.[^/.]+$/, "")
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());

      return {
        id: file,
        title,
        url: `/images/${file}`,
        span: spans[index % spans.length],
        category,
      };
    });
  } catch (error) {
    console.error("Error reading gallery images:", error);
  }

  return (
    <HomeLayout>
      {/* Luxury Header */}
      <section className="bg-brand-text text-white pt-48 pb-32 relative overflow-hidden">
        {/* Background Decorative Text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
          <span className="text-[25rem] font-serif font-bold whitespace-nowrap">COUTURE GALLERY</span>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 text-brand-primary mb-6">
            <Sparkles size={16} />
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold">The Visual Legacy</span>
            <Sparkles size={16} />
          </div>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-8">
            Catalogue <span className="text-gold-gradient italic">Shoots</span>
          </h1>
          <p className="text-white/40 text-lg md:text-xl font-light max-w-2xl mx-auto tracking-wide">
            Explore our curated masterpieces, where tradition meets modern fashion across every thread and sequin.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 bg-brand-background">
        <div className="max-w-7xl mx-auto px-6">
          {images.length > 0 ? (
            <GalleryGrid images={images} />
          ) : (
            <div className="text-center py-32 rounded-[3rem] border border-dashed border-brand-primary/20 bg-brand-secondary/5">
              <p className="text-brand-text/40 font-serif italic text-xl">The gallery is currently private. New collections arriving soon.</p>
            </div>
          )}
        </div>
      </section>
      
      {/* B2B Services Section */}
      <section className="py-32 bg-brand-text relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-primary/5 -skew-y-3 origin-center scale-110" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
            Elevate Your <span className="text-gold-gradient italic">Brand</span> with Our <br /> Design-to-Visual Services.
          </h2>
          <p className="text-white/40 text-lg mb-12 font-light max-w-2xl mx-auto">
            We provide full-service manufacturing, including professional fashion photography and digital cataloging exclusively for our wholesale partners.
          </p>
          <button className="bg-brand-primary text-brand-text px-12 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white transition-all duration-500 glow-gold">
            Partner With Us
          </button>
        </div>
      </section>
    </HomeLayout>
  );
}
