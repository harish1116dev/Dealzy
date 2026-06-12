import Link from "next/link";

type DealDetailPageProps = {
  params: Promise<{ dealId: string }>;
};

export default async function Page({ params }: DealDetailPageProps) {
  const { dealId } = await params;

  return (
    <main className="min-h-screen bg-[#F5F0E8] pt-16 pb-24">
      <header className="fixed top-0 inset-x-0 z-50 h-16 px-4 border-b border-[#E1BFB2] bg-[#F5F0E8]">
        <div className="max-w-3xl mx-auto h-full flex items-center justify-between">
          <Link href="/map" className="text-[#E85D04] font-bold">
            ← Back
          </Link>
          <h1 className="text-lg font-bold text-[#0D1B2A]">Deal Details</h1>
          <button className="text-[#E85D04]">Share</button>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4">
        <section className="rounded-[16px] overflow-hidden border border-[#E1BFB2] bg-white">
          <div className="aspect-[4/3] bg-gradient-to-br from-[#0D1B2A]/30 to-[#E85D04]/25" />
          <div className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.08em] font-bold text-[#E85D04]">Flash Sale</span>
                <h2 className="text-3xl font-black leading-tight mt-1">BOGO ON ALL MCSPICY SPECIALS</h2>
              </div>
              <div className="text-right">
                <div className="text-3xl font-black text-[#E85D04] tabular-nums">50%</div>
                <div className="text-[10px] uppercase tracking-[0.08em] text-[#594137]">Savings</div>
              </div>
            </div>
            <p className="text-[14px] text-[#594137] mt-3">
              Double the spice, double the fun. Buy one McSpicy special and get another free for a limited window.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-[16px] bg-[#0D1B2A] border border-[#0D1B2A]/20 p-5 text-center">
          <div className="text-[10px] uppercase tracking-[0.12em] text-[#F9A03F] font-bold mb-3">Time Remaining</div>
          <div className="flex justify-center items-end gap-2">
            {["02", "45", "12"].map((n, i) => (
              <div key={n + i} className="w-16">
                <div className={["h-16 rounded-[10px] flex items-center justify-center text-2xl font-black tabular-nums", i === 2 ? "bg-[#F9A03F] text-[#0D1B2A]" : "bg-white text-[#0D1B2A]"].join(" ")}>
                  {n}
                </div>
                <div className="text-[9px] uppercase tracking-[0.08em] text-white/70 mt-1">{i === 0 ? "Hours" : i === 1 ? "Mins" : "Secs"}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-[16px] border border-[#E1BFB2] bg-white p-5">
          <h3 className="text-lg font-bold mb-2">Redemption Code</h3>
          <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-4 items-center">
            <div className="w-[120px] h-[120px] rounded-[10px] border border-[#E1BFB2] bg-[#F8F3EB] flex items-center justify-center text-[#594137] text-xs">
              QR Preview
            </div>
            <div>
              <div className="text-3xl font-black tracking-[0.08em] text-[#E85D04]">DLZ-{dealId.toUpperCase().slice(0, 4)}</div>
              <p className="text-[13px] text-[#594137] mt-1">Show this code at the counter before expiry.</p>
              <div className="mt-3 text-[12px] text-[#594137]">Code expires in 10 minutes after generation.</div>
            </div>
          </div>
          <button className="mt-4 w-full h-12 rounded-[10px] bg-[#E85D04] text-white font-bold">Redeem Deal</button>
        </section>
      </div>
    </main>
  );
}
