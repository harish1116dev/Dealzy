import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="Location Update Requests" subtitle="Validate old/new coordinates before approving geo changes.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {[
          ["Pending Requests", "26"],
          ["High Risk", "8"],
          ["Approved Today", "11"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[12px] text-[#594137]">{k}</div>
            <div className="text-3xl font-black mt-1">{v}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {[
          ["Urban Steps Footwear", "Chennai", "12.9716,77.5946", "12.9729,77.6018", "High"],
          ["The Roastery Lab", "Bengaluru", "12.9352,77.6245", "12.9359,77.6252", "Low"],
          ["MediSure Pharmacy", "Hyderabad", "17.4399,78.4983", "17.4470,78.4978", "Medium"],
        ].map(([name, city, oldGps, newGps, risk]) => (
          <article key={name} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-lg">{name}</h2>
                <p className="text-[13px] text-[#594137] mt-1">{city}</p>
              </div>
              <span className={["text-[12px] font-semibold rounded-full px-3 py-1", risk === "High" ? "bg-[#FFEDEA] text-[#E63946]" : risk === "Medium" ? "bg-[#FFF1E8] text-[#E85D04]" : "bg-[#E8F7F5] text-[#1B998B]"].join(" ")}>
                {risk} risk
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="rounded-[12px] border border-[#E0DBD0] p-3">
                <div className="text-[11px] uppercase tracking-[0.15em] font-bold text-[#594137]">Current</div>
                <div className="text-sm font-semibold mt-2">{oldGps}</div>
                <div className="mt-3 h-32 rounded-[10px] bg-gradient-to-br from-[#0D1B2A]/10 to-[#E85D04]/10" />
              </div>
              <div className="rounded-[12px] border border-[#E0DBD0] p-3">
                <div className="text-[11px] uppercase tracking-[0.15em] font-bold text-[#594137]">Requested</div>
                <div className="text-sm font-semibold mt-2">{newGps}</div>
                <div className="mt-3 h-32 rounded-[10px] bg-gradient-to-br from-[#E85D04]/15 to-[#1B998B]/10" />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button className="h-10 px-4 rounded-[10px] bg-[#1B998B] text-white font-semibold">Approve Update</button>
              <button className="h-10 px-4 rounded-[10px] bg-[#E63946] text-white font-semibold">Deny</button>
              <button className="h-10 px-4 rounded-[10px] border border-[#E1BFB2] font-semibold">Request More Info</button>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
