import Link from "next/link";

type DealEditPageProps = {
  params: Promise<{ dealId: string }>;
};

export default async function Page({ params }: DealEditPageProps) {
  const { dealId } = await params;

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/shop/deals" className="text-[#E85D04] font-bold">
              ←
            </Link>
            <div>
              <div className="font-black text-[#E85D04]">Edit Deal</div>
              <div className="text-[13px] text-[#594137]">Deal ID: {dealId}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="h-10 px-4 rounded-[10px] border border-[#E1BFB2] bg-white font-bold text-[#E85D04]">
              Delete
            </button>
            <button className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold">Save changes</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-6">
          <section className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-5">
            <div>
              <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Deal details</div>
              <h1 className="text-xl font-black tracking-tight mt-2">Update what users will see</h1>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Deal type</div>
                  <select className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold" defaultValue="Flash Sale">
                    {["Discount", "Flash Sale", "Loyalty", "Gift Card"].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Status</div>
                  <select className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white font-semibold" defaultValue="Active">
                    {["Active", "Paused", "Scheduled", "Expired"].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Deal title</label>
                <input
                  className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                  defaultValue="BOGO on McSpicy Specials"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Discount value</label>
                  <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" defaultValue="50%" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Unit</label>
                  <select className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" defaultValue="%">
                    <option>%</option>
                    <option>₹</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">Description</label>
                <textarea
                  className="w-full rounded-[10px] border border-[#E1BFB2] px-4 bg-white py-3"
                  rows={4}
                  defaultValue="Buy one McSpicy burger and get another at 50% off (limited-time)."
                />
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
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Delivery valid</div>
                    <div className="text-[13px] text-[#594137] mt-1">If enabled, partners will show the deal for delivery orders.</div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-5 w-5 accent-[#E85D04]" />
                </div>
              </div>

              <div className="rounded-[16px] border border-[#E1BFB2] p-4">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Scope</div>
                <div className="mt-3 flex flex-col gap-2">
                  {["Store-wide (all products)", "Selected products only"].map((x, i) => (
                    <label key={x} className="flex items-center justify-between gap-3">
                      <span className="text-[14px] font-semibold text-[#2D2D2D]">{x}</span>
                      <input type="radio" name="scope" defaultChecked={i === 0} className="accent-[#E85D04]" />
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="h-12 rounded-[10px] bg-[#E85D04] text-white font-bold px-6 flex-1">Save changes</button>
              <button className="h-12 rounded-[10px] border border-[#E1BFB2] bg-white font-bold text-[#E85D04] px-6 flex-1">
                Pause / Resume
              </button>
            </div>
          </section>

          <aside className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-4">
            <div>
              <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">User-facing preview</div>
              <h2 className="text-xl font-black tracking-tight mt-2">Deal card (mobile)</h2>
            </div>

            <article className="rounded-[16px] border border-[#E1BFB2] bg-[#fff] overflow-hidden">
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold rounded-full px-3 py-1 bg-[#0D1B2A] text-white">
                    Flash Sale
                  </span>
                  <span className="text-[12px] font-bold text-[#E85D04]">Ends soon</span>
                </div>
                <h3 className="text-2xl font-black mt-3 leading-tight">50% Off on McSpicy Specials</h3>
                <p className="text-[13px] text-[#594137] mt-2 leading-relaxed">
                  Buy one burger and get the second at 50% off. Limited-time offer for eligible items.
                </p>
                <div className="mt-4">
                  <button className="w-full h-12 rounded-[10px] bg-[#E85D04] text-white font-bold">Redeem Deal</button>
                </div>
              </div>
            </article>

            <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#E85D04]" aria-hidden>
                  qr_code
                </span>
                <div>
                  <div className="font-semibold">Redemption code</div>
                  <div className="text-[13px] text-[#594137] mt-1">
                    When users redeem, the shop will receive an alphanumeric code / QR at checkout.
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
