import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="Shop Management" subtitle="Manage shops by city, plan, status, and compliance health.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {[
          ["Total Shops", "24,182"],
          ["Suspended", "314"],
          ["GPS Flagged", "188"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[12px] text-[#594137]">{k}</div>
            <div className="text-3xl font-black mt-1">{v}</div>
          </div>
        ))}
      </div>

      <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-5 space-y-3">
        {[
          ["Big Bite Burger Co.", "Chennai", "Pro", "Active"],
          ["Urban Steps", "Bengaluru", "Starter", "Suspended"],
          ["The Roastery Lab", "Hyderabad", "Individual", "Active"],
        ].map(([name, city, plan, status]) => (
          <article key={name} className="rounded-[12px] border border-[#E0DBD0] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{name}</div>
                <div className="text-[13px] text-[#594137] mt-1">{city} · {plan}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className={["text-[12px] font-semibold rounded-full px-3 py-1", status === "Active" ? "bg-[#E8F7F5] text-[#1B998B]" : "bg-[#FFEDEA] text-[#E63946]"].join(" ")}>{status}</span>
                <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Open</button>
                <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Edit Plan</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
