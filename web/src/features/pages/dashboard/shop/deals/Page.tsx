import Link from "next/link";

const deals = [
  { id: "d1", title: "BOGO on McSpicy", type: "Flash Sale", discount: "50%", range: "Today 12:00-18:00", status: "Active", imp: 1823, red: 196 },
  { id: "d2", title: "Flat 20% Combo Offer", type: "Discount", discount: "20%", range: "Apr 5 - Apr 12", status: "Active", imp: 1342, red: 88 },
  { id: "d3", title: "Coffee Stamp Reward", type: "Loyalty", discount: "-", range: "No expiry", status: "Paused", imp: 620, red: 31 },
  { id: "d4", title: "Lunch Saver Card", type: "Gift Card", discount: "₹200", range: "Apr 1 - Apr 8", status: "Expired", imp: 972, red: 54 },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="font-black text-[#E85D04]">Dealzy Merchant</div>
          <div className="flex items-center gap-2">
            <Link href="/dashboard/shop/deals/new" className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold inline-flex items-center">
              Create New Deal
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-5">
          <h1 className="text-3xl font-black tracking-tight">Deal Management</h1>
          <p className="text-[#594137]">Track active, paused, scheduled, and expired campaigns.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5">
          {[
            ["Active", "2"],
            ["Paused", "1"],
            ["Expired", "1"],
            ["Redemptions Today", "41"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[16px] bg-white border border-[#E1BFB2] p-4">
              <div className="text-[12px] text-[#594137]">{k}</div>
              <div className="text-3xl font-black tabular-nums mt-1">{v}</div>
            </div>
          ))}
        </div>

        <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-4 space-y-3">
          {deals.map((d) => (
            <article key={d.id} className="rounded-[12px] border border-[#E0DBD0] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-semibold">{d.title}</div>
                  <div className="text-[13px] text-[#594137] mt-1">
                    {d.type} · {d.discount} · {d.range}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={[
                      "text-[12px] font-semibold rounded-full px-3 py-1",
                      d.status === "Active"
                        ? "bg-[#E8F7F5] text-[#1B998B]"
                        : d.status === "Paused"
                          ? "bg-[#FFF1E8] text-[#E85D04]"
                          : "bg-[#F3F2EF] text-[#5F5E5A]",
                    ].join(" ")}
                  >
                    {d.status}
                  </span>
                  <Link href={`/dashboard/shop/deals/${d.id}/edit`} className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold inline-flex items-center">
                    Edit
                  </Link>
                  <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">
                    {d.status === "Active" ? "Pause" : "Resume"}
                  </button>
                  <button className="h-9 px-3 rounded-[10px] bg-[#E63946] text-white text-sm font-semibold">Delete</button>
                </div>
              </div>
              <div className="mt-3 text-[12px] text-[#594137]">
                Impressions: <span className="tabular-nums">{d.imp}</span> · Redemptions: <span className="tabular-nums">{d.red}</span>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
