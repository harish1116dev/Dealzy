"use client";

import { useUser } from "@clerk/nextjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Phone, User, CalendarDays } from "lucide-react";
import { useEffect } from "react";

export default function UserOnboardingPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [loading, setLoading] = useState(false);

  // Pre-fill name if available via Clerk
  useEffect(() => {
    if (user?.firstName && !name) {
      setName(`${user.firstName} ${user.lastName || ""}`.trim());
    }
  }, [user?.firstName, user?.lastName, name]);

  if (!isLoaded) return <main className="min-h-screen bg-[#070707] flex items-center justify-center"><Loader2 className="w-8 h-8 text-[#FF3E00] animate-spin" /></main>;

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !name || !age) return alert("Please fill out all fields");
    
    setLoading(true);

    let lat: number | undefined = undefined;
    let lng: number | undefined = undefined;

    // Attempt to grab location securely if the device supports it
    try {
      const getPosition = () => new Promise<GeolocationPosition>((resolve, reject) => {
        if (!navigator.geolocation) return reject(new Error("No geolocation"));
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 8000 });
      });
      const pos = await getPosition();
      lat = pos.coords.latitude;
      lng = pos.coords.longitude;
    } catch (err) {
      console.warn("Location skipped or denied:", err);
    }

    try {
      const { completeUserOnboardingAction } = await import("@/actions/user");
      await completeUserOnboardingAction(phone, name, Number(age), lat, lng);
      
      // Navigate to Shopper Dashboard
      router.push("/map");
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
           <p className="text-white/50 text-sm">Tell us a bit about yourself to discover the best local deals.</p>
        </div>

        <form onSubmit={handleComplete} className="bg-white/5 border border-white/10 rounded-[24px] p-6 shadow-[0_0_40px_rgba(255,62,0,0.1)] backdrop-blur-xl">
          <div className="mb-6">
            <label className="block text-white/70 text-[10px] font-bold uppercase tracking-[0.1em] mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-black/50 border border-white/10 text-white placeholder-white/30 h-14 rounded-xl focus:ring-2 focus:ring-[#FF3E00]/50 focus:border-[#FF3E00]/50 pl-11 outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-white/70 text-[10px] font-bold uppercase tracking-[0.1em] mb-2">Mobile Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-black/50 border border-white/10 text-white placeholder-white/30 h-14 rounded-xl focus:ring-2 focus:ring-[#FF3E00]/50 focus:border-[#FF3E00]/50 pl-11 outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-white/70 text-[10px] font-bold uppercase tracking-[0.1em] mb-2">Age</label>
            <div className="relative">
              <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input 
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value ? Number(e.target.value) : "")}
                placeholder="25"
                min="13"
                max="120"
                className="w-full bg-black/50 border border-white/10 text-white placeholder-white/30 h-14 rounded-xl focus:ring-2 focus:ring-[#FF3E00]/50 focus:border-[#FF3E00]/50 pl-11 outline-none transition-all"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading || !phone || !name || !age}
            className="w-full bg-gradient-to-r from-[#FF3E00] to-orange-500 hover:from-orange-500 hover:to-[#FF3E00] h-14 rounded-xl font-bold text-shadow-sm transition-all shadow-[0_0_20px_rgba(255,62,0,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-white mb-3"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Enter Dealzy <ArrowRight className="w-5 h-5" /></>}
          </button>
          <div className="text-center text-white/30 text-[10px] uppercase font-bold tracking-widest px-4">
             Dealzy will request your location to serve nearby deals
          </div>
        </form>
      </div>
    </main>
  );
}
