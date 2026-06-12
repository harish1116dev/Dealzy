import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="User Management" subtitle="Search users, review activity, and handle support escalations.">
      <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-4 mb-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <input className="h-11 rounded-[10px] border border-[#E1BFB2] px-4 w-full md:max-w-md" placeholder="Search by name, phone, email..." />
          <div className="flex gap-2">
            {["All", "Active", "Suspended", "Support Case"].map((x, i) => (
              <button key={x} className={["h-9 px-3 rounded-full text-xs font-semibold", i === 0 ? "bg-[#E85D04] text-white" : "border border-[#D0CBB8]"].join(" ")}>{x}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {[
          ["Priya N", "priya@email.com", "52 redemptions", "Active"],
          ["Rahul K", "rahul@email.com", "2 escalations", "Suspended"],
          ["Meena S", "meena@email.com", "18 redemptions", "Active"],
        ].map(([name, email, meta, status]) => (
          <article key={name} className="rounded-[12px] border border-[#E0DBD0] bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{name}</div>
                <div className="text-[13px] text-[#594137] mt-1">{email} · {meta}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className={["text-[12px] font-semibold rounded-full px-3 py-1", status === "Active" ? "bg-[#E8F7F5] text-[#1B998B]" : "bg-[#FFEDEA] text-[#E63946]"].join(" ")}>{status}</span>
                <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">View</button>
                <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Suspend</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
