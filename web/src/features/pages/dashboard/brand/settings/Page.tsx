export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="font-black text-[#E85D04]">Brand Settings</div>
          <button className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold">Save Changes</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        <section className="rounded-[20px] bg-white border border-[#E1BFB2] p-5 md:p-6 space-y-5">
          <h1 className="text-2xl font-black tracking-tight">Brand Profile</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="McDonald's India" />
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="Food & Restaurant" />
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4 md:col-span-2" defaultValue="brandhq@mcdindia.com" />
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4 md:col-span-2" defaultValue="+91 44 1234 5678" />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-widest text-[#594137] mb-2">HQ Address</label>
            <textarea className="w-full rounded-[10px] border border-[#E1BFB2] px-4 py-3" rows={3} defaultValue="Nungambakkam High Rd, Chennai, Tamil Nadu 600034" />
          </div>

          <div className="rounded-[16px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
            <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Branch manager controls</div>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
              {["Require 2FA for managers", "Allow local branch deals", "Allow branch profile edits", "Allow branch payout view"].map((x, i) => (
                <label key={x} className="flex items-center justify-between gap-3 h-11 px-4 rounded-[10px] border border-[#E1BFB2] bg-white">
                  <span className="text-sm font-semibold">{x}</span>
                  <input type="checkbox" defaultChecked={i !== 2} className="accent-[#E85D04]" />
                </label>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-[20px] bg-[#0D1B2A] text-white p-5 md:p-6">
            <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#F9A03F]">Subscription</div>
            <div className="text-2xl font-black mt-2">Brand Pro</div>
            <div className="text-[13px] text-white/80 mt-2">184 / 200 branches used</div>
            <div className="mt-4 h-2 bg-white/15 rounded-full overflow-hidden"><div className="h-full w-[92%] bg-[#E85D04]" /></div>
            <button className="mt-4 h-10 px-4 rounded-[10px] bg-[#E85D04] font-bold">Upgrade Plan</button>
          </div>

          <div className="rounded-[20px] bg-white border border-[#E1BFB2] p-5 md:p-6">
            <div className="text-[12px] uppercase tracking-[0.2em] font-bold text-[#E85D04]">Danger Zone</div>
            <div className="mt-3 space-y-2">
              <button className="h-10 w-full rounded-[10px] border border-[#E1BFB2] font-semibold">Transfer ownership</button>
              <button className="h-10 w-full rounded-[10px] bg-[#E63946] text-white font-semibold">Deactivate Brand</button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
