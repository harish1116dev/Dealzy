export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="font-black text-[#E85D04]">Brand Analytics</div>
          <div className="flex items-center gap-2">
            {["Today", "7 Days", "30 Days"].map((x, i) => (
              <button key={x} className={["h-9 px-3 rounded-full text-xs font-semibold", i === 1 ? "bg-[#E85D04] text-white" : "bg-white border border-[#D0CBB8] text-[#2D2D2D]"].join(" ")}>{x}</button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        <section className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {[
            ["Total Impressions", "1.28M", "+8%"],
            ["Total Clicks", "94,120", "+6%"],
            ["Total Redemptions", "64,230", "+11%"],
            ["Avg CTR", "7.35%", "+0.4%"],
          ].map(([k, v, d]) => (
            <div key={k} className="rounded-[16px] bg-white border border-[#E1BFB2] p-4">
              <div className="text-[12px] text-[#594137]">{k}</div>
              <div className="text-3xl font-black mt-1 tabular-nums">{v}</div>
              <div className="text-[12px] text-[#1B998B] mt-1">{d}</div>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-[20px] bg-white border border-[#E1BFB2] p-5 md:p-6">
            <h2 className="text-xl font-black tracking-tight">City-wise performance</h2>
            <div className="mt-4 space-y-3">
              {[
                ["Bengaluru", "420k impressions", "22,100 redemptions"],
                ["Chennai", "356k impressions", "18,950 redemptions"],
                ["Hyderabad", "282k impressions", "14,660 redemptions"],
                ["Kolkata", "222k impressions", "8,520 redemptions"],
              ].map(([city, imp, red]) => (
                <div key={city} className="rounded-[12px] border border-[#E1BFB2] p-3 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-semibold">{city}</div>
                    <div className="text-[13px] text-[#594137] mt-1">{imp}</div>
                  </div>
                  <span className="text-[12px] font-semibold rounded-full px-3 py-1 bg-[#F8F3EB] text-[#E85D04]">{red}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] bg-white border border-[#E1BFB2] p-5 md:p-6">
            <h2 className="text-xl font-black tracking-tight">Top branches</h2>
            <div className="mt-4 space-y-3">
              {[
                ["Indiranagar", "Bengaluru", "4,112 redemptions"],
                ["Anna Nagar", "Chennai", "3,740 redemptions"],
                ["Jubilee Hills", "Hyderabad", "2,986 redemptions"],
              ].map(([name, city, value]) => (
                <div key={name} className="rounded-[12px] border border-[#E1BFB2] p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{name}</div>
                      <div className="text-[13px] text-[#594137] mt-1">{city}</div>
                    </div>
                    <div className="text-[12px] font-bold text-[#E85D04]">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
