import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="Brand Management" subtitle="Manage brand accounts, branch scale, and enterprise contracts.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {[
          ["Total Brands", "184"],
          ["Enterprise Contracts", "27"],
          ["Pending KYC", "9"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
            <div className="text-[12px] text-[#594137]">{k}</div>
            <div className="text-3xl font-black mt-1 tabular-nums">{v}</div>
          </div>
        ))}
      </div>

      <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-5 space-y-3">
        {[
          ["McDonald's India", "Food & Restaurant", "412 branches", "Enterprise", "Active"],
          ["Tanishq", "Jewellery", "96 branches", "Brand Pro", "Active"],
          ["Naturals", "Salon & Spa", "68 branches", "Brand Pro", "Review"],
          ["Max Fashion", "Fashion", "34 branches", "Brand Starter", "Active"],
        ].map(([name, category, branches, plan, status]) => (
          <div key={name} className="rounded-[12px] border border-[#E0DBD0] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-semibold">{name}</div>
              <div className="text-[13px] text-[#594137] mt-1">
                {category} · {branches} · {plan}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={["text-[12px] font-semibold px-3 py-1 rounded-full", status === "Active" ? "bg-[#E8F7F5] text-[#1B998B]" : "bg-[#FFF1E8] text-[#E85D04]"].join(" ")}>
                {status}
              </span>
              <button className="h-9 px-3 rounded-[10px] border border-[#E1BFB2] text-sm font-semibold">Open</button>
              <button className="h-9 px-3 rounded-[10px] bg-[#E85D04] text-white text-sm font-semibold">Manage Plan</button>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
