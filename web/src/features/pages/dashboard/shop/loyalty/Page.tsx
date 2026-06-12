 "use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export default function Page() {
  const [stampsRequired, setStampsRequired] = useState<number>(10);
  const [stampsCollected, setStampsCollected] = useState<number>(7);
  const [rewardText, setRewardText] = useState<string>("1 free coffee");
  const [expiryDays, setExpiryDays] = useState<number>(180);

  const progressPct = useMemo(() => {
    if (stampsRequired <= 0) return 0;
    return Math.min(100, Math.round((stampsCollected / stampsRequired) * 100));
  }, [stampsCollected, stampsRequired]);

  return (
    <div className="min-h-screen bg-[#F5F0E8] pb-12">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/shop" className="text-[#E85D04] font-bold">
              ←
            </Link>
            <div>
              <div className="font-black text-[#E85D04]">Loyalty Manager</div>
              <div className="text-[13px] text-[#594137]">Configure stamps, rewards, and redemptions</div>
            </div>
          </div>
          <button className="h-10 px-4 rounded-[10px] border border-[#E1BFB2] bg-white font-bold">View redemptions</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6">
          <section className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Stamp card settings</div>
                <h1 className="text-xl font-black tracking-tight mt-2">Create and manage loyalty program</h1>
              </div>
              <div className="text-right">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#594137]/60">Preview</div>
                <div className="text-2xl font-black text-[#E85D04]">{progressPct}%</div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Stamps required</div>
                <input
                  className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                  type="number"
                  min={5}
                  max={30}
                  value={stampsRequired}
                  onChange={(e) => setStampsRequired(Number(e.target.value))}
                />
              </label>

              <label className="block">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Reward description</div>
                <input
                  className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                  value={rewardText}
                  onChange={(e) => setRewardText(e.target.value)}
                  placeholder="e.g. 1 free coffee"
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Expiry (days)</div>
                  <input
                    className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                    type="number"
                    min={30}
                    max={365}
                    value={expiryDays}
                    onChange={(e) => setExpiryDays(Number(e.target.value))}
                  />
                </label>
                <label className="block">
                  <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-2">Collected (preview)</div>
                  <input
                    className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white"
                    type="number"
                    min={0}
                    max={stampsRequired}
                    value={stampsCollected}
                    onChange={(e) => setStampsCollected(Number(e.target.value))}
                  />
                </label>
              </div>
            </div>

            <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Active program</div>
                  <div className="text-[13px] text-[#594137] mt-1">Only active cards can claim rewards</div>
                </div>
                <input type="checkbox" defaultChecked className="h-5 w-5 accent-[#E85D04]" />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button className="h-12 px-5 rounded-[10px] bg-[#E85D04] text-white font-bold flex-1">Save</button>
              <button className="h-12 px-5 rounded-[10px] border border-[#E1BFB2] bg-white font-bold">Pause</button>
            </div>
          </section>

          <aside className="rounded-[24px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Stamp preview</div>
                <h2 className="text-xl font-black tracking-tight mt-2">How customers will see it</h2>
              </div>
              <div className="text-right">
                <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#594137]/60">Expiry</div>
                <div className="text-[#E85D04] font-black mt-1">{expiryDays} days</div>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#F8F3EB] border border-[#E1BFB2] p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl font-black text-[#0D1B2A]">
                  {stampsCollected} of {stampsRequired} stamps
                </div>
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">
                  {progressPct}% complete
                </div>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {Array.from({ length: stampsRequired }).map((_, i) => {
                  const filled = i < stampsCollected;
                  return (
                    <div
                      key={i}
                      className={[
                        "aspect-square rounded-full flex items-center justify-center",
                        filled ? "bg-[#E85D04] text-white" : "border border-dashed border-[#D0CBB8] bg-white",
                      ].join(" ")}
                    >
                      {filled ? (
                        <span className="material-symbols-outlined stamp-check" aria-hidden>
                          check
                        </span>
                      ) : (
                        <span className="text-xs font-black text-[#D0CBB8]">{i + 1}</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-[16px] bg-white border border-[#E1BFB2] p-4">
                <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Reward</div>
                <div className="text-[15px] font-black text-[#0D1B2A] mt-1">{rewardText}</div>
                <div className="text-[13px] text-[#594137] mt-2">
                  When stamps complete, generate a redemption code for the customer to show at checkout.
                </div>
              </div>
            </div>

            <div className="rounded-[20px] border border-[#E1BFB2] p-5">
              <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04] mb-3">Customers collecting stamps</div>
              <div className="space-y-3">
                {[
                  ["Priya N.", "6/10", "Responds in 2h"],
                  ["Karthik R.", "3/10", "No visit yet"],
                  ["Meena S.", "9/10", "Ready to claim soon"],
                ].map(([name, prog, note]) => (
                  <div key={name} className="flex items-center justify-between gap-4">
                    <div>
                      <div className="font-black">{name}</div>
                      <div className="text-[13px] text-[#594137] mt-1">{note}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#594137]/60">Progress</div>
                      <div className="text-[#E85D04] font-black mt-1">{prog}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
