import Link from "next/link";
import { UserBottomNav } from "@/components/UserBottomNav";

type LoyaltyPageProps = {
  params: Promise<{ shopId: string }>;
};

export default async function Page({ params }: LoyaltyPageProps) {
  const { shopId } = await params;

  return (
    <div className="min-h-[100dvh] bg-[#F5F0E8] pb-28">
      <header className="sticky top-0 z-40 bg-[#F5F0E8] border-b border-[#E1BFB2]">
        <div className="h-16 max-w-md mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href={`/shop/${shopId}`} className="text-[#E85D04] font-bold">
              ←
            </Link>
            <h1 className="text-lg font-bold text-[#0D1B2A]">Loyalty Stamp Card</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#1D1C17] opacity-70">share</span>
            <span className="material-symbols-outlined text-[#1D1C17] opacity-70">info</span>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 pt-6 space-y-6">
        <header className="relative overflow-hidden rounded-[24px] h-48 bg-[#F8F3EB] border border-[#E1BFB2]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#E85D04]/20 to-[#F9A03F]/10" />
          <div className="absolute inset-x-0 bottom-5 px-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/40">
              <span className="material-symbols-outlined text-[#E85D04]" aria-hidden>
                local_cafe
              </span>
              <span className="text-[12px] font-semibold text-[#2D2D2D]">Brews &amp; Beans</span>
            </div>
            <h2 className="text-2xl font-black text-[#0D1B2A] mt-3">Brews &amp; Beans</h2>
            <p className="text-[13px] text-[#594137] mt-1">12th Main Rd, Indiranagar</p>
          </div>
        </header>

        <section className="rounded-[32px] bg-white border border-[#E1BFB2] overflow-hidden p-6">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-black text-[#0D1B2A] leading-tight">
                Your Digital<br />
                Stamp Card
              </h3>
              <p className="text-[#E85D04] font-bold mt-2">7 of 10 stamps collected</p>
            </div>
            <div className="bg-[#F8F3EB] rounded-[16px] px-4 py-3 text-center border border-[#E1BFB2]">
              <div className="text-3xl font-black text-[#0D1B2A]">70%</div>
              <div className="text-[10px] uppercase tracking-[0.08em] text-[#594137]/70 font-bold mt-1">Complete</div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 mb-6">
            {Array.from({ length: 10 }).map((_, i) => {
              const filled = i < 7;
              return (
                <div
                  key={i}
                  className={[
                    "aspect-square rounded-full flex items-center justify-center",
                    filled ? "bg-[#E85D04] text-white" : "border border-dashed border-[#D0CBB8] text-[#D0CBB8] bg-transparent",
                    i === 6 ? "stamp-bounce" : "",
                  ].join(" ")}
                >
                  {filled ? (
                    <span className="material-symbols-outlined stamp-check">check</span>
                  ) : (
                    <span className="text-xs font-black">{i + 1}</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-bold text-[#2D2D2D]">
              7 of 10 stamps
            </div>
            <div className="text-[11px] font-bold text-[#E85D04]">Expires in 83 days</div>
          </div>

          <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
            <div className="text-[11px] uppercase tracking-[0.08em] font-bold text-[#E85D04]">Reward</div>
            <div className="text-[14px] font-semibold text-[#2D2D2D] mt-1">Claim after collecting all stamps: 1 free coffee</div>
          </div>

          <div className="mt-5">
            <button
              className={[
                "w-full h-12 rounded-[10px] font-bold transition-transform active:scale-[0.99]",
                7 < 10 ? "bg-[#E85D04] text-white" : "bg-[#1B998B] text-white",
              ].join(" ")}
            >
              Collect Stamp
            </button>
            <p className="text-[12px] text-[#594137] mt-2">
              GPS check required: only active when you are at the shop.
            </p>
          </div>
        </section>
      </main>

      <UserBottomNav />
    </div>
  );
}
