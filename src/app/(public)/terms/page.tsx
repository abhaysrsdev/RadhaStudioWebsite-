import HomeLayout from "@/components/layout/HomeLayout";

export default function TermsPage() {
  return (
    <HomeLayout>
      <div className="pt-40 pb-20 bg-brand-background min-h-screen">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="text-brand-primary font-bold uppercase tracking-[0.5em] text-xs block mb-4">Legal Framework</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-brand-text">Terms of Service</h1>
          </div>

          <div className="bg-white p-12 rounded-[40px] shadow-luxury border border-brand-primary/10 prose prose-brand max-w-none">
            <p className="text-brand-text/60 italic mb-8">Last Updated: April 21, 2026</p>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-bold text-brand-text mb-4">1. Acceptance of Terms</h2>
              <p className="text-brand-text/70 leading-relaxed">
                By accessing and using the Shree Radha Studio platform, you agree to be bound by these Terms of Service. As a B2B manufacturing partner, our services are intended for professional boutiques, retailers, and wholesalers.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-bold text-brand-text mb-4">2. Wholesale & Manufacturing</h2>
              <p className="text-brand-text/70 leading-relaxed mb-4">
                Our operations involve custom manufacturing and wholesale distribution. Please note the following:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-brand-text/70">
                <li><strong>Minimum Order Quantity (MOQ):</strong> Every collection has a specified MCQ (Minimum Color Quantity) and MOQ. Orders below these limits will not be processed.</li>
                <li><strong>Production Lead Times:</strong> Standard production time for couture pieces is 15-25 business days from payment verification.</li>
                <li><strong>Customization:</strong> Minor design alterations are available for bulk orders exceeding 50 units per design.</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-bold text-brand-text mb-4">3. Payments & Taxes</h2>
              <p className="text-brand-text/70 leading-relaxed">
                All prices quoted are factory-direct. Applicable GST (in India) or Import Duties (International) are the responsibility of the client. A 50% advance is required to initiate production, with the balance due before dispatch.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-bold text-brand-text mb-4">4. Intellectual Property</h2>
              <p className="text-brand-text/70 leading-relaxed">
                The designs, patterns, and craftsmanship of Shree Radha Studio are our intellectual property. Unauthorized replication or white-labeling without a specific agreement is strictly prohibited.
              </p>
            </section>

            <div className="mt-12 p-8 bg-brand-secondary/30 rounded-3xl border border-brand-primary/10">
              <p className="text-sm text-brand-text/60 text-center italic">
                For detailed inquiries regarding our manufacturing agreement, please contact our legal team at legal@shreeradha.studio
              </p>
            </div>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}
