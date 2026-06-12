export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="font-black text-[#E85D04]">Dealzy Merchant</div>
          <div className="flex gap-2">
            {["Today", "7 days", "30 days"].map((r, i) => (
              <button
                key={r}
                className={[
                  "h-10 px-4 rounded-full text-xs font-semibold",
                  i === 1 ? "bg-[#E85D04] text-white" : "bg-white border border-[#D0CBB8] text-[#2D2D2D]",
                ].join(" ")}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-5">
          <h1 className="text-3xl font-black tracking-tight">Analytics</h1>
          <p className="text-[#594137]">Track impressions, clicks, redemptions, and peak hours.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5">
          {[
            ["Impressions", "12,482", "+14.2%"],
            ["Clicks", "2,104", "+8.1%"],
            ["Redemptions", "312", "+6.4%"],
            ["Orders", "74", "+3.0%"],
          ].map(([k, v, d]) => (
            <div key={k} className="rounded-[16px] bg-white border border-[#E1BFB2] p-4">
              <div className="text-[12px] text-[#594137]">{k}</div>
              <div className="text-3xl font-black tabular-nums mt-1">{v}</div>
              <div className="text-[12px] text-[#1B998B] mt-1">{d}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <section className="lg:col-span-2 rounded-[16px] bg-white border border-[#E1BFB2] p-5">
            <h2 className="text-lg font-bold mb-3">Trend (Impressions & Clicks)</h2>
            <div className="h-56 rounded-[12px] bg-[#F8F3EB] border border-[#E1BFB2] flex items-center justify-center text-sm text-[#594137]">
              Chart placeholder (we’ll wire real data later)
            </div>
          </section>

          <section className="rounded-[16px] bg-white border border-[#E1BFB2] p-5">
            <h2 className="text-lg font-bold mb-3">Top Deals</h2>
            <div className="space-y-2">
              {[
                ["BOGO on McSpicy", "196 redemptions"],
                ["Flat 20% Combo", "88 redemptions"],
                ["Coffee Stamp", "31 redemptions"],
              ].map(([t, s]) => (
                <div key={t} className="rounded-[12px] border border-[#E0DBD0] p-3">
                  <div className="font-semibold">{t}</div>
                  <div className="text-[12px] text-[#594137] mt-1">{s}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-3 rounded-[16px] bg-white border border-[#E1BFB2] p-5">
            <h2 className="text-lg font-bold mb-3">Peak Hours Heatmap</h2>
            <div className="grid grid-cols-12 gap-2">
              {Array.from({ length: 48 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-6 rounded-[6px] border border-[#E1BFB2]"
                  style={{
                    backgroundColor:
                      idx % 7 === 0 ? "rgba(232,93,4,0.35)" : idx % 5 === 0 ? "rgba(249,160,63,0.35)" : "#F8F3EB",
                  }}
                />
              ))}
            </div>
            <p className="text-[12px] text-[#594137] mt-3">
              Darker blocks mean more clicks/redemptions. (Will be real once Supabase analytics is connected.)
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
