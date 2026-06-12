import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <SiteHeader />
      <main>
        <section className="px-6 pt-16 pb-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#E85D04] mb-3">India-first vision</div>
              <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6">
                The <span className="text-[#E85D04]">Dealzy</span> Story
              </h1>
              <p className="text-lg md:text-xl text-[#594137] max-w-2xl">
                Built for Indian streets and Indian shoppers. We help users discover nearby savings instantly while
                helping local shops and national brands drive real footfall.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="bg-white rounded-[16px] border border-[#E1BFB2] px-6 py-5 min-w-[160px]">
                  <div className="text-3xl font-black text-[#E85D04]">10+</div>
                  <div className="text-[12px] uppercase tracking-[0.08em] text-[#594137]">Cities targeted</div>
                </div>
                <div className="bg-white rounded-[16px] border border-[#E1BFB2] px-6 py-5 min-w-[160px]">
                  <div className="text-3xl font-black text-[#E85D04]">500k+</div>
                  <div className="text-[12px] uppercase tracking-[0.08em] text-[#594137]">Users planned</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="h-[380px] rounded-[24px] border border-[#E1BFB2] bg-gradient-to-br from-[#F9A03F]/25 to-[#E85D04]/10" />
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              ["Warm and Trustworthy", "Clear offers, transparent terms, and no hidden catches."],
              ["Fast and Decisive", "Deal found to redeemed in three simple steps."],
              ["Smart, Not Corporate", "Built for real shoppers, not boardroom dashboards."],
            ].map(([title, desc]) => (
              <article key={title} className="bg-white rounded-[16px] border border-[#E1BFB2] p-6">
                <h2 className="text-xl font-bold mb-2">{title}</h2>
                <p className="text-[#594137] text-[14px] leading-6">{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="max-w-5xl mx-auto rounded-[24px] bg-[#0D1B2A] p-10 md:p-14 text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Ready to find better deals nearby?</h2>
            <p className="text-white/75 mb-8">Start exploring live discounts, flash sales, loyalty rewards, and gift cards.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link className="h-12 px-6 rounded-[10px] bg-[#F9A03F] text-[#0D1B2A] font-bold inline-flex items-center justify-center" href="/map">
                Explore Deals
              </Link>
              <Link className="h-12 px-6 rounded-[10px] border border-white/25 text-white font-bold inline-flex items-center justify-center" href="/signup/shop">
                Register Your Shop
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
