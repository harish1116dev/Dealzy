import Link from "next/link";

type BranchEditProps = {
  params: Promise<{ branchId: string }>;
};

export default async function Page({ params }: BranchEditProps) {
  const { branchId } = await params;

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/brand/branches" className="text-[#E85D04] font-bold">←</Link>
            <div>
              <div className="font-black text-[#E85D04]">Edit Branch</div>
              <div className="text-[13px] text-[#594137]">Branch ID: {branchId}</div>
            </div>
          </div>
          <button className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold">Save Changes</button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-6 space-y-5">
        <section className="rounded-[20px] bg-white border border-[#E1BFB2] p-5 md:p-6">
          <h1 className="text-2xl font-black tracking-tight">Branch profile</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="McDonald's - Indiranagar" />
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="Bengaluru" />
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="manager@brand.com" />
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="+91 98765 43210" />
          </div>
        </section>

        <section className="rounded-[20px] bg-white border border-[#E1BFB2] p-5 md:p-6">
          <h2 className="text-xl font-black tracking-tight">GPS location (locked)</h2>
          <p className="text-[13px] text-[#594137] mt-2">Coordinates are locked after verification. Use request flow for changes.</p>
          <div className="mt-4 rounded-[16px] border border-[#E1BFB2] h-56 bg-gradient-to-br from-[#0D1B2A]/10 to-[#E85D04]/12 relative">
            <div className="absolute top-4 left-4 bg-white/90 border border-white/50 rounded-full px-3 py-1 text-xs font-semibold">
              12.9716, 77.5946
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#E85D04]" />
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <button className="h-11 px-5 rounded-[10px] border border-[#E1BFB2] bg-white font-bold">Request Location Update</button>
            <button className="h-11 px-5 rounded-[10px] border border-[#E1BFB2] bg-white font-bold">Open in Maps</button>
          </div>
        </section>

        <section className="rounded-[20px] bg-white border border-[#E1BFB2] p-5 md:p-6">
          <h2 className="text-xl font-black tracking-tight">Manager access</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="h-11 px-5 rounded-[10px] border border-[#E1BFB2] bg-white font-bold">Reset password link</button>
            <button className="h-11 px-5 rounded-[10px] border border-[#E1BFB2] bg-white font-bold">Re-send invite</button>
            <button className="h-11 px-5 rounded-[10px] bg-[#E63946] text-white font-bold">Remove branch</button>
          </div>
        </section>
      </main>
    </div>
  );
}
