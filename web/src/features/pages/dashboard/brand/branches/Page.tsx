import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="h-16 border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="font-black text-[#E85D04]">Branch Management</div>
          <div className="flex items-center gap-2">
            <button className="h-10 px-4 rounded-[10px] border border-[#E1BFB2] bg-white font-bold">Bulk CSV Upload</button>
            <Link href="/dashboard/brand/branches/new" className="h-10 px-4 rounded-[10px] bg-[#E85D04] text-white font-bold inline-flex items-center">
              Add Branch
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-5">
          <h1 className="text-3xl font-black tracking-tight">All Branches</h1>
          <p className="text-[#594137] mt-2">Manage addresses, branch manager access, and deal coverage by city.</p>
        </div>

        <div className="rounded-[16px] bg-white border border-[#E1BFB2] p-4 mb-5">
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
            <input className="h-11 rounded-[10px] border border-[#E1BFB2] px-4 bg-white w-full lg:max-w-md" placeholder="Search by branch, city, manager..." />
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {["All", "Open", "Closed", "No Manager", "High Demand"].map((x, i) => (
                <button key={x} className={["h-10 px-4 rounded-full text-xs font-semibold whitespace-nowrap", i === 0 ? "bg-[#E85D04] text-white" : "bg-white border border-[#D0CBB8] text-[#2D2D2D]"].join(" ")}>
                  {x}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {[
            ["McDonald's - Indiranagar", "Bengaluru", "12th Main Rd", "Open", "4 deals", "Manager Active"],
            ["McDonald's - Anna Nagar", "Chennai", "2nd Avenue", "Open", "3 deals", "Manager Active"],
            ["McDonald's - Salt Lake", "Kolkata", "Sector V", "Closed", "1 deal", "Invite pending"],
            ["McDonald's - Jubilee Hills", "Hyderabad", "Road No. 36", "Open", "2 deals", "No manager"],
          ].map(([name, city, addr, state, deals, manager]) => (
            <article key={name} className="rounded-[16px] bg-white border border-[#E1BFB2] p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-bold text-lg">{name}</h2>
                  <p className="text-[13px] text-[#594137] mt-1">
                    {city} · {addr}
                  </p>
                </div>
                <span className={["text-[12px] font-semibold rounded-full px-3 py-1", state === "Open" ? "bg-[#E8F7F5] text-[#1B998B]" : "bg-[#FFF1E8] text-[#E85D04]"].join(" ")}>{state}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[12px] font-semibold rounded-full px-3 py-1 bg-[#F8F3EB] text-[#E85D04]">{deals}</span>
                <span className={["text-[12px] font-semibold rounded-full px-3 py-1", manager === "No manager" ? "bg-[#FFEDEA] text-[#E63946]" : manager === "Invite pending" ? "bg-[#FFF1E8] text-[#E85D04]" : "bg-[#E8F7F5] text-[#1B998B]"].join(" ")}>
                  {manager}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <Link href="/dashboard/brand/branches/branch-1/edit" className="h-10 rounded-[10px] border border-[#E1BFB2] font-semibold text-sm inline-flex items-center justify-center">
                  Edit
                </Link>
                <button className="h-10 rounded-[10px] border border-[#E1BFB2] font-semibold text-sm">Reset Manager</button>
                <button className="h-10 rounded-[10px] bg-[#E63946] text-white font-semibold text-sm">Remove</button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
