import Link from "next/link";

type ProductDetailPageProps = {
  params: Promise<{ shopId: string; productId: string }>;
};

export default async function Page({ params }: ProductDetailPageProps) {
  const { shopId, productId } = await params;

  return (
    <main className="min-h-screen bg-[#F5F0E8] pb-28">
      <header className="fixed top-0 inset-x-0 z-50 h-16 border-b border-[#E1BFB2] bg-[#F5F0E8]">
        <div className="max-w-3xl mx-auto h-full px-4 flex items-center justify-between">
          <Link href={`/shop/${shopId}/products`} className="text-[#E85D04] font-bold">
            ←
          </Link>
          <h1 className="font-bold text-[#0D1B2A]">Product Details</h1>
          <button className="text-[#E85D04]">Share</button>
        </div>
      </header>

      <div className="pt-16 max-w-3xl mx-auto">
        <div className="aspect-[16/9] bg-gradient-to-br from-[#F9A03F]/25 to-[#E85D04]/15" />
        <section className="px-4 pt-6">
          <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[10px] uppercase tracking-[0.08em] text-[#E85D04] font-bold mb-1">Food</div>
            <h2 className="text-3xl font-black leading-tight">Classic Wagyu Double Cheese #{productId}</h2>
            <p className="text-[#594137] mt-2">Big Bite Burger Co.</p>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-4xl font-black text-[#E85D04] tabular-nums">₹449</span>
              <span className="text-xl line-through text-[#8D7165] tabular-nums">₹599</span>
              <span className="text-[11px] px-2 py-1 rounded bg-[#FFF1E8] text-[#E85D04] font-bold">25% OFF</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="rounded-[10px] bg-[#F8F3EB] border border-[#E1BFB2] p-3">
                <div className="text-[10px] uppercase tracking-[0.08em] text-[#594137]">Spice</div>
                <div className="font-semibold mt-1">Medium</div>
              </div>
              <div className="rounded-[10px] bg-[#F8F3EB] border border-[#E1BFB2] p-3">
                <div className="text-[10px] uppercase tracking-[0.08em] text-[#594137]">Type</div>
                <div className="font-semibold mt-1">Veg</div>
              </div>
              <div className="col-span-2 rounded-[10px] bg-[#F8F3EB] border border-[#E1BFB2] p-3">
                <div className="text-[10px] uppercase tracking-[0.08em] text-[#594137]">Customization</div>
                <div className="font-semibold mt-1">Extra Cheese +₹40</div>
              </div>
            </div>

            <p className="mt-5 text-[14px] leading-6 text-[#2D2D2D]">
              Experience premium patties layered with artisanal cheddar and house emulsion in a toasted brioche bun.
              Crafted for high flavor and high value.
            </p>
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 inset-x-0 p-4 bg-[#F5F0E8]/90 backdrop-blur-md border-t border-[#E1BFB2]">
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button className="h-12 rounded-[10px] border border-[#E1BFB2] font-semibold bg-white">Visit Shop</button>
          <button className="h-12 rounded-[10px] border border-[#E1BFB2] font-semibold bg-white">Order Delivery</button>
          <button className="h-12 rounded-[10px] bg-[#E85D04] text-white font-bold">Add to Order</button>
        </div>
      </div>
    </main>
  );
}
