"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Store, Tag, BarChart3, Settings, MapPin, Percent, Upload, Plus } from "lucide-react";

const quickDeals = [
  { id: "d1", title: "BOGO on McSpicy Specials", type: "Flash Sale", status: "Active", ends: "Ends in 05:12:33" },
  { id: "d2", title: "Flat 20% Combo Offer", type: "Discount", status: "Active", ends: "Apr 5 - Apr 12" },
  { id: "d3", title: "Coffee Stamp Reward", type: "Loyalty", status: "Paused", ends: "No live promos" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#FAFAFA] selection:bg-[#FF3E00] selection:text-white font-sans">
      
      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-white/5 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="mr-2 text-white/50 hover:text-white transition-colors relative z-50 cursor-pointer pointer-events-auto flex items-center justify-center p-2 rounded-full hover:bg-white/10">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </Link>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF3E00] to-orange-500 flex items-center justify-center">
              <Store className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-white/90">Merchant Hub</div>
            </div>
          </div>
          <div className="flex items-center gap-3 relative z-50 pointer-events-auto">
            <Link
              href="/dashboard/shop/deals/new"
              className="h-10 px-4 rounded-xl bg-gradient-to-r from-[#FF3E00] to-orange-500 hover:from-orange-500 hover:to-[#FF3E00] text-white font-bold inline-flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(255,62,0,0.3)] cursor-pointer"
            >
              <Tag className="w-4 h-4" /> Add Deal
            </Link>
            <Link
              href="/dashboard/shop/products/new"
              className="h-10 px-4 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 font-bold text-white transition-all inline-flex items-center gap-2 cursor-pointer hidden sm:inline-flex"
            >
              <Plus className="w-4 h-4" /> Add Product
            </Link>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto relative">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-white/5 min-h-[calc(100vh-64px)] hidden md:block pt-8 pr-6 shrink-0 sticky top-16">
           <nav className="space-y-2">
             {[
               { name: "Overview", icon: BarChart3, path: "/dashboard/shop", active: true },
               { name: "Products & Catalog", icon: Store, path: "/dashboard/shop/products", active: false },
               { name: "Active Deals", icon: Tag, path: "/dashboard/shop/deals", active: false },
               { name: "Loyalty Programs", icon: Percent, path: "/dashboard/shop/loyalty", active: false },
               { name: "Location & GPS", icon: MapPin, path: "/dashboard/shop/settings#location", active: false },
               { name: "Settings", icon: Settings, path: "/dashboard/shop/settings", active: false },
             ].map((link) => (
               <Link key={link.name} href={link.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${link.active ? "bg-white/10 text-white border border-white/5 shadow-inner" : "text-white/50 hover:bg-white/5 hover:text-white"}`}>
                  <link.icon className="w-5 h-5" />
                  {link.name}
               </Link>
             ))}
           </nav>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 px-6 py-8 md:pl-10">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h1 className="text-4xl font-black tracking-tight text-white mb-2">Shop Overview</h1>
                <p className="text-white/50 max-w-lg">
                  Track impressions, real-time map radar clicks, and flash deal redemptions.
                </p>
              </div>
            </div>

            {/* Metrics Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {[
                { k: "Radar Impressions", v: "4,902", d: "+22%", color: "text-[#00D4FF]" },
                { k: "Map Pin Clicks", v: "841", d: "+14%", color: "text-[#FF3E00]" },
                { k: "Flash Redemptions", v: "112", d: "+8%", color: "text-emerald-400" },
                { k: "Active Deals", v: "3", d: "Healthy", color: "text-white" },
              ].map((metric, i) => (
                <motion.div 
                  initial={{ y: 20, opacity: 0 }} 
                  animate={{ y: 0, opacity: 1 }} 
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  key={metric.k} 
                  className="rounded-[1.5rem] bg-white/5 border border-white/10 p-6 relative overflow-hidden group hover:border-white/20 transition-colors"
                >
                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
                  <div className="text-sm text-white/50 font-medium mb-2">{metric.k}</div>
                  <div className={`text-4xl font-extrabold tracking-tight ${metric.color} mb-2`}>{metric.v}</div>
                  <div className="text-sm text-white/40 font-medium inline-flex items-center gap-1">
                     <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                     {metric.d} this week
                  </div>
                </motion.div>
              ))}
            </section>

            {/* Main Sections */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                
                {/* Live Campaigns */}
                <div className="rounded-[2rem] bg-white/[0.02] border border-white/5 p-6 md:p-8 relative">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-black tracking-tight text-white mb-1">Live campaigns</h2>
                      <p className="text-sm text-white/50">Your deals currently beaming to local users.</p>
                    </div>
                    <Link href="/dashboard/shop/deals" className="h-10 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 font-bold text-white text-sm inline-flex items-center transition-all">
                      View all
                    </Link>
                  </div>

                  <div className="space-y-4">
                    {quickDeals.map((d, idx) => (
                      <motion.article 
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 + (idx * 0.1) }}
                        key={d.id} 
                        className="rounded-2xl border border-white/10 p-5 bg-black/40 hover:bg-white/5 transition-colors group"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <div className="font-bold text-lg text-white mb-1 group-hover:text-[#FF3E00] transition-colors">{d.title}</div>
                            <div className="text-sm text-white/50 font-medium">
                              <span className="text-white/80">{d.type}</span> · {d.ends}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-xs font-bold uppercase tracking-wider rounded-lg px-3 py-1.5 ${
                                d.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                              }`}
                            >
                              {d.status}
                            </span>
                            <Link
                              href={`/dashboard/shop/deals/${d.id}/edit`}
                              className="h-9 px-4 rounded-xl border border-white/20 text-sm font-semibold inline-flex items-center justify-center hover:bg-white/10 hover:text-white transition-all"
                            >
                              Edit
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>

              </div>

              {/* Sidebar Modules */}
              <aside className="space-y-8">
                
                {/* Tasks Module */}
                <div className="rounded-[2rem] bg-gradient-to-b from-[#111] to-black border border-white/10 p-6">
                  <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#FF3E00] mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF3E00] animate-pulse"></span> Action Required
                  </div>
                  <h2 className="text-xl font-black tracking-tight text-white mb-6">Shop Health</h2>
                  
                  <div className="space-y-4">
                    {[
                      { icon: MapPin, title: "GPS accuracy check", desc: "Last signal was ~58m. Request a re-pin for better radar visibility." },
                      { icon: Upload, title: "Missing Product Images", desc: "4 products in your catalog are missing thumbnail photos." },
                    ].map((t, i) => (
                      <div key={i} className="rounded-xl border border-white/5 p-4 bg-white/5 flex items-start gap-4 hover:border-white/20 transition-all cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-[#FF3E00]/10 flex items-center justify-center shrink-0">
                          <t.icon className="w-5 h-5 text-[#FF3E00]" />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-white">{t.title}</div>
                          <div className="text-xs text-white/50 mt-1 leading-relaxed">{t.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Account / Subscription Mod */}
                <div className="rounded-[2rem] bg-gradient-to-tr from-indigo-900/50 to-[#9900FF]/20 border border-[#9900FF]/30 p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#9900FF]/30 blur-3xl rounded-full"></div>
                  <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#00D4FF] mb-2 relative z-10">Pro Network</div>
                  <div className="text-2xl font-black text-white relative z-10">Individual Plan</div>
                  <div className="text-sm text-white/60 mt-1 relative z-10">Renews on Apr 20, 2026</div>
                  <div className="mt-6 flex flex-col gap-3 relative z-10">
                    <Link
                      href="/dashboard/shop/billing"
                      className="h-10 w-full rounded-xl bg-white text-black hover:bg-gray-200 font-bold inline-flex items-center justify-center transition-colors"
                    >
                      Upgrade Plan
                    </Link>
                  </div>
                </div>

              </aside>
            </section>

          </motion.div>
        </main>
      </div>
    </div>
  );
}
