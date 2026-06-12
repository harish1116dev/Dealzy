"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Tags, BarChart3, Settings, MapPin, GitBranch, ArrowUpRight } from "lucide-react";

export default function BrandDashboard() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#FAFAFA] selection:bg-[#FF3E00] selection:text-white font-sans">
      
      {/* Brand Top Navigation Bar */}
      <header className="h-16 border-b border-white/5 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="mr-2 text-white/50 hover:text-white transition-colors relative z-50 cursor-pointer pointer-events-auto flex items-center justify-center p-2 rounded-full hover:bg-white/10">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </Link>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-[#9900FF] flex items-center justify-center shadow-[0_0_15px_rgba(153,0,255,0.4)]">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-white/90">HQ Enterprise</div>
            </div>
          </div>
          <div className="flex items-center gap-3 relative z-50 pointer-events-auto">
            <Link
              href="/dashboard/brand/deals/new"
              className="h-10 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-[#9900FF] hover:from-[#9900FF] hover:to-indigo-500 text-white font-bold inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <Tags className="w-4 h-4" /> Broadcast Deal
            </Link>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto relative">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-white/5 min-h-[calc(100vh-64px)] hidden md:block pt-8 pr-6 shrink-0 sticky top-16">
           <nav className="space-y-2">
             {[
               { name: "Global Overview", icon: BarChart3, path: "/dashboard/brand", active: true },
               { name: "Branch Management", icon: GitBranch, path: "/dashboard/brand/branches", active: false },
               { name: "Network Deals", icon: Tags, path: "/dashboard/brand/deals", active: false },
               { name: "Analytics Hub", icon: BarChart3, path: "/dashboard/brand/analytics", active: false },
               { name: "Settings", icon: Settings, path: "/dashboard/brand/settings", active: false },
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
                <h1 className="text-4xl font-black tracking-tight text-white mb-2">Network Control</h1>
                <p className="text-white/50 max-w-lg">
                  Oversee all 42 branches nationally. Broadcast deals instantly across cities.
                </p>
              </div>
            </div>

            {/* Metrics Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {[
                { k: "Total Network Views", v: "142.5K", d: "+34%", color: "text-indigo-400" },
                { k: "Active HQ Deals", v: "4", d: "+1", color: "text-[#9900FF]" },
                { k: "Total Conversions", v: "8,204", d: "+12%", color: "text-emerald-400" },
                { k: "Branch Health", v: "98%", d: "Optimal", color: "text-white" },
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
                     {metric.d} this month
                  </div>
                </motion.div>
              ))}
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               {/* Live Network Deals */}
               <div className="rounded-[2rem] bg-gradient-to-br from-white/[0.02] to-white/[0.05] border border-white/5 p-6 md:p-8 relative">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-black tracking-tight text-white mb-1">Live HQ Deals</h2>
                      <p className="text-sm text-white/50">Broadcasting to your franchise network.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      { id: 1, title: "Summer National Discount", scope: "Brand-wide (42 branches)", status: "Active" },
                      { id: 2, title: "Chennai Region Offer", scope: "City-wide (14 branches)", status: "Active" }
                    ].map((d, idx) => (
                      <motion.article 
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 + (idx * 0.1) }}
                        key={d.id} 
                        className="rounded-2xl border border-white/10 p-5 bg-black/40 hover:bg-white/5 transition-colors group"
                      >
                         <div className="flex justify-between items-start">
                            <div>
                               <div className="font-bold text-lg text-white mb-1">{d.title}</div>
                               <div className="text-sm text-[#9900FF] font-semibold">{d.scope}</div>
                            </div>
                            <span className="text-xs font-bold uppercase tracking-wider rounded-lg px-3 py-1.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                              {d.status}
                            </span>
                         </div>
                      </motion.article>
                    ))}
                  </div>
                </div>

                {/* Branch Matrix Map */}
                <div className="rounded-[2rem] bg-black border border-white/10 p-6 overflow-hidden relative">
                   <div className="absolute inset-0 bg-[#00D4FF]/5 blur-[100px] z-0"></div>
                   <div className="relative z-10 flex flex-col h-full">
                      <h2 className="text-2xl font-black tracking-tight text-white mb-6">Branch Matrix Hub</h2>
                      
                      <div className="flex-1 w-full rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col justify-center items-center">
                         <MapPin className="w-12 h-12 text-[#9900FF] mb-4 opacity-50" />
                         <span className="text-white/40 text-center max-w-xs font-medium">
                            Live map overview disabled in quick-view. Check the Analytics Hub to see regional heatmaps.
                         </span>
                         <Link href="/dashboard/brand/branches" className="mt-6 flex items-center gap-2 text-[#00D4FF] hover:text-white transition-colors text-sm font-bold">
                            View 42 Branches <ArrowUpRight className="w-4 h-4" />
                         </Link>
                      </div>
                   </div>
                </div>
            </section>

          </motion.div>
        </main>
      </div>
    </div>
  );
}
