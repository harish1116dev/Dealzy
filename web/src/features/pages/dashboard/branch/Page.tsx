import { DashboardShell } from "@/components/DashboardShell";

export default function Page() {
  return (
    <DashboardShell
      title="Branch Manager Dashboard"
      subtitle="Run local campaigns while keeping HQ deals in sync."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          ["Live Deals", "18", "+2 today"],
          ["Today's Impressions", "2,481", "+14%"],
          ["Redemptions", "196", "+9%"],
        ].map(([kpi, value, delta]) => (
          <div key={kpi} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[12px] text-[#594137]">{kpi}</div>
            <div className="text-3xl font-black mt-1 tabular-nums">{value}</div>
            <div className="text-[12px] text-[#1B998B] mt-1">{delta}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-[16px] border border-[#E1BFB2] bg-white p-5">
        <h2 className="text-lg font-bold mb-4">Branch-local deals</h2>
        <div className="space-y-3">
          {[
            ["40% OFF weekend combo", "Flash Sale", "Ends in 05:31:42", "Active"],
            ["Buy 2 get 1", "Discount", "Ends in 2 days", "Active"],
            ["Free coffee after 10 stamps", "Loyalty", "No end date", "Active"],
          ].map(([title, type, ends, status]) => (
            <div key={title} className="rounded-[12px] border border-[#E0DBD0] p-4 bg-[#fff]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-semibold">{title}</div>
                  <div className="text-[13px] text-[#594137] mt-1">
                    {type} · {ends}
                  </div>
                </div>
                <span className="text-[12px] font-semibold rounded-full px-3 py-1 bg-[#E8F7F5] text-[#1B998B]">{status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-[16px] border border-[#E1BFB2] bg-white p-5">
        <h2 className="text-lg font-bold mb-3">HQ directives</h2>
        <ul className="space-y-2 text-[14px] text-[#2D2D2D]">
          <li>- Keep weekend flash sale live until Sunday 11:59 PM.</li>
          <li>- Loyalty card redemptions need manager confirmation at counter.</li>
          <li>- Monthly branch performance review due on 5th.</li>
        </ul>
      </div>
    </DashboardShell>
  );
}
