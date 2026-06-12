import Link from "next/link";

type StorefrontPageProps = {
  params: Promise<{ shopId: string }>;
};

const products = [
  { id: "p1", name: "Classic Wagyu Double Cheese", price: 449, mrp: 599, tag: "Bestseller", stock: "In Stock" },
  { id: "p2", name: "Crispy Veggie Stack", price: 279, mrp: 349, tag: "Veg", stock: "Limited" },
  { id: "p3", name: "Smoky Chicken Burger", price: 329, mrp: 399, tag: "Hot", stock: "In Stock" },
  { id: "p4", name: "Loaded Fries Bucket", price: 219, mrp: 269, tag: "Combo", stock: "Out of Stock" },
];

export default async function Page({ params }: StorefrontPageProps) {
  const { shopId } = await params;

  return (
    <main className="min-h-screen bg-[#F5F0E8] px-4 py-4 pb-24">
      <div className="max-w-4xl mx-auto">
        <header className="h-14 flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Link href={`/shop/${shopId}`} className="text-[#E85D04] font-bold">
              ←
            </Link>
            <h1 className="text-xl font-bold text-[#0D1B2A]">Big Bite Burger Co.</h1>
          </div>
          <button className="text-[#E85D04]">Search</button>
        </header>

        <div className="rounded-[10px] border border-[#E1BFB2] bg-white p-3 mb-3">
          <input
            className="w-full h-11 rounded-[10px] border border-[#E1BFB2] px-4"
            placeholder="Search in Big Bite Burger Co."
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4">
          {["All", "Burgers", "Sides", "Drinks", "Combos"].map((c, i) => (
            <button
              key={c}
              className={[
                "h-9 px-4 rounded-full text-xs font-semibold whitespace-nowrap",
                i === 0 ? "bg-[#E85D04] text-white" : "bg-white border border-[#D0CBB8] text-[#2D2D2D]",
              ].join(" ")}
            >
              {c}
            </button>
          ))}
        </div>

        <section className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {products.map((p) => (
            <article key={p.id} className="rounded-[16px] border border-[#E1BFB2] bg-white overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-[#F9A03F]/20 to-[#E85D04]/10" />
              <div className="p-3">
                <div className="text-[10px] uppercase tracking-[0.08em] text-[#E85D04] font-bold">{p.tag}</div>
                <h2 className="text-sm font-semibold leading-5 mt-1 min-h-[40px]">{p.name}</h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-[#E85D04] font-bold tabular-nums">₹{p.price}</span>
                  <span className="text-[11px] text-[#8D7165] line-through tabular-nums">₹{p.mrp}</span>
                </div>
                <div className="mt-1 text-[11px] text-[#594137]">{p.stock}</div>
                <Link
                  href={`/shop/${shopId}/products/${p.id}`}
                  className="mt-3 h-9 rounded-[10px] bg-[#E85D04] text-white text-xs font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center w-full"
                >
                  View
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
