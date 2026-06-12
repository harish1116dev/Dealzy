import Link from "next/link";

type RidePageProps = {
  params: Promise<{ shopId: string }>;
};

export default async function Page({ params }: RidePageProps) {
  const { shopId } = await params;

  return (
    <main className="min-h-screen bg-[#F5F0E8] pt-20 pb-28 px-4">
      <header className="fixed top-0 inset-x-0 z-50 h-16 bg-[#F5F0E8] border-b border-[#E1BFB2]">
        <div className="max-w-md mx-auto h-full flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Link
              href={`/shop/${shopId}`}
              className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-[#ECE8E0] active:scale-95 transition-transform"
            >
              <span className="text-[#E85D04] font-bold">←</span>
            </Link>
            <h1 className="text-xl font-bold text-[#0D1B2A]">Book a Ride</h1>
          </div>
          <button className="text-[#0D1B2A] font-bold">⋮</button>
        </div>
      </header>

      <div className="max-w-md mx-auto space-y-5">
        <section className="rounded-[24px] overflow-hidden h-64 border border-[#E1BFB2] bg-white">
          <div className="h-full bg-gradient-to-br from-[#0D1B2A]/20 to-[#E85D04]/15 relative">
            <div className="absolute inset-x-4 bottom-4 p-4 bg-white/90 backdrop-blur-xl rounded-[16px] flex items-center justify-between border border-white/50">
              <div>
                <div className="text-[10px] uppercase tracking-[0.08em] text-[#594137] font-bold">Destination</div>
                <div className="font-bold">Big Bite Burger Co.</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-[0.08em] text-[#594137] font-bold">ETA</div>
                <div className="font-black text-[#E85D04]">12 mins</div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[24px] bg-white border border-[#E1BFB2] p-5">
          <div className="space-y-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.08em] text-[#594137] font-bold">Pickup location</div>
              <div className="mt-2 rounded-[12px] bg-[#F8F3EB] border border-[#E1BFB2] px-4 py-3 font-semibold text-[#594137]">
                Your current address
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.08em] text-[#594137] font-bold">Destination</div>
              <div className="mt-2 rounded-[12px] bg-[#F8F3EB] border border-[#E1BFB2] px-4 py-3 font-semibold">
                Big Bite Burger Co.
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between px-2 mb-3">
            <h2 className="font-bold text-lg">Select Ride</h2>
            <span className="text-[10px] uppercase tracking-[0.08em] font-bold text-[#E85D04]">Best value</span>
          </div>
          <div className="space-y-3">
            <div className="rounded-[22px] p-1 bg-[#c74e00]">
              <div className="rounded-[20px] bg-white p-4 flex items-center gap-4">
                <div className="w-14 h-14 rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] flex items-center justify-center font-black text-[#E85D04]">
                  🏍
                </div>
                <div className="flex-1">
                  <div className="font-bold">Rapido Bike Taxi</div>
                  <div className="text-xs text-[#594137]">Arriving in 3 mins</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-[#E85D04] tabular-nums">₹35</div>
                </div>
              </div>
            </div>

            <div className="rounded-[22px] border border-[#E1BFB2] bg-white p-4 flex items-center gap-4">
              <div className="w-14 h-14 rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] flex items-center justify-center font-black text-[#594137]">
                🚗
              </div>
              <div className="flex-1">
                <div className="font-bold text-[#594137]">Rapido Auto</div>
                <div className="text-xs text-[#594137]">Arriving in 5 mins</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-[#594137] tabular-nums">₹65</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-[#F5F0E8]/90 backdrop-blur-md border-t border-[#E1BFB2] p-4">
        <div className="max-w-md mx-auto">
          <button className="w-full h-12 rounded-[10px] bg-[#E85D04] text-white font-bold">Book Ride</button>
        </div>
      </div>
    </main>
  );
}
