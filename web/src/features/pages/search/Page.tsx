"use client";

import Link from "next/link";
import { useState } from "react";
import { UserBottomNav } from "@/components/UserBottomNav";
import { ArrowLeft, Search, X, MapPin, Tag } from "lucide-react";

const CATEGORIES = ["Food", "Fashion", "Electronics", "Grocery", "Pharmacy"];
const FILTER_CHIPS = ["Near me", "City/Area", "Deals"];

const ALL_RESULTS = [
  { id: "s1", name: "Big Bite Burger Co.", cat: "Food", dist: "0.4 km", deals: 2, badge: "#FF3E00" },
  { id: "s2", name: "Tech Haven", cat: "Electronics", dist: "1.2 km", deals: 3, badge: "#3B82F6" },
  { id: "s3", name: "Brews & Beans", cat: "Food", dist: "2.1 km", deals: 1, badge: "#FF3E00" },
  { id: "s4", name: "Sole Society", cat: "Fashion", dist: "3.0 km", deals: 2, badge: "#10B981" },
  { id: "s5", name: "MedPlus", cat: "Pharmacy", dist: "0.8 km", deals: 1, badge: "#8B5CF6" },
  { id: "s6", name: "FreshMart", cat: "Grocery", dist: "1.5 km", deals: 4, badge: "#F59E0B" },
];

export default function Page() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Near me");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [distance, setDistance] = useState(5);

  const filteredResults = ALL_RESULTS.filter((shop) => {
    const matchesQuery = query === "" || 
      shop.name.toLowerCase().includes(query.toLowerCase()) || 
      shop.cat.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = !activeCategory || shop.cat === activeCategory;
    const shopDist = parseFloat(shop.dist);
    const matchesDistance = shopDist <= distance;
    return matchesQuery && matchesCategory && matchesDistance;
  });

  const handleReset = () => {
    setQuery("");
    setActiveFilter("Near me");
    setActiveCategory(null);
    setDistance(5);
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white pb-24">
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="h-16 max-w-md mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/map" className="text-[#FF3E00] font-bold">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-lg font-bold text-white">Search</h1>
          </div>
          <button 
            onClick={handleReset} 
            className="text-[#FF3E00] font-bold text-sm hover:text-orange-300 transition-colors"
          >
            Reset
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 pt-4 space-y-4">
        <section className="rounded-2xl bg-white/5 border border-white/10 p-4">
          <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#FF3E00] mb-2">Find nearby</div>
          
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              className="w-full h-12 rounded-xl border border-white/10 bg-black/50 px-4 pl-11 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#FF3E00]/50 focus:border-[#FF3E00]/50 transition-all"
              placeholder="Search: 'biryani', 'pharmacy', or 'Anna Nagar'"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                onClick={() => setQuery("")}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Chips */}
          <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
            {FILTER_CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => setActiveFilter(chip)}
                className={`h-9 px-4 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                  activeFilter === chip 
                    ? "bg-[#FF3E00] text-white border-[#FF3E00]" 
                    : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
                }`}
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Distance Slider */}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-[12px] font-semibold text-white/60">Distance</div>
            <div className="text-[12px] font-bold text-[#FF3E00]">{distance} km</div>
          </div>
          <input 
            type="range" 
            min={1} 
            max={10} 
            value={distance} 
            onChange={(e) => setDistance(Number(e.target.value))} 
            className="w-full accent-[#FF3E00] mt-1" 
          />

          {/* Category Chips */}
          <div className="mt-4">
            <div className="text-[12px] font-semibold text-white/60 mb-2">Categories</div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCategory(activeCategory === c ? null : c)}
                  className={`h-9 px-4 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                    activeCategory === c 
                      ? "bg-[#FF3E00]/10 text-[#FF3E00] border-[#FF3E00]" 
                      : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="rounded-2xl bg-white/5 border border-white/10 p-4">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#FF3E00]">Results</div>
              <h2 className="text-xl font-black tracking-tight text-white">
                {query ? `Results for "${query}"` : "Top matches near you"}
              </h2>
            </div>
            <div className="text-[12px] font-bold text-white/40">{filteredResults.length} found</div>
          </div>

          {filteredResults.length === 0 ? (
            <div className="text-center py-8 text-white/40">
              <div className="text-3xl mb-2">🔍</div>
              <div className="text-sm font-medium">No shops found matching your criteria</div>
              <button 
                className="mt-3 text-[#FF3E00] text-sm font-bold" 
                onClick={handleReset}
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredResults.map((s) => (
                <article key={s.id} className="rounded-2xl border border-white/10 p-4 hover:border-white/20 transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.badge }} aria-hidden />
                        <div className="text-[12px] uppercase tracking-[0.08em] font-bold text-white/50">{s.cat}</div>
                      </div>
                      <div className="text-lg font-bold mt-1 text-white">{s.name}</div>
                      <div className="text-[12px] text-white/40 mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {s.dist} away
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-bold text-[#FF3E00] flex items-center gap-1">
                        <Tag className="w-3 h-3" /> {s.deals} deals
                      </div>
                      <Link 
                        href={`/shop/${s.id}`} 
                        className="mt-2 inline-flex h-10 px-4 rounded-xl bg-[#FF3E00] text-white font-bold items-center text-sm hover:bg-orange-600 transition-colors"
                      >
                        Open
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <UserBottomNav />
    </div>
  );
}
