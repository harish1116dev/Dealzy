import Link from "next/link";
import { UserBottomNav } from "@/components/UserBottomNav";

export default function Page() {
  return (
    <div className="min-h-[100dvh] bg-[#F5F0E8] pb-24">
      <header className="sticky top-0 z-40 bg-[#F5F0E8] border-b border-[#E1BFB2]">
        <div className="h-16 max-w-md mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/map" className="text-[#E85D04] font-bold">
              ←
            </Link>
            <h1 className="text-lg font-bold text-[#0D1B2A]">Notifications</h1>
          </div>
          <button className="text-[#E85D04] font-bold text-sm">Clear All</button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 py-4 space-y-4">
        <article className="rounded-[16px] bg-white p-4 border border-[#E1BFB2] flex gap-4">
          <div className="w-12 h-12 rounded-full bg-[#E85D04]/10 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[#E85D04]" aria-hidden>
              bolt
            </span>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Limited Time</span>
              <span className="text-[13px] text-[#594137] font-medium">45 mins left</span>
            </div>
            <h2 className="text-[16px] font-black text-[#0D1B2A] leading-tight mt-1">Flash Sale! 50% OFF at Sole Society</h2>
            <p className="text-[13px] text-[#594137]/70 mt-2 leading-relaxed">
              Don&apos;t miss out! This exclusive offer ends soon. Tap to redeem your discount now.
            </p>
            <div className="mt-3 flex gap-2">
              <Link href="/deal/d1" className="inline-flex items-center gap-2 bg-[#E85D04] text-white px-3 py-1.5 rounded-[10px] text-xs font-semibold">
                <span className="material-symbols-outlined" aria-hidden>
                  local_offer
                </span>
                Redeem Now
              </Link>
            </div>
          </div>
        </article>

        <article className="rounded-[16px] bg-white p-4 border border-[#E1BFB2] flex gap-4">
          <div className="w-12 h-12 rounded-full bg-[#8B5CF6]/10 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[#8B5CF6]" aria-hidden>
              stars
            </span>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#8B5CF6]">Loyalty Update</span>
              <span className="text-[13px] text-[#594137] font-medium">1h ago</span>
            </div>
            <h2 className="text-[16px] font-black text-[#0D1B2A] leading-tight mt-1">New Stamp! Brews &amp; Beans</h2>
            <p className="text-[13px] text-[#594137]/70 mt-2 leading-relaxed">
              You are now <span className="font-bold text-[#0D1B2A]">8/10 stamps</span>. Only 2 more for a free coffee!
            </p>

            <div className="mt-3 flex gap-1.5">
              {Array.from({ length: 10 }).map((_, i) => (
                <span
                  key={i}
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: i < 8 ? "#8B5CF6" : "transparent",
                    border: i < 8 ? "none" : "1px solid rgba(139,92,246,0.35)",
                  }}
                />
              ))}
            </div>
          </div>
        </article>

        <article className="rounded-[16px] bg-white overflow-hidden border border-[#E1BFB2]">
          <div className="flex">
            <div className="w-24 min-h-[120px] flex-shrink-0 bg-[#F8F3EB]">
              <div className="w-full h-full bg-gradient-to-br from-[#E85D04]/15 to-[#F9A03F]/15" />
            </div>
            <div className="p-4 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#1B998B]">Nearby Deal</span>
                <span className="text-[13px] text-[#594137] font-medium">3h ago</span>
              </div>
              <h2 className="text-[16px] font-black text-[#0D1B2A] leading-tight mt-1">Flat 40% OFF at Tech Haven</h2>
              <p className="text-[13px] text-[#594137]/70 mt-2 leading-relaxed">
                Spotted near your current location! Grab the latest gadgets at half the price.
              </p>
            </div>
          </div>
        </article>

        <article className="rounded-[16px] bg-white p-4 border border-[#E1BFB2] flex gap-4 opacity-80">
          <div className="w-12 h-12 rounded-full bg-[#F8F3EB] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[#594137]" aria-hidden>
              person_check
            </span>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#594137]">Security</span>
              <span className="text-[13px] text-[#594137] font-medium">1d ago</span>
            </div>
            <h2 className="text-[16px] font-black text-[#0D1B2A] leading-tight mt-1">Profile Updated</h2>
            <p className="text-[13px] text-[#594137]/70 mt-2 leading-relaxed">
              Your account profile details were updated successfully. If this wasn&apos;t you, contact support.
            </p>
          </div>
        </article>
      </main>

      <UserBottomNav />
    </div>
  );
}
