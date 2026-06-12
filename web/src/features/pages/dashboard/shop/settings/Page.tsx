export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="font-black text-[#E85D04]">Dealzy Merchant</div>
          <button className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold">Save</button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-6 space-y-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Shop Settings</h1>
          <p className="text-[#594137]">Update your public profile and operating settings.</p>
        </div>

        <section className="rounded-[16px] bg-white border border-[#E1BFB2] p-5 space-y-4">
          <h2 className="text-lg font-bold">Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Shop name" defaultValue="Big Bite Burger Co." />
            <select className="h-12 rounded-[10px] border border-[#E1BFB2] px-4">
              <option>Food & Restaurant</option>
              <option>Fashion & Clothing</option>
              <option>Electronics</option>
              <option>Grocery</option>
              <option>Pharmacy</option>
              <option>Salon & Spa</option>
              <option>Jewellery</option>
              <option>Furniture</option>
              <option>Services</option>
            </select>
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Contact phone" defaultValue="+91 98765 43210" />
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Support email" defaultValue="support@bigbite.in" />
          </div>
        </section>

        <section className="rounded-[16px] bg-white border border-[#E1BFB2] p-5 space-y-4">
          <h2 className="text-lg font-bold">Business Hours</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="10:00 AM" />
            <input className="h-12 rounded-[10px] border border-[#E1BFB2] px-4" defaultValue="11:00 PM" />
          </div>
          <p className="text-[12px] text-[#594137]">These hours appear on your map pin and shop profile.</p>
        </section>

        <section className="rounded-[16px] bg-white border border-[#E1BFB2] p-5 space-y-3">
          <h2 className="text-lg font-bold">Delivery</h2>
          <div className="flex items-center justify-between rounded-[12px] border border-[#E0DBD0] p-4">
            <div>
              <div className="font-semibold">Enable delivery</div>
              <div className="text-[13px] text-[#594137]">Allow users to order delivery via partners.</div>
            </div>
            <button className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold">On</button>
          </div>
        </section>

        <section className="rounded-[16px] bg-white border border-[#E1BFB2] p-5 space-y-3">
          <h2 className="text-lg font-bold">Location (Locked)</h2>
          <div className="rounded-[12px] bg-[#F8F3EB] border border-[#E1BFB2] p-4">
            <div className="text-[12px] text-[#594137]">GPS pin is locked after registration.</div>
            <div className="text-[13px] font-semibold mt-1 tabular-nums">Lat 13.0836 · Lng 80.2702</div>
          </div>
          <button className="h-12 rounded-[10px] border border-[#E1BFB2] font-bold bg-white">
            Request location update
          </button>
        </section>
      </main>
    </div>
  );
}
