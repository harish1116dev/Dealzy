"use client";

import Link from "next/link";
import Image from "next/image";
import { UserBottomNav } from "@/components/UserBottomNav";
import { ArrowLeft, Sparkles, MoreVertical, Copy } from "lucide-react";
import { useState } from "react";

export default function Page() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    }).catch(() => {
      // Clipboard API not available
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    });
  };

  const redemptions = [
    {
      status: "Confirmed",
      badgeTone: "confirmed",
      shop: "Big Bite Burger Co.",
      deal: "BOGO on McSpicy Specials",
      date: "Oct 24, 2023 • 08:14 PM",
      code: "DLZ-4829",
      dealId: "d1",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEtcPyuxRCKxzbfNBbZVmTv6TMRLycbUzqq5SdDLl4khYcy_Ac2SUNWR21OekVwZjISy8pRvff25kIaQJMfT1fpmwrxEMOmm0gjKpWrmQxyDLMef4gdSbsEqXz0dqhNYf9BiS1mxK6TxrtirsUpVAk0tHC2GxmfFNwssnrAK74BQS-DB8ONyIHJyRdkpGW2MOCWMjFT9VSAZl5sy3uDzONCersVV0myeX0rDhWsipDk08b4-9WcO9G8jf9NGS68maxhkT9cOacZJg",
    },
    {
      status: "Pending",
      badgeTone: "pending",
      shop: "Trendsetters Hub",
      deal: "Flat 40% OFF - New Arrivals",
      date: "Oct 23, 2023 • 11:45 AM",
      code: "DLZ-9210",
      dealId: "d2",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiR7J2BpyzQWVF0xCmyWZfIRYqxbFEtOaMmem7TUeF97SQ5rx8qtLDXnBGS3LimLKBz2u2q7TmqMtidV6L5fNeB3LqbaY2gLX3yI0aV7w39nmFEgAlPNPBYvVWayEaiKs4cEGb-DeLkuWB7CUJMTWDSYt8A6z2sng92X6wkYE47lCQs85sAYOYx2VrS11ERoN9Qngedhc49ia45h4qgn-ZSCF_bEb9cH4dzIYhRDClol4Po6N7KlHWoWJnrhAlvOrTDRAVNf-fInw",
    },
  ];

  return (
    <div className="min-h-[100dvh] bg-[#070707] text-white pb-24">
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="h-16 max-w-md mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/map" className="text-[#FF3E00] font-bold">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-lg font-bold text-white">My Redemptions</h1>
          </div>
          <button className="text-white/50 hover:text-white transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 py-4">
        {/* Savings Summary */}
        <section className="bg-gradient-to-br from-[#0D1B2A] to-[#1a2d42] rounded-2xl p-6 relative overflow-hidden mb-6 border border-white/5">
          <div className="relative z-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF3E00] mb-1">Total Savings</p>
            <div className="text-white text-3xl font-black tabular-nums">₹12,450</div>
            <div className="mt-3 inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#FF3E00]" />
              <span className="text-white/80 text-xs font-medium">Top 5% of Curators</span>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-[#FF3E00]/20 rounded-full blur-3xl" />
        </section>

        {/* Redemption History */}
        <section className="space-y-4">
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.15em] font-bold text-white/40">Recent Activity</h2>
          </div>

          {redemptions.map((r) => (
            <article
              key={r.code}
              className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col gap-4 hover:border-white/20 transition-all"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex gap-4 items-center">
                  <Image
                    alt={`${r.shop} logo`}
                    className="w-14 h-14 rounded-xl object-cover border border-white/10"
                    src={r.img}
                    width={56}
                    height={56}
                  />
                  <div>
                    <h3 className="text-base font-black text-white">{r.shop}</h3>
                    <p className="text-sm text-white/50 mt-1">{r.deal}</p>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider flex-shrink-0 ${
                    r.badgeTone === "confirmed" 
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                      : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  }`}
                >
                  {r.status}
                </span>
              </div>

              <div className="flex justify-between items-end border-t border-white/5 pt-4">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-white/30">Date & Time</p>
                  <p className="text-xs font-medium text-white/60">{r.date}</p>
                </div>
                <button 
                  onClick={() => copyCode(r.code)}
                  className="bg-white/5 px-3 py-2 rounded-lg text-center border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <p className="text-[9px] uppercase tracking-widest font-bold text-white/30 mb-0.5">Code</p>
                  <p className="text-sm font-black text-[#FF3E00] tracking-wider flex items-center gap-1.5">
                    {r.code}
                    <Copy className="w-3 h-3 text-white/30 group-hover:text-[#FF3E00] transition-colors" />
                  </p>
                  {copiedCode === r.code && (
                    <span className="text-[9px] text-emerald-400 font-bold">Copied!</span>
                  )}
                </button>
              </div>

              <div className="mt-1">
                <Link
                  href={`/deal/${r.dealId}`}
                  className="inline-flex h-10 px-4 rounded-xl bg-[#FF3E00] text-white font-bold items-center justify-center text-sm hover:bg-orange-600 transition-colors"
                >
                  View deal
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>

      <UserBottomNav />
    </div>
  );
}
