import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell
      title="Shop Approvals"
      subtitle="Review registrations, verify location confidence, and approve safely."
    >
      <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#FFEDEA] text-[#E63946]">3 Low-accuracy first</span>
          <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#FFF1E8] text-[#E85D04]">12 Pending</span>
          <span className="text-[12px] font-semibold px-3 py-1 rounded-full bg-[#E8F7F5] text-[#1B998B]">48 Approved today</span>
        </div>

        <div className="space-y-3">
          {[
            ["Sri Murugan Pharmacy", "Madurai", "61m", "Low", "2 hrs ago"],
            ["Aachi Textiles", "Chennai", "18m", "High", "35 mins ago"],
            ["Shree Mobiles", "Coimbatore", "42m", "Moderate", "1 hr ago"],
            ["Raja Bakery", "Trichy", "54m", "Low", "3 hrs ago"],
          ].map(([name, city, gps, level, submitted]) => (
            <div key={name} className="rounded-[12px] border border-[#E0DBD0] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-semibold">{name}</div>
                  <div className="text-[13px] text-[#594137] mt-1">
                    {city} · GPS accuracy {gps} · Submitted {submitted}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={[
                      "text-[12px] font-semibold px-3 py-1 rounded-full",
                      level === "High"
                        ? "bg-[#E8F7F5] text-[#1B998B]"
                        : level === "Moderate"
                          ? "bg-[#FFF1E8] text-[#E85D04]"
                          : "bg-[#FFEDEA] text-[#E63946]",
                    ].join(" ")}
                  >
                    {level}
                  </span>
                  <button className="h-9 px-3 rounded-[10px] bg-[#E85D04] text-white text-sm font-semibold">Approve</button>
                  <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Review</button>
                  <button className="h-9 px-3 rounded-[10px] bg-[#E63946] text-white text-sm font-semibold">Reject</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
