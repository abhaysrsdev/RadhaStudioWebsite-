import HomeLayout from "@/components/layout/HomeLayout";

export default function PrivacyPage() {
  return (
    <HomeLayout>
      <div className="pt-40 pb-20 bg-brand-background min-h-screen">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="text-brand-primary font-bold uppercase tracking-[0.5em] text-xs block mb-4">Confidentiality</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-brand-text">Privacy Policy</h1>
          </div>

          <div className="bg-white p-12 rounded-[40px] shadow-luxury border border-brand-primary/10 prose prose-brand max-w-none">
            <p className="text-brand-text/60 italic mb-8">Last Updated: April 21, 2026</p>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-bold text-brand-text mb-4">1. Data Collection</h2>
              <p className="text-brand-text/70 leading-relaxed">
                As a B2B platform, we collect business-related data including shop names, business registrations, professional emails, and contact details. This data is exclusively used to verify your retail status and facilitate wholesale transactions.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-bold text-brand-text mb-4">2. Client Confidentiality</h2>
              <p className="text-brand-text/70 leading-relaxed mb-4">
                We understand the sensitivity of boutique procurement. Your order history, selected designs, and custom requirements are handled with the highest level of confidentiality.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-bold text-brand-text mb-4">3. Data Security</h2>
              <p className="text-brand-text/70 leading-relaxed">
                All communications and transaction data are encrypted. We utilize industry-standard security protocols to protect your business platform access.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-serif font-bold text-brand-text mb-4">4. Sharing of Information</h2>
              <p className="text-brand-text/70 leading-relaxed">
                Shree Radha Studio does NOT sell your data to third-party marketing firms. Business data is shared only with logistics partners strictly for the purpose of shipment delivery.
              </p>
            </section>

            <div className="mt-12 p-8 bg-brand-secondary/30 rounded-3xl border border-brand-primary/10">
              <p className="text-sm text-brand-text/60 text-center italic">
                For queries regarding your business data privacy, please contact privacy@shreeradha.studio
              </p>
            </div>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}
