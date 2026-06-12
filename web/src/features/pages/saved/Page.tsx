"use client";

import Link from "next/link";
import { useState } from "react";
import { UserBottomNav } from "@/components/UserBottomNav";
import { ArrowLeft, X, Clock, BookmarkX } from "lucide-react";

interface SavedDeal {
  dealId: string;
  title: string;
  shop: string;
  timer: string;
  tone: "active" | "expired";
}

const INITIAL_DEALS: SavedDeal[] = [
  {
    title: "Flat 40% Off on Sneakers",
    shop: "Sole Society",
    timer: "Ends in 2 days",
    tone: "active",
    dealId: "d1",
  },
  {
    title: "₹5,000 Instant Cashback",
    shop: "Tech Haven",
    timer: "Ends tomorrow",
    tone: "active",
    dealId: "d2",
  },
  {
    title: "Buy 1 Get 1 Coffee",
    shop: "Brews & Beans",
    timer: "Expired",
    tone: "expired",
    dealId: "d3",
  },
];

export default function Page() {
  const [deals, setDeals] = useState(INITIAL_DEALS);
  const [removedMessage, setRemovedMessage] = useState<string | null>(null);

  const activeDeals = deals.filter(d => d.tone === "active");
  const expiredDeals = deals.filter(d => d.tone === "expired");

  const removeDeal = (dealId: string) => {
    const deal = deals.find(d => d.dealId === dealId);
    setDeals(prev => prev.filter(d => d.dealId !== dealId));
    setRemovedMessage(`"${deal?.title}" removed`);
    setTimeout(() => setRemovedMessage(null), 3000);
  };

  const clearAllActive = () => {
    if (activeDeals.length === 0) return;
    const confirmed = confirm("Remove all saved deals? This cannot be undone.");
    if (confirmed) {
      setDeals(prev => prev.filter(d => d.tone !== "active"));
      setRemovedMessage("All active deals cleared");
      setTimeout(() => setRemovedMessage(null), 3000);
    }
  };

  const clearExpired = () => {
    setDeals(prev => prev.filter(d => d.tone !== "expired"));
    setRemovedMessage("Expired deals cleared");
    setTimeout(() => setRemovedMessage(null), 3000);
  };

  return (
    <div className="min-h-[100dvh] bg-[#070707] text-white pb-24">
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="h-16 max-w-md mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/map" className="text-[#FF3E00] font-bold">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-lg font-bold text-white">Saved Deals</h1>
          </div>
          <button 
            onClick={clearAllActive} 
            className="text-[#FF3E00] font-bold text-sm hover:text-orange-300 transition-colors"
          >
            Clear
          </button>
        </div>
      </header>

      {/* Toast notification */}
      {removedMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-white/10 backdrop-blur-xl border border-white/10 text-white/80 px-4 py-2 rounded-xl text-sm font-medium shadow-lg animate-pulse">
          {removedMessage}
        </div>
      )}

      <main className="max-w-2xl mx-auto px-6 pt-6">
        <section className="mb-8 relative">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF3E00] mb-2 block">
            Curation
          </span>
          <h2 className="text-3xl font-black tracking-tight leading-none text-white">
            Your Curated <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF3E00] to-orange-400 italic">Opportunities</span>
          </h2>
        </section>

        {deals.length === 0 ? (
          <div className="text-center py-16">
            <BookmarkX className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <div className="text-white/40 font-medium">No saved deals yet</div>
            <Link href="/map" className="mt-3 inline-block text-[#FF3E00] text-sm font-bold">
              Explore deals nearby →
            </Link>
          </div>
        ) : (
          <section className="space-y-6">
            {/* Active Deals */}
            {activeDeals.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/40">Active</h3>
                  <span className="text-[11px] font-bold text-[#FF3E00]">{activeDeals.length} saved</span>
                </div>

                {activeDeals.map((d) => (
                  <article
                    key={d.dealId}
                    className="rounded-2xl bg-white/5 p-5 border border-white/10 flex flex-col gap-4 relative hover:border-white/20 transition-all"
                  >
                    <button 
                      className="absolute right-3 top-3 text-white/30 hover:text-red-400 transition-colors" 
                      aria-label="Remove saved deal"
                      onClick={() => removeDeal(d.dealId)}
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="flex items-start justify-between gap-4 pt-1">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-white/5 border-2 border-white/10">
                          <div className="w-full h-full bg-gradient-to-br from-[#FF3E00]/20 to-orange-400/20" />
                        </div>
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.08em] font-bold text-white/50">{d.shop}</p>
                          <h3 className="text-lg font-black leading-tight text-white">{d.title}</h3>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full">
                        <Clock className="w-3 h-3 text-[#FF3E00]" />
                        <span className="text-[12px] font-medium text-white/60">{d.timer}</span>
                      </div>
                      <Link 
                        href={`/deal/${d.dealId}`} 
                        className="bg-[#FF3E00] text-white px-6 py-2.5 rounded-xl font-black text-sm inline-flex items-center justify-center hover:bg-orange-600 transition-colors"
                      >
                        Redeem Now
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Expired Deals */}
            {expiredDeals.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/40">Expired</h3>
                  <button 
                    className="text-[11px] font-bold text-red-400 hover:text-red-300 transition-colors"
                    onClick={clearExpired}
                  >
                    Clear expired
                  </button>
                </div>

                {expiredDeals.map((d) => (
                  <article key={d.dealId} className="rounded-2xl bg-white/5 p-5 border border-white/10 opacity-60">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-white/5 border-2 border-white/10">
                          <div className="w-full h-full bg-gradient-to-br from-white/5 to-white/10" />
                        </div>
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.08em] font-bold text-white/40">{d.shop}</p>
                          <h3 className="text-lg font-black leading-tight text-white/60">{d.title}</h3>
                        </div>
                      </div>
                      <button 
                        className="text-white/30 hover:text-red-400 transition-colors" 
                        aria-label="Remove expired deal"
                        onClick={() => removeDeal(d.dealId)}
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-end">
                      <button className="h-10 px-4 rounded-xl border border-white/10 text-white/30 font-bold cursor-not-allowed" disabled>
                        Expired
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <UserBottomNav />
    </div>
  );
}
