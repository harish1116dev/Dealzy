import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell
      title="Delivery Partner Config"
      subtitle="Control partner availability and integration health by city."
    >
      <div className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            ["Dunzo", "Enabled in Chennai, Coimbatore", "Healthy"],
            ["Porter", "Enabled in Chennai, Madurai", "Degraded"],
            ["Rapido Parcel", "Enabled in all TN pilot cities", "Healthy"],
            ["Swiggy", "Food categories only", "Healthy"],
            ["Zomato", "Food categories only", "Healthy"],
            ["Zepto", "Grocery categories (selected areas)", "Limited"],
          ].map(([partner, scope, health]) => (
            <div key={partner} className="rounded-[12px] border border-[#E0DBD0] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="font-semibold">{partner}</div>
                <span
                  className={[
                    "text-[12px] font-semibold rounded-full px-3 py-1",
                    health === "Healthy" ? "bg-[#E8F7F5] text-[#1B998B]" : "bg-[#FFF1E8] text-[#E85D04]",
                  ].join(" ")}
                >
                  {health}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#594137]">{scope}</p>
              <div className="mt-3 flex gap-2">
                <button className="h-10 rounded-[10px] bg-[#E85D04] text-white px-4 text-sm font-semibold">
                  Configure
                </button>
                <button className="h-10 rounded-[10px] border border-[#E1BFB2] px-4 text-sm font-semibold">
                  View logs
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
