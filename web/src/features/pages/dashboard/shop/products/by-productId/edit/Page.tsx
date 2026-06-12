import Link from "next/link";

type ProductEditPageProps = {
  params: Promise<{ productId: string }>;
};

const productById: Record<
  string,
  {
    name: string;
    category: "Food" | "Fashion" | "Electronics" | "Grocery" | "Pharmacy" | "Salon" | "Jewellery";
    price: number;
    dealPrice: number;
    stock: "in_stock" | "limited" | "out_of_stock";
    active: boolean;
    attributes: Record<string, unknown>;
  }
> = {
  p1: {
    name: "Classic Wagyu Double Cheese",
    category: "Food",
    price: 449,
    dealPrice: 399,
    stock: "in_stock",
    active: true,
    attributes: { veg: false, spiceLevel: 1 },
  },
  p2: {
    name: "Crispy Veggie Stack",
    category: "Food",
    price: 279,
    dealPrice: 239,
    stock: "limited",
    active: true,
    attributes: { veg: true, spiceLevel: 2 },
  },
  p3: {
    name: "Smoky Chicken Burger",
    category: "Food",
    price: 329,
    dealPrice: 289,
    stock: "in_stock",
    active: true,
    attributes: { veg: false, spiceLevel: 3 },
  },
  p4: {
    name: "Loaded Fries Bucket",
    category: "Grocery",
    price: 219,
    dealPrice: 199,
    stock: "out_of_stock",
    active: false,
    attributes: { organic: false, packType: "Bucket" },
  },
};

export default async function Page({ params }: ProductEditPageProps) {
  const { productId } = await params;

  const product = productById[productId] ?? productById.p1;

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/shop/products" className="text-[#E85D04] font-bold">
              ←
            </Link>
            <div>
              <div className="font-black text-[#E85D04]">Edit Product</div>
              <div className="text-[13px] text-[#594137]">Product ID: {productId}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="h-10 px-4 rounded-[10px] border border-[#E1BFB2] bg-white font-bold text-[#E63946]">Delete</button>
            <button className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold">Save changes</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-6">
          <section className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-5">
            <div>
              <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Product details</div>
              <h1 className="text-xl font-black tracking-tight mt-2">Update storefront listing</h1>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Category</label>
                  <select className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold" defaultValue={product.category} disabled>
                    {["Food", "Fashion", "Electronics", "Grocery", "Pharmacy", "Salon", "Jewellery"].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <div className="text-[12px] text-[#594137]/60 mt-2">Category selection is locked for production to keep JSONB stable.</div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Stock status</label>
                  <select className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold" defaultValue={product.stock}>
                    <option value="in_stock">In Stock</option>
                    <option value="limited">Limited</option>
                    <option value="out_of_stock">Out of Stock</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Product name</label>
                <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" defaultValue={product.name} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Regular price</label>
                  <input type="number" className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" defaultValue={product.price} />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Deal price</label>
                  <input type="number" className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" defaultValue={product.dealPrice} />
                </div>
              </div>

              <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Visibility</div>
                    <div className="text-[13px] text-[#594137] mt-1">If inactive, product will not appear in storefront.</div>
                  </div>
                  <input type="checkbox" defaultChecked={product.active} className="h-5 w-5 accent-[#E85D04]" />
                </div>
              </div>

              <div className="rounded-[16px] border border-[#E1BFB2] p-4">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Images</div>
                <div className="text-[13px] text-[#594137] mt-2">Upload up to 5 images. (Demo UI)</div>
                <div className="mt-4 grid grid-cols-5 gap-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="aspect-square rounded-[12px] border border-[#E1BFB2] bg-white flex items-center justify-center">
                      <span className="text-[12px] text-[#594137]/60">Image {i + 1}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3">
                  <input type="file" accept="image/*" />
                </div>
              </div>

              <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Category attributes (JSONB)</div>

                {product.category === "Food" ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <label className="block">
                        <div className="text-[12px] font-bold text-[#594137] mb-2">Veg</div>
                        <select
                          className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                          defaultValue={String(Boolean(product.attributes.veg))}
                        >
                          <option value="true">Veg</option>
                          <option value="false">Non-veg</option>
                        </select>
                      </label>
                      <label className="block">
                        <div className="text-[12px] font-bold text-[#594137] mb-2">Spice level</div>
                        <input
                          type="number"
                          className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                          defaultValue={Number(product.attributes.spiceLevel ?? 2)}
                          min={0}
                          max={5}
                        />
                      </label>
                    </div>
                  </div>
                ) : null}

                {product.category === "Grocery" ? (
                  <div className="grid grid-cols-2 gap-4">
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Organic</div>
                      <select
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                        defaultValue={String(Boolean(product.attributes.organic))}
                      >
                        <option value="false">No</option>
                        <option value="true">Yes</option>
                      </select>
                    </label>
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Pack type</div>
                      <input
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                        defaultValue={String(product.attributes.packType ?? "Regular")}
                      />
                    </label>
                  </div>
                ) : null}

                <div className="pt-3 text-[12px] text-[#594137]">
                  JSONB preview: <span className="font-bold">{JSON.stringify(product.attributes)}</span>
                </div>
              </div>
            </div>
          </section>

          <aside className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-4">
            <div>
              <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Storefront preview</div>
              <h2 className="text-xl font-black tracking-tight mt-2">Mobile card</h2>
            </div>

            <article className="rounded-[20px] border border-[#E1BFB2] overflow-hidden">
              <div className="h-[140px] bg-gradient-to-br from-[#F9A03F]/25 to-[#E85D04]/10 relative">
                <div className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-md border border-white/60 px-3 py-1 text-[11px] font-bold text-[#E85D04]">
                  {product.category}
                </div>
              </div>
              <div className="p-4">
                <div className="text-lg font-black">{product.name}</div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="text-[13px] text-[#594137] line-through">₹{product.price}</div>
                  <div className="text-[13px] font-black text-[#E85D04]">₹{product.dealPrice}</div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span
                    className={[
                      "text-[12px] font-semibold rounded-full px-3 py-1",
                      product.stock === "in_stock"
                        ? "bg-[#E8F7F5] text-[#1B998B]"
                        : product.stock === "limited"
                          ? "bg-[#FFF1E8] text-[#E85D04]"
                          : "bg-[#FFEDEA] text-[#E63946]",
                    ].join(" ")}
                  >
                    {product.stock === "in_stock" ? "In Stock" : product.stock === "limited" ? "Limited" : "Out"}
                  </span>
                  <span className="text-[12px] font-bold text-[#594137]">{product.active ? "Visible" : "Hidden"}</span>
                </div>
                <div className="mt-4 h-10 rounded-[10px] bg-[#E85D04] text-white font-bold flex items-center justify-center">
                  Update listing
                </div>
              </div>
            </article>
          </aside>
        </div>
      </main>
    </div>
  );
}
