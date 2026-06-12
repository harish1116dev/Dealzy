import Link from "next/link";

const navItems = [
  { href: "/dashboard/branch", label: "Overview" },
  { href: "/dashboard/branch?tab=deals", label: "Local Deals" },
  { href: "/dashboard/branch?tab=analytics", label: "Analytics" },
  { href: "/dashboard/brand/deals/new", label: "Publish Deal" },
  { href: "/dashboard/shop/products", label: "Products" },
];

export function DashboardShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <header className="border-b border-[#E1BFB2] bg-white/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-black tracking-tight text-[#E85D04]">
            Dealzy
          </Link>
          <div className="text-sm text-[#594137]">Branch Manager Console</div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-6 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        <aside className="rounded-[16px] border border-[#E1BFB2] bg-white p-4 h-fit">
          <div className="text-[11px] uppercase tracking-[0.08em] font-semibold text-[#E85D04] mb-3">Navigation</div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-[10px] px-3 py-2 text-sm font-medium text-[#2D2D2D] hover:bg-[#F8F3EB]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <section>
          <div className="mb-5">
            <h1 className="text-3xl font-black tracking-tight">{title}</h1>
            <p className="text-[#594137] mt-1">{subtitle}</p>
          </div>
          {children}
        </section>
      </div>
    </div>
  );
}

