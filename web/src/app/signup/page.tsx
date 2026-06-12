"use client";

import Link from "next/link";
import { ArrowLeft, UserCircle, Store, Building2 } from "lucide-react";

export default function SignupOptionsPage() {
  return (
    <main className="min-h-screen bg-[#070707] text-[#FAFAFA] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#FF3E00]/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#9900FF]/10 blur-[120px]" />
      </div>

      <div className="absolute top-6 left-6 z-50 pointer-events-auto">
         <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer p-2 rounded-xl hover:bg-white/5">
            <ArrowLeft className="w-4 h-4" /> Back to Home
         </Link>
      </div>

      <div className="relative z-10 w-full max-w-lg">
        <div className="text-center mb-8">
           <div className="w-20 h-20 rounded-full bg-[#111] border border-white/10 p-1 mx-auto mb-4 relative flex items-center justify-center">
             <div className="absolute inset-0 rounded-full border-2 border-[#FF3E00] border-t-transparent animate-spin" />
             <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
               <span className="text-[#FF3E00] font-black text-xs">JOIN</span>
             </div>
           </div>
           <h1 className="text-3xl font-black text-white tracking-tight mb-2">How will you use Dealzy?</h1>
           <p className="text-white/50 text-sm">Select your account type to proceed.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[24px] p-6 shadow-[0_0_40px_rgba(255,62,0,0.1)] backdrop-blur-xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
             <Link href="/signup/user" className="group">
               <div className="h-32 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all bg-black/30 border-white/5 text-white/50 group-hover:bg-[#FF3E00]/10 group-hover:border-[#FF3E00] group-hover:text-[#FF3E00]">
                  <UserCircle className="w-8 h-8 transition-transform group-hover:scale-110" />
                  <span className="text-xs font-bold uppercase tracking-widest mt-2">Shopper</span>
               </div>
             </Link>
             
             <Link href="/signup/shop" className="group">
               <div className="h-32 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all bg-black/30 border-white/5 text-white/50 group-hover:bg-[#FF3E00]/10 group-hover:border-[#FF3E00] group-hover:text-[#FF3E00]">
                  <Store className="w-8 h-8 transition-transform group-hover:scale-110" />
                  <span className="text-xs font-bold uppercase tracking-widest mt-2">Merchant</span>
               </div>
             </Link>

             <Link href="/signup/brand" className="group">
               <div className="h-32 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all bg-black/30 border-white/5 text-white/50 group-hover:bg-[#FF3E00]/10 group-hover:border-[#FF3E00] group-hover:text-[#FF3E00]">
                  <Building2 className="w-8 h-8 transition-transform group-hover:scale-110" />
                  <span className="text-xs font-bold uppercase tracking-widest mt-2">Brand HQ</span>
               </div>
             </Link>
          </div>
          <div className="mt-8 text-center text-xs text-white/30">
            Already have an account? <Link href="/login" className="text-[#FF3E00] hover:text-orange-400 font-bold ml-1">Log in here.</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
