export default function Page() {
  return (
    <main className="px-6 py-12 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-8">
          <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#E85D04] mb-2">Contact</div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight">Let&apos;s talk</h1>
          <p className="text-[#594137] mt-2">Support requests, partner onboarding, and enterprise sales enquiries.</p>

          <div className="mt-6 space-y-3 text-[14px]">
            <p>
              <span className="font-semibold">General Support:</span> support@dealzy.in
            </p>
            <p>
              <span className="font-semibold">Sales:</span> sales@dealzy.in
            </p>
            <p>
              <span className="font-semibold">HQ:</span> Chennai, Tamil Nadu
            </p>
          </div>
        </div>

        <form className="rounded-[16px] bg-white border border-[#E1BFB2] p-8 space-y-4">
          <h2 className="text-xl font-bold">Send a message</h2>
          <input
            className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 focus:outline-none focus:ring-2 focus:ring-[#E85D04]/25"
            placeholder="Full name"
          />
          <input
            className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 focus:outline-none focus:ring-2 focus:ring-[#E85D04]/25"
            placeholder="Work email"
            type="email"
          />
          <select className="w-full h-12 rounded-[10px] border border-[#E1BFB2] px-4 focus:outline-none focus:ring-2 focus:ring-[#E85D04]/25">
            <option>General enquiry</option>
            <option>Shop onboarding support</option>
            <option>Brand enterprise sales</option>
            <option>Technical support</option>
          </select>
          <textarea
            className="w-full rounded-[10px] border border-[#E1BFB2] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E85D04]/25"
            rows={5}
            placeholder="Tell us what you need..."
          />
          <button className="h-12 w-full rounded-[10px] bg-[#E85D04] text-white font-bold">Submit enquiry</button>
        </form>
      </div>
    </main>
  );
}
