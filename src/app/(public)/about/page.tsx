import Image from "next/image";
import HomeLayout from "@/components/layout/HomeLayout";

export default function AboutPage() {
  return (
    <HomeLayout>
      {/* Hero Header */}
      <section className="bg-brand-text text-brand-background pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Legacy & Craft</h1>
          <p className="text-brand-background/60 max-w-2xl mx-auto text-lg">
            A journey of 25+ years, from a single sewing machine to a global manufacturing hub in the heart of Delhi.
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-brand-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-brand-secondary">
              <Image
                src="/about-workshop.png"
                alt="Our Workshop"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-serif font-bold text-brand-text">Since 1998</h2>
              <p className="text-brand-text/70 text-lg leading-relaxed">
                Shree Radha Studio was founded with a simple vision: to bring high-quality, boutique-style ethnic wear to the wholesale market at scales previously unseen. Starting in a small unit in Gandhi Nagar, Delhi, our founders combined traditional hand-embroidery techniques with modern manufacturing processes.
              </p>
              <p className="text-brand-text/70 leading-relaxed">
                Today, we operate a state-of-the-art manufacturing facility that houses hundreds of artisans, designers, and production specialists. We are not just suppliers; we are creators who understand the pulse of the Indian fashion market.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <div className="text-4xl font-serif font-bold text-brand-primary mb-1">2M+</div>
                  <div className="text-sm font-medium text-brand-text/50 uppercase tracking-widest">Garments Produced</div>
                </div>
                <div>
                  <div className="text-4xl font-serif font-bold text-brand-primary mb-1">5000+</div>
                  <div className="text-sm font-medium text-brand-text/50 uppercase tracking-widest">Global Retailers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-brand-secondary/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="bg-white p-12 rounded-3xl shadow-sm border border-brand-primary/5">
            <h3 className="text-3xl font-serif font-bold mb-6 text-brand-primary">Our Mission</h3>
            <p className="text-brand-text/70 leading-relaxed">
              To empower retailers and exporters across the globe by providing them with high-quality, trend-setting ethnic wear at competitive direct-manufacturing prices, ensuring their business success through our reliability.
            </p>
          </div>
          <div className="bg-white p-12 rounded-3xl shadow-sm border border-brand-primary/5">
            <h3 className="text-3xl font-serif font-bold mb-6 text-brand-primary">Our Vision</h3>
            <p className="text-brand-text/70 leading-relaxed">
              To be the global benchmark for ethically produced, innovative, and high-quality Indian ethnic wear, while fostering a production environment where traditional craftsmanship thrives alongside technology.
            </p>
          </div>
        </div>
      </section>

      {/* Team/Facility Preview */}
      <section className="py-24 bg-brand-background text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold mb-8">World-Class Facility</h2>
          <p className="text-brand-text/70 mb-12">
            Located in Gandhi Nagar, Delhi, our unit is equipped with advanced machinery for stitching, finishing, and quality control, alongside dedicated spaces for our manual artisans.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[1,2,3,4].map((i) => (
                <div key={i} className="aspect-square bg-brand-secondary/50 rounded-2xl overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
                  <Image 
                    src={i === 1 ? "/categories/lehenga.png" : i === 2 ? "/categories/saree.png" : i === 3 ? "/categories/gown.png" : "/categories/indo-west.png"} 
                    alt="Facility" 
                    fill 
                    className="object-cover" 
                  />
                </div>
             ))}
          </div>
        </div>
      </section>
    </HomeLayout>
  );
}
