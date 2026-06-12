import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="Deal Moderation" subtitle="Detect misleading or expired deals and enforce marketplace quality.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {[
          ["Flagged Today", "21"],
          ["Auto-paused", "7"],
          ["Needs Manual Review", "14"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[12px] text-[#594137]">{k}</div>
            <div className="text-3xl font-black mt-1 tabular-nums">{v}</div>
          </div>
        ))}
      </div>

      <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-5 space-y-3">
        {[
          ["60% off all shoes", "Urban Steps", "Chennai", "Potentially misleading", "High"],
          ["BOGO burger combo", "Food Yard", "Madurai", "Expired but still active", "High"],
          ["Free gold coin", "Shree Jewels", "Coimbatore", "Claim lacks terms", "Medium"],
          ["75% electronics clearance", "TechHome", "Trichy", "Unusual discount spike", "Medium"],
        ].map(([title, shop, city, reason, severity]) => (
          <div key={title} className="rounded-[12px] border border-[#E0DBD0] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{title}</div>
                <div className="text-[13px] text-[#594137] mt-1">
                  {shop} · {city} · {reason}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={["text-[12px] font-semibold px-3 py-1 rounded-full", severity === "High" ? "bg-[#FFEDEA] text-[#E63946]" : "bg-[#FFF1E8] text-[#E85D04]"].join(" ")}>
                  {severity}
                </span>
                <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Review</button>
                <button className="h-9 px-3 rounded-[10px] bg-[#E63946] text-white text-sm font-semibold">Force Pause</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
