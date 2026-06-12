"use client";

import { useUser } from "@clerk/nextjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Building2, UploadCloud } from "lucide-react";

export default function BrandOnboardingPage() {
  const { isLoaded } = useUser();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  // Form State
  const [brand, setBrand] = useState({ name: "", category: "", hqAddress: "" });

  if (!isLoaded) return <main className="min-h-screen bg-[#F5F0E8] flex items-center justify-center"><Loader2 className="w-8 h-8 text-[#E85D04] animate-spin" /></main>;

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    try {
      const { completeBrandOnboardingAction } = await import("@/actions/user");
      await completeBrandOnboardingAction(brand);
      
      // Navigate to Brand Dashboard
      router.push("/dashboard/brand");
    } catch (err) {
      console.error(err);
      alert("Something went wrong saving your brand.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#594137] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="relative z-10 w-full max-w-lg">
        <div className="text-center mb-8">
           <h1 className="text-3xl font-black tracking-tight mb-2">Brand HQ Registration</h1>
           <p className="opacity-70 text-sm">Enter your enterprise details below.</p>
        </div>

        <form onSubmit={handleComplete} className="bg-white border border-[#E1BFB2] rounded-[24px] p-8 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2 mb-6 text-indigo-600 font-bold">
            <Building2 className="w-5 h-5" /> Brand Identity
          </div>
          
          <div className="flex flex-col items-center justify-center w-24 h-24 rounded-full border-2 border-dashed border-gray-300 bg-gray-50 mb-6 mx-auto cursor-pointer hover:bg-gray-100 transition-colors">
            <UploadCloud className="w-8 h-8 text-gray-400" />
            <span className="text-[9px] font-bold text-gray-400 uppercase mt-1">Logo</span>
          </div>

          <div className="mb-4">
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">Brand Name</label>
              <input type="text" required value={brand.name} onChange={e => setBrand({...brand, name: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] placeholder-black/20 h-10 focus:border-indigo-600 outline-none transition-all" placeholder="e.g. Dealzy Inc" />
          </div>

          <div className="mb-4">
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">Industry Category</label>
              <select required value={brand.category} onChange={e => setBrand({...brand, category: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] h-10 focus:border-indigo-600 outline-none transition-all">
                <option value="" disabled>Select category</option>
                <option value="fashion">Fashion & Apparel</option>
                <option value="electronics">Electronics</option>
                <option value="fmcg">FMCG</option>
                <option value="other">Other</option>
              </select>
          </div>

          <div className="mb-8">
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 opacity-70">HQ Address</label>
              <input type="text" required value={brand.hqAddress} onChange={e => setBrand({...brand, hqAddress: e.target.value})} className="w-full bg-transparent border-b border-[#E1BFB2] text-[#594137] placeholder-black/20 h-10 focus:border-indigo-600 outline-none transition-all" placeholder="123 Business Avenue, Tech City" />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 h-14 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-white"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Complete Registration <ArrowRight className="w-5 h-5" /></>}
          </button>
        </form>
      </div>
    </main>
  );
}
