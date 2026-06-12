"use client";

import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#070707] text-[#FAFAFA] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#FF3E00]/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#9900FF]/10 blur-[120px]" />
      </div>

      <div className="absolute top-6 left-6 z-50 pointer-events-auto">
         <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors cursor-pointer p-2 rounded-xl hover:bg-white/5">
            <ArrowLeft className="w-4 h-4" /> Back to Home
         </Link>
      </div>

      <div className="relative z-10 w-full max-w-md pt-12">
        <div className="text-center mb-8">
           <h1 className="text-4xl font-black text-white tracking-tight mb-2">Join Dealzy</h1>
           <p className="text-white/50 font-medium tracking-wide">Create your account to start saving nearby.</p>
        </div>
        
        <SignUp 
          path="/signup/user"
          signInUrl="/login"
          unsafeMetadata={{ role: "user" }}
          forceRedirectUrl="/sync"
          appearance={{
            elements: {
              rootBox: "w-full mx-auto",
              cardBox: "w-full",
              card: "bg-white/5 border border-white/10 shadow-[0_0_40px_rgba(255,62,0,0.1)] backdrop-blur-xl rounded-[24px] w-full",
              headerTitle: "hidden", 
              headerSubtitle: "hidden",
              socialButtonsBlockButton: "border-white/10 text-white hover:bg-white/10 transition-all text-sm font-bold bg-white/5",
              socialButtonsBlockButtonText: "font-semibold",
              formFieldLabel: "text-white/70 text-[10px] font-bold uppercase tracking-[0.1em]",
              formFieldInput: "bg-black/50 border-white/10 text-white placeholder-white/30 h-10 rounded-xl focus:ring-2 focus:ring-[#FF3E00]/50 focus:border-[#FF3E00]/50 mt-1",
              formButtonPrimary: "bg-gradient-to-r from-[#FF3E00] to-orange-500 hover:from-orange-500 hover:to-[#FF3E00] h-10 rounded-xl font-bold text-shadow-sm transition-all shadow-[0_0_20px_rgba(255,62,0,0.3)] w-full block",
              footerActionText: "text-white/50",
              footerActionLink: "text-[#FF3E00] hover:text-orange-400 font-bold",
              dividerLine: "bg-white/10",
              dividerText: "text-white/30 text-xs uppercase tracking-widest",
              identityPreviewText: "text-white font-medium",
              identityPreviewEditButton: "text-[#FF3E00] hover:text-orange-400",
              formFieldWarningText: "text-orange-400 text-xs mt-1",
              formFieldErrorText: "text-red-400 text-xs mt-1"
            }
          }} 
        />
      </div>
    </main>
  );
}
