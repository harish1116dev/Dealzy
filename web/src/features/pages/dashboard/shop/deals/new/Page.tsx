import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/shop/deals" className="text-[#E85D04] font-bold">
              ←
            </Link>
            <div>
              <div className="font-black text-[#E85D04]">Dealzy Merchant</div>
              <div className="text-[13px] text-[#594137]">Create a new deal</div>
            </div>
          </div>
          <button className="h-10 px-4 rounded-[10px] border border-[#E1BFB2] font-bold bg-white">Save draft</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6">
          <section className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6">
            <h1 className="text-2xl font-black tracking-tight">Deal details</h1>
            <p className="text-[#594137] mt-2">One deal card preview on the right updates as you fill fields.</p>

            <div className="mt-5 space-y-4">
              <div>
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Deal type</div>
                <select className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold">
                  {["Discount", "Flash Sale", "Loyalty", "Gift Card"].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Deal title</label>
                <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="e.g. Flat 20% off on combos" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Discount value</label>
                  <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="20" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Unit</label>
                  <select className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white">
                    <option>%</option>
                    <option>₹</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Description</label>
                <textarea className="w-full rounded-[10px] border border-[#E1BFB2] px-4 bg-white py-3" rows={4} placeholder="What makes this deal special? (1-2 lines)" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Start date</label>
                  <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" type="date" defaultValue="2026-04-06" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">End date</label>
                  <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" type="date" defaultValue="2026-04-12" />
                </div>
              </div>

              <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Delivery toggle</div>
                    <div className="text-[13px] text-[#594137] mt-1">Valid for delivery orders</div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-5 w-5 accent-[#E85D04]" />
                </div>
              </div>

              <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-4">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Applicable to</div>
                <div className="mt-3 flex flex-col gap-2">
                  {["Store-wide (all products)", "Selected products only"].map((x, i) => (
                    <label key={x} className="flex items-center justify-between gap-3">
                      <span className="text-[14px] font-semibold text-[#2D2D2D]">{x}</span>
                      <input type="radio" name="scope" defaultChecked={i === 0} className="accent-[#E85D04]" />
                    </label>
                  ))}
                </div>
              </div>

              <button className="h-12 w-full rounded-[10px] bg-[#E85D04] text-white font-bold">
                Publish deal
              </button>
            </div>
          </section>

          <aside className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6">
            <h2 className="text-xl font-black tracking-tight">Live preview</h2>
            <p className="text-[#594137] mt-2">How your deal will look to users on the map.</p>

            <div className="mt-5 rounded-[16px] border border-[#E0DBD0] overflow-hidden">
              <div className="h-[3px] bg-[#E85D04]" />
              <div className="p-5">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Discount</div>
                <div className="mt-2 text-[28px] font-black text-[#E85D04] tabular-nums">20%</div>
                <div className="text-lg font-bold mt-1">Flat 20% off on combos</div>
                <div className="text-[12px] text-[#594137] mt-2">Ends in 6 days</div>
                <div className="mt-4">
                  <button className="w-full h-12 rounded-[10px] bg-[#E85D04] text-white font-bold">
                    Redeem deal
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 text-[12px] text-[#594137]">
              Flash sale cards will appear in dark mode style (#0D1B2A) with an amber timer.
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
