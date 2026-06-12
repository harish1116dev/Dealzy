"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Category = "Food" | "Fashion" | "Electronics" | "Grocery" | "Pharmacy" | "Salon" | "Jewellery";

function categoryToAttributes(category: Category) {
  switch (category) {
    case "Food":
      return {
        veg: true,
        spiceLevel: 2,
      };
    case "Fashion":
      return {
        sizes: ["M", "L"],
        color: "Black",
      };
    case "Electronics":
      return {
        warrantyMonths: 12,
        brand: "Generic",
      };
    case "Grocery":
      return {
        organic: false,
        packType: "Regular",
      };
    case "Pharmacy":
      return {
        prescriptionRequired: true,
        containsAlcohol: false,
      };
    case "Salon":
      return {
        durationMins: 45,
        gender: "All",
      };
    case "Jewellery":
      return {
        karat: "22K",
        metal: "Gold",
      };
    default:
      return {};
  }
}

export default function Page() {
  const [category, setCategory] = useState<Category>("Food");
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<number>(299);
  const [dealPrice, setDealPrice] = useState<number>(249);
  const [active, setActive] = useState<boolean>(true);
  const [stockStatus, setStockStatus] = useState<"in_stock" | "limited" | "out_of_stock">("in_stock");

  const [attributes, setAttributes] = useState(() => categoryToAttributes("Food") as Record<string, unknown>);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const attrSchema = useMemo(() => {
    const base = categoryToAttributes(category);
    return base;
  }, [category]);

  const filledAttributes = useMemo(() => {
    return { ...attrSchema, ...attributes };
  }, [attrSchema, attributes]);

  function onCategoryChange(next: Category) {
    setCategory(next);
    setAttributes(categoryToAttributes(next) as Record<string, unknown>);
  }

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/shop/products" className="text-[#E85D04] font-bold">
              ←
            </Link>
            <div>
              <div className="font-black text-[#E85D04]">Add Product</div>
              <div className="text-[13px] text-[#594137]">Images, stock, and category attributes</div>
            </div>
          </div>
          <button className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold">Create product</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-6">
          <section className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-5">
            <div>
              <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Product form</div>
              <h1 className="text-xl font-black tracking-tight mt-2">Add items to your mini storefront</h1>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Category</div>
                <select
                  className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                  value={category}
                  onChange={(e) => onCategoryChange(e.target.value as Category)}
                >
                  {(["Food", "Fashion", "Electronics", "Grocery", "Pharmacy", "Salon", "Jewellery"] as Category[]).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Product name</label>
                  <input
                    className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Smoky Chicken Burger"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Stock status</label>
                  <select
                    className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                    value={stockStatus}
                    onChange={(e) => setStockStatus(e.target.value as typeof stockStatus)}
                  >
                    <option value="in_stock">In Stock</option>
                    <option value="limited">Limited</option>
                    <option value="out_of_stock">Out of Stock</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Regular price</label>
                  <input
                    type="number"
                    className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Deal price</label>
                  <input
                    type="number"
                    className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                    value={dealPrice}
                    onChange={(e) => setDealPrice(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Visibility</div>
                    <div className="text-[13px] text-[#594137] mt-1">Toggle active/inactive for storefront listings</div>
                  </div>
                  <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} className="h-5 w-5 accent-[#E85D04]" />
                </div>
              </div>

              <div className="rounded-[16px] border border-[#E1BFB2] p-4">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Product images</div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="text-[13px] text-[#594137]">Upload up to 5 images. (Demo preview)</div>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => {
                      const files = Array.from(e.target.files ?? []).slice(0, 5);
                      const previews = files.map((f) => URL.createObjectURL(f));
                      setImagePreviews(previews);
                    }}
                  />
                </div>

                <div className="mt-4 grid grid-cols-5 gap-2">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const src = imagePreviews[i];
                    return (
                      <div
                        key={i}
                        className="aspect-square rounded-[12px] border border-[#E1BFB2] bg-white overflow-hidden flex items-center justify-center"
                      >
                        {src ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={src} alt={`Product image ${i + 1}`} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[12px] text-[#594137]/60">+</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Category attributes (JSONB)</div>

                {category === "Food" ? (
                  <div className="space-y-4">
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Veg / Non-veg</div>
                      <select
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                        value={String(filledAttributes.veg ?? true)}
                        onChange={(e) => setAttributes((a) => ({ ...a, veg: e.target.value === "true" }))}
                      >
                        <option value="true">Veg</option>
                        <option value="false">Non-veg</option>
                      </select>
                    </label>
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Spice level</div>
                      <input
                        type="range"
                        min={0}
                        max={5}
                        value={Number(filledAttributes.spiceLevel ?? 2)}
                        onChange={(e) => setAttributes((a) => ({ ...a, spiceLevel: Number(e.target.value) }))}
                        className="w-full accent-[#E85D04]"
                      />
                      <div className="text-[13px] text-[#594137]/70 mt-1">Level {Number(filledAttributes.spiceLevel ?? 2)}</div>
                    </label>
                  </div>
                ) : null}

                {category === "Fashion" ? (
                  <div className="space-y-4">
                    <div className="text-[13px] font-semibold text-[#594137]">Sizes</div>
                    <div className="flex flex-wrap gap-2">
                      {["S", "M", "L", "XL"].map((s) => {
                        const selected = Array.isArray(filledAttributes.sizes) ? filledAttributes.sizes.includes(s) : false;
                        return (
                          <button
                            key={s}
                            type="button"
                            className={[
                              "h-10 px-4 rounded-full text-xs font-semibold border",
                              selected ? "bg-[#E85D04] text-white border-[#E85D04]" : "bg-white text-[#2D2D2D] border-[#D0CBB8]",
                            ].join(" ")}
                            onClick={() => {
                              setAttributes((a) => {
                                const current = Array.isArray(a.sizes) ? a.sizes : [];
                                const next = current.includes(s) ? current.filter((x) => x !== s) : [...current, s];
                                return { ...a, sizes: next };
                              });
                            }}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Color</div>
                      <input
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                        value={String(filledAttributes.color ?? "Black")}
                        onChange={(e) => setAttributes((a) => ({ ...a, color: e.target.value }))}
                      />
                    </label>
                  </div>
                ) : null}

                {category === "Electronics" ? (
                  <div className="space-y-4">
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Brand</div>
                      <input
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                        value={String(filledAttributes.brand ?? "Generic")}
                        onChange={(e) => setAttributes((a) => ({ ...a, brand: e.target.value }))}
                      />
                    </label>
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Warranty (months)</div>
                      <input
                        type="number"
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                        value={Number(filledAttributes.warrantyMonths ?? 12)}
                        onChange={(e) => setAttributes((a) => ({ ...a, warrantyMonths: Number(e.target.value) }))}
                      />
                    </label>
                  </div>
                ) : null}

                {category === "Pharmacy" ? (
                  <div className="space-y-4">
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Prescription required</div>
                      <select
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                        value={String(filledAttributes.prescriptionRequired ?? true)}
                        onChange={(e) => setAttributes((a) => ({ ...a, prescriptionRequired: e.target.value === "true" }))}
                      >
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                      </select>
                    </label>
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Contains alcohol</div>
                      <select
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                        value={String(filledAttributes.containsAlcohol ?? false)}
                        onChange={(e) => setAttributes((a) => ({ ...a, containsAlcohol: e.target.value === "true" }))}
                      >
                        <option value="false">No</option>
                        <option value="true">Yes</option>
                      </select>
                    </label>
                  </div>
                ) : null}

                {category === "Grocery" ? (
                  <div className="space-y-4">
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Organic</div>
                      <select
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                        value={String(filledAttributes.organic ?? false)}
                        onChange={(e) => setAttributes((a) => ({ ...a, organic: e.target.value === "true" }))}
                      >
                        <option value="false">No</option>
                        <option value="true">Yes</option>
                      </select>
                    </label>
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Pack type</div>
                      <input
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                        value={String(filledAttributes.packType ?? "Regular")}
                        onChange={(e) => setAttributes((a) => ({ ...a, packType: e.target.value }))}
                      />
                    </label>
                  </div>
                ) : null}

                {category === "Salon" ? (
                  <div className="space-y-4">
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Duration (mins)</div>
                      <input
                        type="number"
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                        value={Number(filledAttributes.durationMins ?? 45)}
                        onChange={(e) => setAttributes((a) => ({ ...a, durationMins: Number(e.target.value) }))}
                      />
                    </label>
                    <label className="block">
                      <div className="text-[12px] font-bold text-[#594137] mb-2">Gender</div>
                      <select
                        className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                        value={String(filledAttributes.gender ?? "All")}
                        onChange={(e) => setAttributes((a) => ({ ...a, gender: e.target.value }))}
                      >
                        {["All", "Male", "Female"].map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                ) : null}

                {category === "Jewellery" ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <label className="block">
                        <div className="text-[12px] font-bold text-[#594137] mb-2">Karat</div>
                        <select
                          className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold"
                          value={String(filledAttributes.karat ?? "22K")}
                          onChange={(e) => setAttributes((a) => ({ ...a, karat: e.target.value }))}
                        >
                          {["18K", "20K", "22K", "24K"].map((k) => (
                            <option key={k} value={k}>
                              {k}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block">
                        <div className="text-[12px] font-bold text-[#594137] mb-2">Metal</div>
                        <input
                          className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                          value={String(filledAttributes.metal ?? "Gold")}
                          onChange={(e) => setAttributes((a) => ({ ...a, metal: e.target.value }))}
                        />
                      </label>
                    </div>
                  </div>
                ) : null}

                <div className="pt-3 text-[12px] text-[#594137]">
                  JSONB preview: <span className="font-bold">{JSON.stringify(filledAttributes)}</span>
                </div>
              </div>
            </div>
          </section>

          <aside className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-4">
            <div>
              <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Mini storefront preview</div>
              <h2 className="text-xl font-black tracking-tight mt-2">How this product will appear</h2>
            </div>

            <article className="rounded-[20px] border border-[#E1BFB2] overflow-hidden">
              <div className="h-[140px] bg-gradient-to-br from-[#F9A03F]/25 to-[#E85D04]/10 relative">
                <div className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-md border border-white/60 px-3 py-1 text-[11px] font-bold text-[#E85D04]">
                  {category}
                </div>
              </div>
              <div className="p-4">
                <div className="text-lg font-black">{name || "New product"}</div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="text-[13px] text-[#594137] line-through">₹{price}</div>
                  <div className="text-[13px] font-black text-[#E85D04]">₹{dealPrice}</div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span
                    className={[
                      "text-[12px] font-semibold rounded-full px-3 py-1",
                      stockStatus === "in_stock"
                        ? "bg-[#E8F7F5] text-[#1B998B]"
                        : stockStatus === "limited"
                          ? "bg-[#FFF1E8] text-[#E85D04]"
                          : "bg-[#FFEDEA] text-[#E63946]",
                    ].join(" ")}
                  >
                    {stockStatus === "in_stock" ? "In Stock" : stockStatus === "limited" ? "Limited" : "Out"}
                  </span>
                  <span className="text-[12px] font-bold text-[#594137]">{active ? "Visible" : "Hidden"}</span>
                </div>

                <div className="mt-4 h-10 rounded-[10px] bg-[#E85D04] text-white font-bold flex items-center justify-center">
                  Add to order
                </div>
              </div>
            </article>
          </aside>
        </div>
      </main>
    </div>
  );
}
