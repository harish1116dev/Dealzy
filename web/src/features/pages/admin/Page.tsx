"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldAlert, Users, Store, Building, Server, Activity, Database, Flame } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#FAFAFA] selection:bg-[#FF3E00] selection:text-white font-sans">
      
      <header className="h-16 border-b border-red-500/10 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="mr-2 text-white/50 hover:text-white transition-colors relative z-50 cursor-pointer pointer-events-auto flex items-center justify-center p-2 rounded-full hover:bg-white/10">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </Link>
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)]">
              <ShieldAlert className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-white/90">Super Admin</div>
            </div>
          </div>
          <div className="flex items-center gap-3 relative z-50 pointer-events-auto">
            <span className="bg-red-500/10 text-red-500 border border-red-500/20 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
               Live System
            </span>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto relative">
        <aside className="w-64 border-r border-white/5 min-h-[calc(100vh-64px)] hidden md:block pt-8 pr-6 shrink-0 sticky top-16">
           <nav className="space-y-2">
             {[
               { name: "System Status", icon: Activity, path: "/admin", active: true },
               { name: "Users & Accounts", icon: Users, path: "/admin/users", active: false },
               { name: "Merchants", icon: Store, path: "/admin/shops", active: false },
               { name: "Enterprise Brands", icon: Building, path: "/admin/brands", active: false },
               { name: "Database Operations", icon: Database, path: "/admin/db", active: false },
             ].map((link) => (
               <Link key={link.name} href={link.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${link.active ? "bg-red-500/10 text-red-400 border border-red-500/20" : "text-white/50 hover:bg-white/5 hover:text-white"}`}>
                  <link.icon className="w-5 h-5" />
                  {link.name}
               </Link>
             ))}
           </nav>
        </aside>

        <main className="flex-1 px-6 py-8 md:pl-10">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
            <div className="mb-8">
              <h1 className="text-4xl font-black tracking-tight text-white mb-2">Dealzy Command Center</h1>
              <p className="text-white/50 max-w-lg">
                Highest clearance operations. Monitor system health, user onboarding rates, and active merchant instances.
              </p>
            </div>

            <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
              {[
                { k: "Total Users", v: "14.2K", icon: Users },
                { k: "Active Shops", v: "842", icon: Store },
                { k: "HQ Brands", v: "12", icon: Building },
                { k: "Live Deals", v: "2.1K", icon: Flame, color: "text-[#FF3E00]" },
                { k: "DB Latency", v: "42ms", icon: Server, color: "text-emerald-400" },
              ].map((metric, i) => (
                <motion.div 
                  initial={{ y: 20, opacity: 0 }} 
                  animate={{ y: 0, opacity: 1 }} 
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  key={metric.k} 
                  className="rounded-[1rem] bg-white/5 border border-white/10 p-5 relative overflow-hidden flex flex-col justify-between"
                >
                  <metric.icon className="w-5 h-5 text-white/20 mb-3 absolute top-4 right-4" />
                  <div className="text-sm text-white/50 font-semibold mb-1">{metric.k}</div>
                  <div className={`text-3xl font-black tracking-tight ${metric.color || "text-white"}`}>{metric.v}</div>
                </motion.div>
              ))}
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 rounded-[2rem] bg-gradient-to-b from-black to-[#111] border border-red-500/20 p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 blur-3xl rounded-full"></div>
                  <h2 className="text-xl font-black tracking-tight text-white mb-6 flex items-center gap-2 relative z-10">
                      <Activity className="w-5 h-5 text-red-500" /> System Alerts Log
                  </h2>
                  
                  <div className="space-y-3 relative z-10">
                     {[
                        { time: "Just now", msg: "Supabase connection latency spike detected in eu-cs1.", type: "warning" },
                        { time: "12 mins ago", msg: "New brand 'Starbucks Local' registration pending approval.", type: "action" },
                        { time: "1 hr ago", msg: "Cloudinary upload webhook failed 3 times for shop_id: 901a.", type: "error" },
                     ].map((log, id) => (
                        <div key={id} className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/5 text-sm">
                           <div className="text-white/40 whitespace-nowrap">{log.time}</div>
                           <div className={`font-medium ${log.type === 'error' ? 'text-red-400' : log.type === 'action' ? 'text-blue-400' : 'text-orange-400'}`}>
                              {log.msg}
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="rounded-[2rem] bg-red-900/10 border border-red-500/20 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-white text-xl mb-2 flex items-center gap-2"><Flame className="w-5 h-5 text-red-500" /> Administrative Actions</h3>
                    <p className="text-white/50 text-sm mb-6">Irreversible destructive commands requiring Super Admin clearance.</p>
                  </div>
                  
                  <div className="space-y-4">
                     <div className="bg-black/50 p-4 rounded-xl border border-white/5">
                        <label className="block text-white/70 text-[10px] font-bold uppercase tracking-[0.1em] mb-2">Pernament User Purge (Dual-Sync)</label>
                        <form action={async (formData) => {
                           const id = formData.get("clerkId") as string;
                           if (!id) return;
                           const { deleteUserAccount } = await import('@/actions/admin');
                           const res = await deleteUserAccount(id);
                           if (res.success) alert("User eradicated from Clerk & Supabase.");
                           else alert("Error: " + res.error);
                        }} className="flex gap-2">
                           <input name="clerkId" placeholder="Clerk user_... ID" className="flex-1 bg-[#111] border border-white/10 text-white placeholder-white/30 h-10 rounded-lg px-3 text-sm focus:ring-1 focus:ring-red-500 outline-none" required />
                           <button type="submit" className="h-10 px-4 rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold text-sm transition-colors">
                              DELETE
                           </button>
                        </form>
                     </div>
                     <button className="h-10 w-full px-4 rounded-xl border border-indigo-500/50 text-indigo-400 font-bold hover:bg-indigo-500/10 transition-colors">
                        Run Diagnostics
                     </button>
                  </div>
               </div>
            </section>

          </motion.div>
        </main>
      </div>
    </div>
  );
}
