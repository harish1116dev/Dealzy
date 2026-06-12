"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";

type Step = 1 | 2 | 3 | 4 | 5 | 6;

function StepProgress({ step }: { step: Step }) {
  const pct = Math.round(((step - 1) / 5) * 100);
  return (
    <div className="w-full max-w-2xl mx-auto mb-8 pt-6">
      <div className="flex items-center justify-between mb-4 px-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E85D04]">Step {step} of 6</span>
          <h1 className="text-2xl font-black tracking-tight mt-1">Shop registration</h1>
        </div>
        <span className="text-[12px] font-bold text-[#E85D04]">{pct}% ready</span>
      </div>
      <div className="h-2 w-full bg-[#E7E2DA] rounded-full overflow-hidden">
        <div className="h-full bg-[#E85D04] rounded-full" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137]">{label}</label>
      {children}
    </div>
  );
}

export default function Page() {
  const [step, setStep] = useState<Step>(1);

  const title = useMemo(() => {
    switch (step) {
      case 1:
        return "Account details";
      case 2:
        return "GPS location capture";
      case 3:
        return "Pin confirmation";
      case 4:
        return "Address details";
      case 5:
        return "Shop details";
      case 6:
        return "Plan selection & payment";
      default:
        return "Shop setup";
    }
  }, [step]);

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="w-full sticky top-0 z-50 bg-[#F5F0E8] border-b border-[#E1BFB2]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tight text-[#E85D04]">
            Dealzy
          </Link>
          <div className="text-sm font-semibold text-[#E85D04]">Merchant onboarding</div>
        </div>
      </header>

      <main className="pb-16">
        <StepProgress step={step} />

        <div className="max-w-2xl mx-auto px-4">
          <div className="mb-6 text-center">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#E85D04]">{title}</div>
            <div className="text-[13px] text-[#594137] mt-2">
              Precision helps local customers find your store faster.
            </div>
          </div>

          <div className="bg-white rounded-[24px] border border-[#E1BFB2] p-6 md:p-8">
            {step === 1 ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Full Name">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="e.g. Rahul Sharma" />
                  </FormField>
                  <FormField label="Email">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="you@example.com" type="email" />
                  </FormField>
                  <FormField label="Phone">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="98765 43210" type="tel" />
                  </FormField>
                  <FormField label="Password">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="Create a password" type="password" />
                  </FormField>
                </div>

                <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#E85D04]" aria-hidden>
                      help_outline
                    </span>
                    <div className="text-[13px] text-[#594137]">
                      You can review and edit these details later in <span className="font-bold">Shop Settings</span>.
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-5">
                <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#594137]/70">GPS Signal</div>
                      <div className="text-lg font-black mt-1">Moderate accuracy</div>
                      <div className="text-[13px] text-[#594137] mt-1">Current accuracy ~ 45m. Continue if this looks correct.</div>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-[#FFF1E8] flex items-center justify-center">
                      <span className="material-symbols-outlined text-[#E85D04]" aria-hidden>
                        location_searching
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-[24px] overflow-hidden border border-[#E1BFB2] bg-[#F8F3EB] aspect-video relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#E85D04]/15 to-[#F9A03F]/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[18px] p-4 text-center">
                      <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">GPS capture</div>
                      <div className="text-lg font-black text-[#0D1B2A] mt-2">Searching…</div>
                      <div className="text-[13px] text-[#594137] mt-2">Stay still for best accuracy.</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="h-12 rounded-[10px] bg-[#E85D04] text-white font-bold px-5 flex-1" onClick={() => setStep(3)}>
                    Continue anyway
                  </button>
                  <button className="h-12 rounded-[10px] border border-[#E1BFB2] bg-white font-bold px-5 flex-1">
                    Search manually
                  </button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-5">
                <div className="text-center">
                  <div className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#E85D04]">Verify your location</div>
                  <div className="text-lg font-black mt-2">Drag the pin to match your entrance</div>
                  <div className="text-[13px] text-[#594137] mt-1">Coordinates will be locked after submission.</div>
                </div>

                <div className="rounded-[24px] overflow-hidden border border-[#E1BFB2] bg-[#F8F3EB] aspect-video relative">
                  <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{ backgroundImage: "linear-gradient(135deg, rgba(13,27,42,0.06), rgba(232,93,4,0.08))" }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full bg-[#E85D04] rotate-[-45deg]" />
                      <div className="w-6 h-6 rounded-full bg-white absolute top-6 left-4 rotate-[45deg]" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-xl border border-white/50 px-3 py-1.5 rounded-full text-[12px] font-semibold text-[#594137]">
                    Drag to correct
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="h-12 rounded-[10px] border border-[#E1BFB2] bg-white font-bold px-5 flex-1" onClick={() => setStep(2)}>
                    Back to GPS
                  </button>
                  <button className="h-12 rounded-[10px] bg-[#E85D04] text-white font-bold px-5 flex-1" onClick={() => setStep(4)}>
                    Confirm pin
                  </button>
                </div>
              </div>
            ) : null}

            {step === 4 ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Door / Flat">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="e.g. H-24" />
                  </FormField>
                  <FormField label="Street / Area">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="e.g. Sector 44" />
                  </FormField>
                  <FormField label="Landmark (mandatory)">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="Near Skyview Towers" />
                  </FormField>
                  <FormField label="City">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="Chennai" />
                  </FormField>
                  <FormField label="State">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="Tamil Nadu" />
                  </FormField>
                  <FormField label="Pincode">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="600001" />
                  </FormField>
                </div>
              </div>
            ) : null}

            {step === 5 ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Shop Name">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" placeholder="e.g. Sharma's Electronics" />
                  </FormField>
                  <FormField label="Category">
                    <select className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white">
                      {["Food & Restaurant", "Fashion & Clothing", "Electronics", "Grocery", "Pharmacy", "Salon & Spa", "Jewellery", "Furniture", "Services"].map(
                        (c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ),
                      )}
                    </select>
                  </FormField>
                  <FormField label="Open time">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" defaultValue="10:00 AM" />
                  </FormField>
                  <FormField label="Close time">
                    <input className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 bg-white" defaultValue="11:00 PM" />
                  </FormField>
                </div>

                <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
                  <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Cover photo</div>
                  <div className="text-[13px] text-[#594137] mt-2">Upload a shop cover image. (Demo UI)</div>
                  <div className="mt-3 flex gap-3">
                    <button className="h-11 rounded-[10px] border border-[#E1BFB2] bg-white font-bold px-4">Choose file</button>
                    <button className="h-11 rounded-[10px] bg-[#E85D04] text-white font-bold px-4">Auto compress</button>
                  </div>
                </div>
              </div>
            ) : null}

            {step === 6 ? (
              <div className="space-y-5">
                <div className="text-lg font-black">Choose your plan</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    ["Individual", "₹499–₹999/mo", "1 location", true],
                    ["Brand Starter", "₹4,999/mo", "Up to 10 branches", false],
                    ["Brand Pro", "₹12,999/mo", "Up to 50 branches", false],
                    ["Brand Enterprise", "Custom pricing", "Unlimited branches", false],
                  ].map(([name, price, branches, selected]) => (
                    <div
                      key={String(name)}
                      className={[
                        "rounded-[16px] border p-5",
                        selected ? "border-[#E85D04] bg-[#FFF1E8]" : "border-[#E1BFB2] bg-white",
                      ].join(" ")}
                    >
                      {selected ? (
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#E85D04] text-white text-[10px] font-bold uppercase tracking-widest mb-3">
                          Current Selection
                        </div>
                      ) : null}
                      <div className="text-xl font-black">{name}</div>
                      <div className="text-[13px] text-[#594137] mt-1">{price}</div>
                      <div className="text-[13px] text-[#594137] mt-2">{branches}</div>
                      <button
                        className={[
                          "mt-4 w-full h-10 rounded-[10px] font-bold text-sm",
                          name === "Brand Enterprise"
                            ? "border border-[#E1BFB2] bg-white text-[#E85D04]"
                            : selected
                              ? "bg-[#E85D04] text-white"
                              : "border border-[#E1BFB2] bg-white text-[#E85D04]",
                        ].join(" ")}
                      >
                        {name === "Brand Enterprise" ? "Contact Sales" : "Proceed to Payment"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              className="h-12 rounded-[10px] border border-[#E1BFB2] bg-white font-bold px-5"
              disabled={step === 1}
              onClick={() => setStep((s) => (s > 1 ? ((s - 1) as Step) : s))}
            >
              Back
            </button>
            <button
              className="h-12 rounded-[10px] bg-[#E85D04] text-white font-bold px-6"
              onClick={() => setStep((s) => (s < 6 ? ((s + 1) as Step) : s))}
            >
              {step === 6 ? "Submit & Request Approval" : "Continue"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
