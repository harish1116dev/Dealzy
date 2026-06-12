import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="Support Management" subtitle="Track user/shop/brand tickets and resolve escalations quickly.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {[
          ["Open Tickets", "186"],
          ["Escalated", "24"],
          ["Resolved Today", "71"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[12px] text-[#594137]">{k}</div>
            <div className="text-3xl font-black mt-1">{v}</div>
          </div>
        ))}
      </div>

      <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-5 space-y-3">
        {[
          ["#T-11424", "User", "Cannot redeem code at checkout", "High", "Unassigned"],
          ["#T-11419", "Shop", "Billing invoice mismatch", "Medium", "Ravi"],
          ["#T-11412", "Brand", "Branch manager invite not delivered", "Low", "Anita"],
        ].map(([id, type, issue, priority, owner]) => (
          <article key={id} className="rounded-[12px] border border-[#E0DBD0] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{id} · {type}</div>
                <div className="text-[13px] text-[#594137] mt-1">{issue}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className={["text-[12px] font-semibold rounded-full px-3 py-1", priority === "High" ? "bg-[#FFEDEA] text-[#E63946]" : priority === "Medium" ? "bg-[#FFF1E8] text-[#E85D04]" : "bg-[#E8F7F5] text-[#1B998B]"].join(" ")}>{priority}</span>
                <span className="text-[12px] font-semibold rounded-full px-3 py-1 bg-[#F8F3EB]">{owner}</span>
                <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Open</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
