import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="Brand Approvals" subtitle="Review registrations, KYC details, and enterprise requests.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {[
          ["Pending Brands", "18"],
          ["Enterprise Requests", "6"],
          ["Rejected This Week", "3"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[12px] text-[#594137]">{k}</div>
            <div className="text-3xl font-black mt-1">{v}</div>
          </div>
        ))}
      </div>

      <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-5 space-y-3">
        {[
          ["FreshBite Foods Pvt Ltd", "Food Chain", "Chennai", "Pro", "Normal"],
          ["Urban Threads Group", "Fashion", "Bengaluru", "Enterprise", "Priority"],
          ["MediSure Health Stores", "Pharmacy", "Hyderabad", "Starter", "Normal"],
          ["Jewels & Co Nationwide", "Jewellery", "Mumbai", "Enterprise", "Priority"],
        ].map(([name, category, city, plan, priority]) => (
          <article key={name} className="rounded-[12px] border border-[#E0DBD0] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{name}</div>
                <div className="text-[13px] text-[#594137] mt-1">{category} · {city} · {plan}</div>
              </div>
              <span className={["text-[12px] font-semibold rounded-full px-3 py-1", priority === "Priority" ? "bg-[#FFEDEA] text-[#E63946]" : "bg-[#F8F3EB] text-[#E85D04]"].join(" ")}>
                {priority}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] font-semibold text-sm">View Profile</button>
              <button className="h-9 px-3 rounded-[10px] bg-[#1B998B] text-white font-semibold text-sm">Approve</button>
              <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] font-semibold text-sm">Request Info</button>
              <button className="h-9 px-3 rounded-[10px] bg-[#E63946] text-white font-semibold text-sm">Reject</button>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
