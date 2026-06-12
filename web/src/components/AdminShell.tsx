import Link from "next/link";

const adminNav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/approvals/shops", label: "Shop Approvals" },
  { href: "/admin/approvals/brands", label: "Brand Approvals" },
  { href: "/admin/deals", label: "Deal Moderation" },
  { href: "/admin/delivery-partners", label: "Delivery Partners" },
  { href: "/admin/support", label: "Support" },
];

export function AdminShell({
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
      <header className="border-b border-[#E1BFB2] bg-[#0D1B2A] text-white">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-black tracking-tight text-[#F9A03F]">
            Dealzy Admin
          </Link>
          <div className="text-sm text-white/80">Platform Operations</div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-6 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        <aside className="rounded-[16px] border border-[#E1BFB2] bg-white p-4 h-fit">
          <div className="text-[11px] uppercase tracking-[0.08em] font-semibold text-[#E85D04] mb-3">Admin Menu</div>
          <nav className="space-y-1">
            {adminNav.map((item) => (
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

