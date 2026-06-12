import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="Subscription Tracking" subtitle="Monitor renewals, churn events, and manual billing actions.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {[
          ["Active Subscriptions", "21,104"],
          ["Renewals in 7 days", "1,281"],
          ["Churned this month", "312"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[12px] text-[#594137]">{k}</div>
            <div className="text-3xl font-black mt-1">{v}</div>
          </div>
        ))}
      </div>

      <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-5 space-y-3">
        {[
          ["INV-22041", "Big Bite Burger Co.", "Pro", "Apr 20, 2026", "Due"],
          ["INV-22035", "Urban Steps", "Starter", "Apr 18, 2026", "Paid"],
          ["INV-22009", "MediSure", "Enterprise", "Apr 16, 2026", "Failed"],
        ].map(([inv, brand, plan, date, status]) => (
          <article key={inv} className="rounded-[12px] border border-[#E0DBD0] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{brand}</div>
                <div className="text-[13px] text-[#594137] mt-1">{inv} · {plan} · {date}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className={["text-[12px] font-semibold rounded-full px-3 py-1", status === "Paid" ? "bg-[#E8F7F5] text-[#1B998B]" : status === "Due" ? "bg-[#FFF1E8] text-[#E85D04]" : "bg-[#FFEDEA] text-[#E63946]"].join(" ")}>{status}</span>
                <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Invoice</button>
                <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Adjust</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
