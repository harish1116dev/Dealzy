"use client";

import { useUser } from "@clerk/nextjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, MapPin, Building, Store } from "lucide-react";

export default function ShopOnboardingPage() {
  const { isLoaded } = useUser();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [address, setAddress] = useState({ door: "", street: "", city: "", pincode: "" });
  const [shop, setShop] = useState({ name: "", category: "", hours: "" });

  if (!isLoaded) return <main className="min-h-screen bg-[#F5F0E8] flex items-center justify-center"><Loader2 className="w-8 h-8 text-[#E85D04] animate-spin" /></main>;

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(step + 1);
      return;
    }

    setLoading(true);
    try {
      const { completeShopOnboardingAction } = await import("@/actions/user");
      await completeShopOnboardingAction({ address, shop });
      
      // Navigate to Shop Dashboard
      router.push("/dashboard/shop");
    } catch (err) {
      console.error(err);
      alert("Something went wrong saving your shop.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#594137] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="relative z-10 w-full max-w-lg">
        <div className="text-center mb-8">
           <h1 className="text-3xl font-black tracking-tight mb-2">Merchant Registration</h1>
           <p className="opacity-70 text-sm">Step {step} of 2 - Let's get your shop on the map.</p>
        </div>

        <form onSubmit={handleComplete} className="bg-white border border-[#E1BFB2] rounded-[24px] p-8 shadow-xl">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex items-center gap-2 mb-4 text-[#E85D04] font-bold">
                <MapPin className="w-5 h-5" /> Location & Address
              </div>
              
              <div className="bg-gray-100 w-full h-32 rounded-xl mb-6 flex items-center justify-center border border-gray-200">
                <p className="text-xs text-gray-400">[Mocked GPS Location Preview]</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">Door / Apt No.</label>
                  <input type="text" required value={address.door} onChange={e => setAddress({...address, door: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] placeholder-black/20 h-10 focus:border-[#E85D04] outline-none transition-all" placeholder="e.g. 101" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">Street Name</label>
                  <input type="text" required value={address.street} onChange={e => setAddress({...address, street: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] placeholder-black/20 h-10 focus:border-[#E85D04] outline-none transition-all" placeholder="Main St" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">City</label>
                  <input type="text" required value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] placeholder-black/20 h-10 focus:border-[#E85D04] outline-none transition-all" placeholder="New York" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">Pincode</label>
                  <input type="text" required value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] placeholder-black/20 h-10 focus:border-[#E85D04] outline-none transition-all" placeholder="10001" />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
               <div className="flex items-center gap-2 mb-6 text-[#E85D04] font-bold">
                <Store className="w-5 h-5" /> Shop Details
              </div>

              <div className="mb-4">
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">Shop Name</label>
                  <input type="text" required value={shop.name} onChange={e => setShop({...shop, name: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] placeholder-black/20 h-10 focus:border-[#E85D04] outline-none transition-all" placeholder="Dealzy Market" />
              </div>

              <div className="mb-4">
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">Category</label>
                  <select required value={shop.category} onChange={e => setShop({...shop, category: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] h-10 focus:border-[#E85D04] outline-none transition-all">
                    <option value="" disabled>Select category</option>
                    <option value="food">Food & Beverage</option>
                    <option value="retail">Retail</option>
                    <option value="services">Services</option>
                  </select>
              </div>

              <div className="mb-8">
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">Business Hours</label>
                  <input type="text" required value={shop.hours} onChange={e => setShop({...shop, hours: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] placeholder-black/20 h-10 focus:border-[#E85D04] outline-none transition-all" placeholder="9 AM - 9 PM" />
              </div>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#E85D04] hover:bg-[#CC5203] h-14 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-white"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>{step === 1 ? "Next Step" : "Complete Registration"} <ArrowRight className="w-5 h-5" /></>}
          </button>
        </form>
      </div>
    </main>
  );
}
