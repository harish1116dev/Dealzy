import Link from "next/link";

type OrderPageProps = {
  params: Promise<{ shopId: string }>;
};

export default async function Page({ params }: OrderPageProps) {
  const { shopId } = await params;

  return (
    <main className="min-h-screen bg-[#F5F0E8] pt-20 pb-24 px-4">
      <header className="fixed top-0 inset-x-0 z-50 h-16 bg-[#F5F0E8] border-b border-[#E1BFB2]">
        <div className="max-w-md mx-auto h-full flex items-center gap-4 px-4">
          <Link href={`/shop/${shopId}`} className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-[#ECE8E0]">
            <span className="text-[#E85D04] font-bold">←</span>
          </Link>
          <h1 className="text-lg font-bold">Select Delivery</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto">
        <section className="mb-6 rounded-[16px] bg-white border border-[#E1BFB2] p-5">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="font-bold">Order Summary</h2>
              <p className="text-sm text-[#594137]">2× McSpicy Burger</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-lg tabular-nums">₹738</p>
            </div>
          </div>
          <div className="rounded-[10px] bg-[#F8F3EB] border border-[#E1BFB2] p-3 flex items-start gap-3">
            <div className="text-[#E85D04] font-black mt-0.5">⌁</div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] uppercase tracking-[0.08em] font-bold text-[#594137]">Delivery address</span>
                <button className="text-xs font-bold text-[#E85D04]">Edit</button>
              </div>
              <p className="text-sm text-[#2D2D2D] leading-snug">
                H-24, 5th Floor, Skyview Towers, Sector 44, Chennai
              </p>
            </div>
          </div>
        </section>

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-black tracking-tight">Choose Delivery</h2>
          <span className="text-[10px] uppercase font-bold text-[#E85D04] bg-[#ffdbcd] px-2 py-1 rounded-full">Best prices</span>
        </div>

        <div className="space-y-4">
          {[
            ["Zomato", "15–20 min", "₹29", true, "light"],
            ["Swiggy", "18–22 min", "₹35", false, "light"],
            ["Dunzo", "25–35 min", "₹49", true, "dark"],
          ].map(([name, eta, fee, primary, tone]) => (
            <div
              key={name}
              className={[
                "rounded-[16px] p-4 border",
                tone === "dark" ? "bg-[#0D1B2A] border-white/10 text-white" : "bg-white border-[#E1BFB2]",
              ].join(" ")}
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <div className="text-lg font-bold">{name}</div>
                  <div className={["text-sm", tone === "dark" ? "text-white/70" : "text-[#594137]"].join(" ")}>
                    {eta}
                  </div>
                </div>
                <div className="text-right">
                  <div className={["text-lg font-bold", tone === "dark" ? "text-[#F9A03F]" : "text-[#E85D04]"].join(" ")}>
                    {fee}
                  </div>
                  <div className={["text-[10px] uppercase tracking-[0.08em]", tone === "dark" ? "text-white/60" : "text-[#594137]"].join(" ")}>
                    Delivery fee
                  </div>
                </div>
              </div>
              <button
                className={[
                  "w-full h-12 rounded-[10px] font-bold active:scale-[0.98] transition-transform",
                  primary && tone !== "dark"
                    ? "bg-[#E85D04] text-white"
                    : tone === "dark"
                      ? "bg-[#F9A03F] text-[#0D1B2A]"
                      : "border-2 border-[#E85D04] text-[#E85D04] bg-white",
                ].join(" ")}
              >
                Order via {name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
