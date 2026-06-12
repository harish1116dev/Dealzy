import Link from "next/link";

type BrandProfilePageProps = {
  params: Promise<{
    brandId: string;
  }>;
};

export default async function Page({ params }: BrandProfilePageProps) {
  const { brandId } = await params;

  return (
    <main className="px-6 py-12 max-w-6xl mx-auto">
      <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#E85D04] mb-2">Brand Profile</div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">Brand #{brandId}</h1>
            <p className="text-[#594137] mt-2">HQ-wide deals plus branch-level offers near you.</p>
          </div>
          <Link className="h-12 rounded-[10px] bg-[#E85D04] text-white px-6 font-bold inline-flex items-center" href="/map">
            Back to Map
          </Link>
        </div>
      </div>

      <section className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-6">
          <h2 className="text-xl font-bold mb-4">HQ Deals</h2>
          <div className="space-y-3">
            {[
              ["Buy 1 Get 1 McSpicy", "All Branches", "Ends in 2 days"],
              ["Free Fries on Orders above ₹399", "All Branches", "Ends in 6 days"],
            ].map(([title, scope, end]) => (
              <div key={title} className="rounded-[12px] border border-[#E0DBD0] p-4">
                <div className="font-semibold">{title}</div>
                <div className="text-[13px] text-[#594137] mt-1">
                  {scope} · {end}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-6">
          <h2 className="text-xl font-bold mb-4">Nearby Branches</h2>
          <div className="space-y-3">
            {[
              ["Anna Nagar", "1.4 km", "Open", "6 deals"],
              ["T Nagar", "3.2 km", "Open", "4 deals"],
              ["Velachery", "5.0 km", "Closed", "2 deals"],
            ].map(([name, distance, status, deals]) => (
              <div key={name} className="rounded-[12px] border border-[#E0DBD0] p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold">{name}</div>
                  <div className="text-[13px] text-[#594137]">
                    {distance} · {deals}
                  </div>
                </div>
                <span
                  className={[
                    "text-[12px] font-semibold rounded-full px-3 py-1",
                    status === "Open" ? "bg-[#E8F7F5] text-[#1B998B]" : "bg-[#F3F2EF] text-[#5F5E5A]",
                  ].join(" ")}
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
