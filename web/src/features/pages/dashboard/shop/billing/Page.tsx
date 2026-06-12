import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8] pb-12">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/shop/deals" className="text-[#E85D04] font-bold">
              ←
            </Link>
            <div>
              <div className="font-black text-[#E85D04]">Billing</div>
              <div className="text-[13px] text-[#594137]">Your subscription and invoices</div>
            </div>
          </div>
          <button className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold">Upgrade</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        <section className="rounded-[24px] bg-white border border-[#E1BFB2] p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 rounded-[16px] border border-[#E1BFB2] p-5 bg-[#F8F3EB]">
              <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Current plan</div>
              <div className="mt-2 flex items-end justify-between gap-4">
                <div>
                  <div className="text-3xl font-black text-[#0D1B2A]">Individual</div>
                  <div className="text-[13px] text-[#594137] mt-1">₹999 / month • Auto-renews</div>
                </div>
                <div className="text-right">
                  <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#594137]/60">Renews on</div>
                  <div className="text-lg font-black text-[#E85D04] mt-1">Apr 20</div>
                </div>
              </div>
            </div>
            <div className="rounded-[16px] border border-[#E1BFB2] p-5">
              <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Plan usage</div>
              <div className="mt-3 space-y-2">
                {[
                  ["Deals listed", "12/12"],
                  ["Products", "38/50"],
                  ["Delivery enabled", "Yes"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-4 text-[13px]">
                    <span className="text-[#594137] font-semibold">{k}</span>
                    <span className="text-[#0D1B2A] font-black">{v}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-2 w-full rounded-full bg-[#E7E2DA] overflow-hidden">
                <div className="h-full w-[66%] bg-[#E85D04]" />
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          <div className="rounded-[24px] bg-white border border-[#E1BFB2] p-6 md:p-8">
            <div className="flex items-end justify-between mb-4">
              <div>
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Payment history</div>
                <div className="text-lg font-black mt-1">Recent invoices</div>
              </div>
              <button className="text-[#E85D04] font-bold text-sm">Download all</button>
            </div>

            <div className="space-y-3">
              {[
                { id: "INV-2041", date: "Mar 20, 2026", amount: "₹999", status: "Paid" },
                { id: "INV-2005", date: "Feb 20, 2026", amount: "₹999", status: "Paid" },
                { id: "INV-1968", date: "Jan 20, 2026", amount: "₹999", status: "Paid" },
              ].map((inv) => (
                <div key={inv.id} className="rounded-[16px] border border-[#E1BFB2] p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[13px] font-black">{inv.id}</div>
                    <div className="text-[13px] text-[#594137] mt-1">{inv.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[13px] font-black">{inv.amount}</div>
                    <div className="text-[12px] font-bold text-[#1B998B]">{inv.status}</div>
                    <div className="mt-2">
                      <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] font-bold text-sm bg-white">
                        Download PDF
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-[24px] bg-white border border-[#E1BFB2] p-6 md:p-8">
            <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Manage subscription</div>
            <div className="mt-3 space-y-3">
              <button className="w-full h-12 rounded-[10px] bg-[#E85D04] text-white font-bold">
                Upgrade plan
              </button>
              <button className="w-full h-12 rounded-[10px] border border-[#E1BFB2] bg-white font-bold text-[#E85D04]">
                Cancel at renewal
              </button>
              <button className="w-full h-12 rounded-[10px] border border-[#E1BFB2] bg-white font-bold">
                Request invoice support
              </button>
            </div>
            <p className="text-[12px] text-[#594137] mt-4">
              Demo UI: connect Supabase billing table later to show real invoices and renewal status.
            </p>
          </aside>
        </section>
      </main>
    </div>
  );
}
