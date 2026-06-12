import Link from "next/link";

const products = [
  { id: "p1", name: "Classic Wagyu Double Cheese", price: 449, stock: "in_stock" as const },
  { id: "p2", name: "Crispy Veggie Stack", price: 279, stock: "limited" as const },
  { id: "p3", name: "Smoky Chicken Burger", price: 329, stock: "in_stock" as const },
  { id: "p4", name: "Loaded Fries Bucket", price: 219, stock: "out_of_stock" as const },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="font-black text-[#E85D04]">Dealzy Merchant</div>
          <Link
            href="/dashboard/shop/products/new"
            className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold inline-flex items-center"
          >
            Add Product
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-5">
          <h1 className="text-3xl font-black tracking-tight">Mini Storefront Builder</h1>
          <p className="text-[#594137]">Manage products, stock status, and visibility.</p>
        </div>

        <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-4 mb-5">
          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <input
              className="h-11 rounded-[10px] border border-[#E1BFB2] px-4 bg-white w-full md:max-w-md"
              placeholder="Search products…"
            />
            <div className="flex gap-2">
              {["All", "In Stock", "Limited", "Out"].map((x, i) => (
                <button
                  key={x}
                  className={[
                    "h-10 px-4 rounded-full text-xs font-semibold",
                    i === 0 ? "bg-[#E85D04] text-white" : "bg-white border border-[#D0CBB8] text-[#2D2D2D]",
                  ].join(" ")}
                >
                  {x}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {products.map((p) => (
            <article key={p.id} className="rounded-[16px] bg-white border border-[#E1BFB2] overflow-hidden">
              <div className="aspect-[16/9] bg-gradient-to-br from-[#F9A03F]/25 to-[#E85D04]/10" />
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-[13px] text-[#594137] mt-1 tabular-nums">₹{p.price}</div>
                  </div>
                  <span
                    className={[
                      "text-[12px] font-semibold rounded-full px-3 py-1",
                      p.stock === "in_stock"
                        ? "bg-[#E8F7F5] text-[#1B998B]"
                        : p.stock === "limited"
                          ? "bg-[#FFF1E8] text-[#E85D04]"
                          : "bg-[#FFEDEA] text-[#E63946]",
                    ].join(" ")}
                  >
                    {p.stock === "in_stock" ? "In Stock" : p.stock === "limited" ? "Limited" : "Out"}
                  </span>
                </div>

                <div className="mt-3 flex gap-2">
                  <Link
                    href={`/dashboard/shop/products/${p.id}/edit`}
                    className="h-10 flex-1 rounded-[10px] border border-[#E1BFB2] font-semibold inline-flex items-center justify-center"
                  >
                    Edit
                  </Link>
                  <button className="h-10 flex-1 rounded-[10px] bg-[#E85D04] text-white font-bold">Toggle</button>
                  <button className="h-10 rounded-[10px] bg-[#E63946] text-white font-bold px-4">Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
