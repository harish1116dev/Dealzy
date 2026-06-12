import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/brand/deals" className="text-[#E85D04] font-bold">←</Link>
            <div>
              <div className="font-black text-[#E85D04]">Deal Publisher</div>
              <div className="text-[13px] text-[#594137]">Scope: all / city / selected / single branch</div>
            </div>
          </div>
          <button className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold">Publish Deal</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-6">
        <section className="rounded-[20px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-4">
          <h1 className="text-2xl font-black tracking-tight">Deal details</h1>
          <select className="h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white w-full font-semibold">
            {["Discount", "Flash Sale", "Loyalty", "Gift Card"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4 w-full" placeholder="Deal title" />
          <div className="grid grid-cols-2 gap-3">
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Discount" />
            <select className="h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white">
              <option>%</option>
              <option>₹</option>
            </select>
          </div>
          <textarea className="rounded-[10px] border border-[#E1BFB2] px-4 py-3 w-full" rows={4} placeholder="Deal description" />
          <div className="grid grid-cols-2 gap-3">
            <input type="date" className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="2026-04-06" />
            <input type="date" className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="2026-04-15" />
          </div>
        </section>

        <aside className="rounded-[20px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-4">
          <h2 className="text-xl font-black tracking-tight">Scope selector</h2>
          <div className="grid grid-cols-2 gap-2">
            {["Brand-wide", "City-wide", "Selected Branches", "Single Branch"].map((x, i) => (
              <button key={x} className={["h-11 rounded-[10px] border text-sm font-semibold", i === 0 ? "bg-[#E85D04] text-white border-[#E85D04]" : "bg-white border-[#E1BFB2]"].join(" ")}>{x}</button>
            ))}
          </div>

          <div className="rounded-[16px] border border-[#E1BFB2] p-4 bg-[#F8F3EB]">
            <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Cities</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Chennai", "Bengaluru", "Hyderabad", "Kolkata"].map((city) => (
                <label key={city} className="h-9 px-3 rounded-full border border-[#D0CBB8] bg-white text-xs font-semibold inline-flex items-center gap-2">
                  <input type="checkbox" className="accent-[#E85D04]" />
                  {city}
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-[16px] border border-[#E1BFB2] p-4">
            <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Preview impact</div>
            <p className="text-[13px] text-[#594137] mt-2">This deal will go live in 132 branches across 4 cities.</p>
            <button className="mt-3 h-10 px-4 rounded-[10px] bg-[#0D1B2A] text-white font-bold">Preview branch list</button>
          </div>
        </aside>
      </main>
    </div>
  );
}
