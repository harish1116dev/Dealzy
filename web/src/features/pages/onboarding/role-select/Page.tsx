"use client";

import { useUser, useAuth } from "@clerk/nextjs";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, UserCircle, Store, Building2, Loader2 } from "lucide-react";

export default function RoleSelectPage() {
  const { isLoaded: isUserLoaded } = useUser();
  const { isLoaded: isAuthLoaded, isSignedIn } = useAuth();
  const router = useRouter();
  const [role, setRole] = useState<"user" | "shop" | "brand">("user");
  const [loading, setLoading] = useState(false);
  const [stuckTooLong, setStuckTooLong] = useState(false);

  // If Clerk hasn't loaded within 4 seconds after a redirect chain,
  // force a hard reload so Clerk re-initializes with the correct session cookie
  useEffect(() => {
    if (isUserLoaded) return; // Already loaded, no need for timeout

    const timer = setTimeout(() => {
      setStuckTooLong(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, [isUserLoaded]);

  // When stuck too long, do a hard reload to force Clerk to re-init
  useEffect(() => {
    if (stuckTooLong && !isUserLoaded) {
      window.location.reload();
    }
  }, [stuckTooLong, isUserLoaded]);

  // If auth loaded but user not signed in, redirect to login
  useEffect(() => {
    if (isAuthLoaded && !isSignedIn) {
      router.replace("/login");
    }
  }, [isAuthLoaded, isSignedIn, router]);

  if (!isUserLoaded) {
    return (
      <main className="min-h-screen bg-[#070707] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-8 h-8 text-[#FF3E00] animate-spin" />
        <p className="text-white/40 text-sm font-medium animate-pulse">Setting up your account...</p>
      </main>
    );
  }

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { assignRoleAction } = await import("@/actions/user");
      await assignRoleAction(role);
      
      // Redirect back to /sync so it dynamically routes them to the correct onboarding form
      router.push("/sync");
    } catch (err) {
      console.error(err);
      alert("Something went wrong while choosing your role.");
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
           <h1 className="text-3xl font-black text-white tracking-tight mb-2">Welcome to Dealzy</h1>
           <p className="text-white/50 text-sm">How do you intend to use Dealzy?</p>
        </div>

        <form onSubmit={handleComplete} className="bg-white/5 border border-white/10 rounded-[24px] p-6 shadow-[0_0_40px_rgba(255,62,0,0.1)] backdrop-blur-xl">
          <div className="mb-8">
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
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#FF3E00] to-orange-500 hover:from-orange-500 hover:to-[#FF3E00] h-14 rounded-xl font-bold text-shadow-sm transition-all shadow-[0_0_20px_rgba(255,62,0,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-white"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Continue <ArrowRight className="w-5 h-5" /></>}
          </button>
        </form>
      </div>
    </main>
  );
}
