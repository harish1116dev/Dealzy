"use client";

import Link from "next/link";
import { UserBottomNav } from "@/components/UserBottomNav";
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ChevronRight, Settings, LogOut, Trash2, KeyRound, MapPin, Home, Briefcase, Bell, Zap, Gift, Clock } from "lucide-react";

interface ProfileClientProps {
  fullName: string;
  email: string;
  phone: string;
  imageUrl: string;
}

export function ProfileClient({ fullName, email, phone, imageUrl }: ProfileClientProps) {
  const { signOut } = useClerk();
  const router = useRouter();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut({ redirectUrl: "/" });
    } catch (err) {
      console.error("Sign out error:", err);
      setIsSigningOut(false);
    }
  };

  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    // In production, this would call a server action to delete the user
    alert("Account deletion request submitted. You will be contacted via email.");
    setShowDeleteConfirm(false);
  };

  return (
    <div className="min-h-[100dvh] bg-[#070707] text-white pb-24">
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="h-16 max-w-md mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/map" className="text-[#FF3E00] font-bold flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <h1 className="text-lg font-bold text-white">Profile</h1>
          </div>
          <Link href="/profile" className="text-white/50 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
          </Link>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 py-8 space-y-10">
        <section className="relative flex flex-col items-center">
          <div className="relative">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_30px_rgba(255,62,0,0.2)]">
              <img src={imageUrl} alt={fullName} className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 bg-[#FF3E00] text-white p-1.5 rounded-full border-4 border-[#070707]">
              <Zap className="w-3 h-3" />
            </div>
          </div>

          <div className="text-center mt-5">
            <h2 className="text-2xl font-black text-white tracking-tight">{fullName}</h2>
            <p className="text-white/50 font-medium mt-1 text-sm">{phone}</p>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#FF3E00]">Personal Info</h3>

          <div className="bg-white/5 rounded-2xl border border-white/10 p-5 space-y-5">
            {[
              ["Full Name", fullName],
              ["Email Address", email],
              ["Phone Number", phone],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">{k}</div>
                  <div className="text-[14px] font-semibold text-white/90 mt-1">{v}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/20" />
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#FF3E00]">Saved Locations</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: "Home", addr: "Set your home location", icon: Home, bg: "bg-[#FF3E00]/10" },
              { name: "Work", addr: "Set your work location", icon: Briefcase, bg: "bg-[#00D4FF]/10" },
            ].map((l) => (
              <Link
                key={l.name}
                href="/map"
                className="bg-white/5 rounded-2xl border border-white/10 p-4 active:scale-[0.98] transition-transform hover:border-white/20"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${l.bg} mb-3`}>
                  <l.icon className="w-5 h-5 text-[#FF3E00]" />
                </div>
                <div className="font-semibold text-white text-sm">{l.name}</div>
                <div className="text-[11px] text-white/40 mt-1 line-clamp-1">{l.addr}</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#FF3E00]">Notifications</h3>
          <div className="bg-white/5 rounded-2xl border border-white/10 p-5 space-y-4">
            {[
              { label: "Flash sale alerts", icon: Zap, on: true },
              { label: "Nearby deals", icon: MapPin, on: true },
              { label: "Loyalty stamp reminders", icon: Gift, on: true },
              { label: "Expiry warnings", icon: Clock, on: false },
            ].map((pref) => (
              <label key={pref.label} className="flex items-center justify-between gap-4 text-[14px] font-semibold cursor-pointer">
                <span className="flex items-center gap-3 text-white/80">
                  <pref.icon className="w-4 h-4 text-white/40" />
                  {pref.label}
                </span>
                <input 
                  type="checkbox" 
                  defaultChecked={pref.on} 
                  className="h-5 w-5 accent-[#FF3E00] rounded cursor-pointer" 
                />
              </label>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <button 
            onClick={() => router.push("/forgot-password")}
            className="w-full h-12 rounded-xl border border-white/10 bg-white/5 font-bold text-white/80 hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4" /> Change Password
          </button>
          <button 
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="w-full h-12 rounded-xl border border-white/10 bg-white/5 font-bold text-white/80 hover:bg-white/10 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <LogOut className="w-4 h-4" /> {isSigningOut ? "Signing out..." : "Log Out"}
          </button>
          <button 
            onClick={handleDeleteAccount}
            className="w-full h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-bold hover:bg-red-500/20 transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" /> Delete Account
          </button>
        </section>
      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-black text-white mb-2">Delete Account?</h3>
            <p className="text-white/50 text-sm mb-6">This action cannot be undone. All your saved deals, redemptions, and loyalty stamps will be permanently deleted.</p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 h-11 rounded-xl border border-white/10 bg-white/5 text-white font-bold hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="flex-1 h-11 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <UserBottomNav />
    </div>
  );
}
