"use client";

import { SiteHeader } from "@/components/SiteHeader";
import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8] flex flex-col">
      <SiteHeader />
      <main className="flex-1 w-full flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Brand HQ onboarding</div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight mt-2 text-[#594137]">Sign Up — Brand</h1>
            <p className="text-[#594137]/70 mt-2 text-sm">Create your headquarters account for complete control.</p>
          </div>
          <SignUp 
            path="/signup/brand"
            signInUrl="/login"
            unsafeMetadata={{ role: "brand" }}
            fallbackRedirectUrl="/sync"
            appearance={{
              elements: {
                rootBox: "w-full mx-auto shadow-2xl rounded-2xl overflow-hidden",
                cardBox: "w-full shadow-none",
                card: "bg-white border border-[#E1BFB2] rounded-[24px] w-full p-8 shadow-none",
                headerTitle: "hidden", 
                headerSubtitle: "hidden",
                formButtonPrimary: "bg-[#E85D04] hover:bg-[#CC5203] text-white shadow-none",
                footerActionLink: "text-[#E85D04]"
              }
            }}
          />
        </div>
      </main>
    </div>
  );
}
