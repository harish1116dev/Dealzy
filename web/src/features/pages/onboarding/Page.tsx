"use client";

import { useUser } from "@clerk/nextjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, UserCircle, Store, Building2, Loader2, Phone } from "lucide-react";

export default function OnboardingPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [role, setRole] = useState<"user" | "shop" | "brand">("user");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isLoaded) return <main className="min-h-screen bg-[#070707] flex items-center justify-center"><Loader2 className="w-8 h-8 text-[#FF3E00] animate-spin" /></main>;

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return alert("Please enter your mobile number");
    
    setLoading(true);
    try {
      const { completeOnboardingAction } = await import("@/actions/user");
      await completeOnboardingAction(phone, role);
      
      setLoading(false);
      // Let standard routing logic handle them natively next time they login, but for now we push them
      if (role === "shop") router.push("/dashboard/shop");
      else if (role === "brand") router.push("/dashboard/brand");
      else router.push("/map");
    } catch (err) {
      console.error(err);
      alert("Something went wrong saving your profile.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#070707] text-[#FAFAFA] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#FF3E00]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-lg">
        <div className="text-center mb-8">
           <div className="w-20 h-20 rounded-full bg-[#111] border border-white/10 p-1 mx-auto mb-4 relative">
             <div className="absolute inset-0 rounded-full border-2 border-[#FF3E00] border-t-transparent animate-spin" />
             <img src={user?.imageUrl || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} className="w-full h-full rounded-full object-cover" />
           </div>
           <h1 className="text-3xl font-black text-white tracking-tight mb-2">Complete Profile</h1>
           <p className="text-white/50 text-sm">Hi {user?.firstName || "there"}, just two final steps to enter Dealzy.</p>
        </div>

        <form onSubmit={handleComplete} className="bg-white/5 border border-white/10 rounded-[24px] p-6 shadow-[0_0_40px_rgba(255,62,0,0.1)] backdrop-blur-xl">
          <div className="mb-6">
            <label className="block text-white/70 text-[10px] font-bold uppercase tracking-[0.1em] mb-2">1. Your Mobile Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-black/50 border border-white/10 text-white placeholder-white/30 h-14 rounded-xl focus:ring-2 focus:ring-[#FF3E00]/50 focus:border-[#FF3E00]/50 pl-11 outline-none transition-all"
                required
              />
            </div>
            <p className="text-xs text-white/30 mt-2">Required for security and local deal matching.</p>
          </div>

          <div className="mb-8">
            <label className="block text-white/70 text-[10px] font-bold uppercase tracking-[0.1em] mb-2">2. How will you use Dealzy?</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
               {[
                 { id: "user", label: "Shopper", icon: UserCircle },
                 { id: "shop", label: "Merchant", icon: Store },
                 { id: "brand", label: "Brand HQ", icon: Building2 }
               ].map((r) => (
                 <button
                   key={r.id}
                   type="button"
                   onClick={() => setRole(r.id as any)}
                   className={`h-24 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                     role === r.id 
                     ? "bg-[#FF3E00]/10 border-[#FF3E00] text-[#FF3E00]" 
                     : "bg-black/30 border-white/5 text-white/50 hover:bg-white/5 hover:text-white"
                   }`}
                 >
                    <r.icon className="w-6 h-6" />
                    <span className="text-xs font-bold">{r.label}</span>
                 </button>
               ))}
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading || !phone}
            className="w-full bg-gradient-to-r from-[#FF3E00] to-orange-500 hover:from-orange-500 hover:to-[#FF3E00] h-14 rounded-xl font-bold text-shadow-sm transition-all shadow-[0_0_20px_rgba(255,62,0,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-white"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Enter Dealzy <ArrowRight className="w-5 h-5" /></>}
          </button>
        </form>
      </div>
    </main>
  );
}
