import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="Platform Analytics" subtitle="Core KPIs, growth trend, and city activity heat signals.">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
        {[
          ["Impressions", "42.8M"],
          ["Clicks", "3.4M"],
          ["Redemptions", "812K"],
          ["Orders + Rides", "226K"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[12px] text-[#594137]">{k}</div>
            <div className="text-3xl font-black mt-1">{v}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
          <h2 className="text-lg font-bold mb-3">Revenue Breakdown</h2>
          <div className="space-y-2">
            {[
              ["Subscriptions", "₹2.04 Cr"],
              ["Delivery Commissions", "₹42.4 L"],
              ["Ride Commissions", "₹9.8 L"],
            ].map(([k, v]) => (
              <div key={k} className="h-11 rounded-[10px] border border-[#E0DBD0] px-4 flex items-center justify-between">
                <span className="font-medium">{k}</span>
                <span className="font-black">{v}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
          <h2 className="text-lg font-bold mb-3">Top Cities</h2>
          <div className="space-y-2">
            {[
              ["Chennai", "8.8M impressions"],
              ["Bengaluru", "7.9M impressions"],
              ["Hyderabad", "6.2M impressions"],
              ["Kolkata", "4.6M impressions"],
            ].map(([city, v]) => (
              <div key={city} className="h-11 rounded-[10px] border border-[#E0DBD0] px-4 flex items-center justify-between">
                <span className="font-medium">{city}</span>
                <span className="font-black text-[#E85D04]">{v}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
