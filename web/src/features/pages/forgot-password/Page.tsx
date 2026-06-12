import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <SiteHeader />
      <main className="max-w-lg mx-auto px-6 py-12">
        <section className="rounded-[24px] bg-white border border-[#E1BFB2] p-6 md:p-8">
          <h1 className="text-3xl font-black tracking-tight">Forgot Password</h1>
          <p className="text-[#594137] mt-3">Enter email or phone number. We&apos;ll send reset instructions via OTP/link.</p>
          <div className="mt-6 space-y-4">
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4 w-full" placeholder="Email or phone number" />
            <button className="h-12 rounded-[10px] bg-[#E85D04] text-white font-bold w-full">Send Reset Link / OTP</button>
            <Link href="/login" className="h-12 rounded-[10px] border border-[#E1BFB2] font-bold w-full inline-flex items-center justify-center">
              Back to Login
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
