import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="font-black text-[#E85D04]">Brand Deal Management</div>
          <Link href="/dashboard/brand/deals/new" className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold inline-flex items-center">
            Publish New Deal
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-5">
          <h1 className="text-3xl font-black tracking-tight">HQ Campaigns</h1>
          <p className="text-[#594137] mt-2">Monitor deal scope, branch coverage, and aggregate redemptions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5">
          {[
            ["Live Deals", "27"],
            ["Scheduled", "6"],
            ["Paused", "3"],
            ["Redemptions Today", "1,206"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[16px] bg-white border border-[#E1BFB2] p-4">
              <div className="text-[12px] text-[#594137]">{k}</div>
              <div className="text-3xl font-black mt-1 tabular-nums">{v}</div>
            </div>
          ))}
        </div>

        <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-4 space-y-3">
          {[
            ["Summer Combo Blast", "Brand-wide", "184 branches", "Active", "142,300 impressions", "4,180 redemptions"],
            ["Weekend Coffee Rush", "City-wide (Chennai, Bengaluru)", "96 branches", "Active", "98,114 impressions", "3,905 redemptions"],
            ["Lunch Deal 2PM", "Selected Branches", "38 branches", "Paused", "22,031 impressions", "812 redemptions"],
            ["Gold Rewards Week", "Single Branch", "1 branch", "Scheduled", "0 impressions", "0 redemptions"],
          ].map(([title, scope, branches, status, imp, red]) => (
            <article key={title} className="rounded-[12px] border border-[#E0DBD0] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-semibold">{title}</div>
                  <div className="text-[13px] text-[#594137] mt-1">{scope} · {branches}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={["text-[12px] font-semibold rounded-full px-3 py-1", status === "Active" ? "bg-[#E8F7F5] text-[#1B998B]" : status === "Paused" ? "bg-[#FFF1E8] text-[#E85D04]" : "bg-[#E8EEFA] text-[#185FA5]"].join(" ")}>
                    {status}
                  </span>
                  <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Edit</button>
                  <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Pause</button>
                  <button className="h-9 px-3 rounded-[10px] bg-[#E63946] text-white text-sm font-semibold">Remove</button>
                </div>
              </div>
              <div className="mt-3 text-[12px] text-[#594137]">{imp} · {red}</div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
