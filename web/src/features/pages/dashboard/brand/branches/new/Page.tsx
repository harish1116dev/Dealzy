"use client";

import Link from "next/link";
import { useState } from "react";

type Step = 1 | 2 | 3 | 4;

export default function Page() {
  const [step, setStep] = useState<Step>(1);
  const pct = step === 1 ? 25 : step === 2 ? 50 : step === 3 ? 75 : 100;

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/brand/branches" className="text-[#E85D04] font-bold">←</Link>
            <div>
              <div className="font-black text-[#E85D04]">Add Branch</div>
              <div className="text-[13px] text-[#594137]">GPS + address onboarding</div>
            </div>
          </div>
          <button className="h-10 px-4 rounded-[10px] border border-[#E1BFB2] bg-white font-bold">Save draft</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Step {step} of 4</span>
            <span className="text-[12px] font-bold text-[#E85D04]">{pct}% complete</span>
          </div>
          <div className="h-2 bg-[#E7E2DA] rounded-full overflow-hidden">
            <div className="h-full bg-[#E85D04]" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="rounded-[24px] bg-white border border-[#E1BFB2] p-6 md:p-8 space-y-5">
          {step === 1 ? (
            <>
              <h1 className="text-2xl font-black tracking-tight">Branch basics</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Branch name" />
                <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="City" />
                <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Manager email" />
                <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Manager phone" />
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <h1 className="text-2xl font-black tracking-tight">Capture GPS location</h1>
              <div className="rounded-[20px] border border-[#E1BFB2] bg-[#F8F3EB] p-4">
                <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#E85D04]">Signal strength</div>
                <div className="mt-2 text-lg font-black">Moderate accuracy: 42m</div>
                <div className="mt-3 h-2 bg-[#E7E2DA] rounded-full overflow-hidden"><div className="h-full w-[58%] bg-[#E85D04]" /></div>
                <p className="text-[13px] text-[#594137] mt-2">Wait a few seconds or continue with current precision.</p>
              </div>
              <div className="rounded-[20px] border border-[#E1BFB2] h-56 bg-gradient-to-br from-[#E85D04]/15 to-[#0D1B2A]/10" />
            </>
          ) : null}

          {step === 3 ? (
            <>
              <h1 className="text-2xl font-black tracking-tight">Address details</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Door / Flat" />
                <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Street / Area" />
                <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Landmark" />
                <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Pincode" />
              </div>
            </>
          ) : null}

          {step === 4 ? (
            <>
              <h1 className="text-2xl font-black tracking-tight">Confirm and create</h1>
              <div className="rounded-[16px] border border-[#E1BFB2] p-4 bg-[#F8F3EB]">
                <p className="text-[14px] text-[#594137]">Branch will be created and manager invite email will be sent.</p>
              </div>
              <button className="h-12 rounded-[10px] bg-[#E85D04] text-white font-bold px-6">Create Branch</button>
            </>
          ) : null}

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setStep((s) => (s > 1 ? ((s - 1) as Step) : s))}
              disabled={step === 1}
              className="h-11 px-5 rounded-[10px] border border-[#E1BFB2] bg-white font-bold disabled:opacity-50"
            >
              Back
            </button>
            <button
              onClick={() => setStep((s) => (s < 4 ? ((s + 1) as Step) : s))}
              className="h-11 px-5 rounded-[10px] bg-[#E85D04] text-white font-bold"
            >
              {step === 4 ? "Done" : "Continue"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
