import { AdminShell } from "@/components/AdminShell";

export default function Page() {
  return (
    <AdminShell title="Notifications Broadcast" subtitle="Send campaign notifications by audience, city, and category.">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5">
        <section className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
          <h2 className="text-xl font-bold mb-4">Compose Broadcast</h2>
          <div className="space-y-4">
            <select className="h-11 rounded-[10px] border border-[#E1BFB2] px-4 w-full">
              {["Users", "Shops", "Brands", "All Accounts"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-3">
              <input className="h-11 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Target city" />
              <input className="h-11 rounded-[10px] border border-[#E1BFB2] px-4" placeholder="Category" />
            </div>
            <input className="h-11 rounded-[10px] border border-[#E1BFB2] px-4 w-full" placeholder="Notification title" />
            <textarea className="rounded-[10px] border border-[#E1BFB2] px-4 py-3 w-full" rows={4} placeholder="Body text..." />
            <div className="flex gap-3">
              <button className="h-11 px-4 rounded-[10px] border border-[#E1BFB2] font-semibold">Preview</button>
              <button className="h-11 px-4 rounded-[10px] bg-[#E85D04] text-white font-semibold">Send Broadcast</button>
            </div>
          </div>
        </section>

        <aside className="rounded-[16px] border border-[#E1BFB2] bg-white p-5">
          <h2 className="text-lg font-bold mb-3">Recent Campaigns</h2>
          <div className="space-y-2">
            {[
              ["Chennai Launch Offer", "Users · Chennai", "Sent"],
              ["Billing Reminder", "Shops · All", "Scheduled"],
              ["Enterprise Webinar", "Brands · Tier-1", "Draft"],
            ].map(([title, meta, state]) => (
              <div key={title} className="rounded-[10px] border border-[#E0DBD0] p-3">
                <div className="font-semibold text-sm">{title}</div>
                <div className="text-[12px] text-[#594137] mt-1">{meta}</div>
                <div className="text-[12px] font-semibold text-[#E85D04] mt-1">{state}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </AdminShell>
  );
}
