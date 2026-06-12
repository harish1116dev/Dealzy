import Link from "next/link";
import { UserBottomNav } from "@/components/UserBottomNav";

type ShopProfilePageProps = {
  params: Promise<{ shopId: string }>;
};

export default async function Page({ params }: ShopProfilePageProps) {
  const { shopId } = await params;

  return (
    <div className="min-h-screen bg-[#F5F0E8] pb-28">
      <header className="sticky top-0 z-40 bg-[#F5F0E8] border-b border-[#E1BFB2]">
        <div className="h-16 px-4 max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/map" className="text-[#E85D04] font-bold">
              ←
            </Link>
            <h1 className="text-lg font-bold text-[#0D1B2A]">Shop Details</h1>
          </div>
          <button className="text-[#E85D04]">Share</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        <section className="relative w-full aspect-[16/7] bg-gradient-to-r from-[#0D1B2A]/25 to-[#E85D04]/20" />

        <section className="px-4 -mt-8 relative z-10">
          <div className="bg-white rounded-[16px] border border-[#E1BFB2] p-5">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] px-2 py-1 rounded bg-[#FFF1E8] text-[#E85D04] uppercase tracking-[0.08em] font-bold">Food</span>
              <span className="text-[12px] text-[#594137]">0.4 km away</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight">Big Bite Burger Co. #{shopId}</h2>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#E8F7F5] text-[#1B998B]">Open now · Closes 11:00 PM</div>
              <div className="text-[12px] text-[#594137]">Anna Nagar, Chennai</div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button className="h-12 rounded-[10px] bg-[#E85D04] text-white font-bold">Get Directions</button>
              <button className="h-12 rounded-[10px] border border-[#E1BFB2] font-semibold">Ride to Shop</button>
              <button className="h-12 rounded-[10px] border border-[#E1BFB2] font-semibold">Save Shop</button>
            </div>
          </div>
        </section>

        <section className="px-4 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-bold">Exclusive Deals</h3>
            <span className="text-[11px] uppercase tracking-[0.08em] text-[#E85D04] font-semibold">2 Active</span>
          </div>
          <div className="space-y-3">
            <article className="rounded-[16px] border border-[#0D1B2A]/15 bg-[#0D1B2A] p-4">
              <div className="h-[3px] w-24 rounded bg-gradient-to-r from-[#E85D04] to-[#F9A03F] mb-3" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[#F9A03F] text-[11px] uppercase tracking-[0.08em] font-bold">Flash Sale</div>
                  <h4 className="text-white text-2xl font-black leading-tight mt-1">BOGO ON ALL MCSPICY</h4>
                  <p className="text-white/70 text-[12px] mt-1">Ends in 02:45:12</p>
                </div>
                <Link href="/deal/demo" className="h-10 px-4 rounded-[10px] bg-[#F9A03F] text-[#0D1B2A] font-black inline-flex items-center">
                  Claim
                </Link>
              </div>
            </article>

            <article className="rounded-[16px] border border-[#E0DBD0] bg-white p-4">
              <div className="text-[11px] uppercase tracking-[0.08em] text-[#E85D04] font-semibold">Combo special</div>
              <h4 className="text-lg font-bold mt-1">Flat 20% off on combos</h4>
              <p className="text-[13px] text-[#594137]">Minimum order value ₹499</p>
            </article>
          </div>
        </section>

        <section className="px-4 mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-4">
            <h3 className="text-lg font-bold mb-2">Mini Storefront</h3>
            <p className="text-[13px] text-[#594137] mb-3">Browse burgers, sides, and drinks before ordering.</p>
            <Link href={`/shop/${shopId}/products`} className="text-[#E85D04] font-bold text-sm">
              View all products →
            </Link>
          </div>
          <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-4">
            <h3 className="text-lg font-bold mb-2">Delivery Options</h3>
            <ul className="text-[13px] text-[#594137] space-y-1">
              <li>- Swiggy (30-40 mins)</li>
              <li>- Zomato (28-38 mins)</li>
              <li>- Rapido Parcel (35-50 mins)</li>
            </ul>
          </div>
        </section>
      </main>
      <UserBottomNav />
    </div>
  );
}
