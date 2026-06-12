import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#1D1C17]">
      <SiteHeader />

      <main className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-4">Pricing</h1>
            <p className="text-xl text-[#594137] max-w-2xl">
              Built for single shops and multi-branch brands. Start small, scale to nationwide campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Individual",
                price: "₹499–₹999",
                sub: "per month",
                bullets: ["1 location", "Mini storefront", "Deal management", "Basic analytics"],
                accent: "#E85D04",
              },
              {
                name: "Brand Starter",
                price: "₹4,999",
                sub: "per month",
                bullets: ["Up to 10 branches", "HQ dashboard", "Bulk branch upload", "Branch manager logins"],
                accent: "#0D1B2A",
                featured: true,
              },
              {
                name: "Brand Pro",
                price: "₹12,999",
                sub: "per month",
                bullets: ["Up to 50 branches", "Scope control", "HQ override", "Analytics per branch"],
                accent: "#1B998B",
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={[
                  "rounded-[24px] p-10 border",
                  plan.featured ? "bg-[#0D1B2A] text-white border-white/10" : "bg-white border-[#E1BFB2]",
                ].join(" ")}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div
                      className={[
                        "inline-flex px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4",
                        plan.featured ? "bg-white/15 text-white" : "bg-[#ffdbcd] text-[#7c2e00]",
                      ].join(" ")}
                    >
                      {plan.name}
                    </div>
                    <div className="text-4xl font-black leading-none">
                      {plan.price} <span className={plan.featured ? "text-white/70" : "text-[#594137]"}>{plan.sub}</span>
                    </div>
                  </div>
                </div>

                <ul className={["space-y-3 mb-8", plan.featured ? "text-white/85" : "text-[#1D1C17]"].join(" ")}>
                  {plan.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 font-medium">
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: plan.featured ? "#F9A03F" : plan.accent }}
                        aria-hidden
                      />
                      {b}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/signup"
                  className={[
                    "inline-flex w-full justify-center px-8 py-4 rounded-[12px] font-black active:scale-95 transition-transform",
                    plan.featured
                      ? "bg-[#F9A03F] text-[#0D1B2A] hover:bg-white"
                      : "bg-[#E85D04] text-white hover:brightness-110",
                  ].join(" ")}
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white border border-[#E1BFB2] rounded-[24px] p-10">
            <h2 className="text-3xl font-black mb-3">Brand Enterprise</h2>
            <p className="text-[#594137] mb-8">Custom pricing for unlimited branches (McDonald’s / Domino’s scale).</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                className="bg-[#0D1B2A] text-white px-8 py-4 rounded-[12px] font-black text-center"
                href="/contact"
              >
                Contact sales
              </Link>
              <Link
                className="border border-[#E1BFB2] px-8 py-4 rounded-[12px] font-black text-center hover:bg-[#F8F3EB]"
                href="/"
              >
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

