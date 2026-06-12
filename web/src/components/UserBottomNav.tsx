"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapIcon, SearchIcon, BookmarkIcon, TicketIcon, UserIcon } from "lucide-react";

const items = [
  { href: "/map", label: "Map", icon: MapIcon },
  { href: "/search", label: "Explore", icon: SearchIcon },
  { href: "/saved", label: "Saved", icon: BookmarkIcon },
  { href: "/redemptions", label: "Redemptions", icon: TicketIcon },
  { href: "/profile", label: "Profile", icon: UserIcon },
];

export function UserBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-3xl px-4 pb-4">
        <div
          className="rounded-[16px] border border-white/10 bg-black/70 backdrop-blur-xl"
          style={{ boxShadow: "0 -4px 24px rgba(0,0,0,0.3)" }}
        >
          <div className="flex justify-between px-2 py-2">
            {items.map((it) => {
              const isActive = pathname === it.href || pathname.startsWith(it.href + "/");
              const Icon = it.icon;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={`flex flex-col items-center gap-1 min-w-[48px] px-2 py-2 rounded-xl transition-all ${
                    isActive
                      ? "text-[#FF3E00] bg-[#FF3E00]/10"
                      : "text-white/50 hover:text-white/80"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "drop-shadow-[0_0_6px_rgba(255,62,0,0.5)]" : ""}`} />
                  <span className={`text-[10px] font-bold ${isActive ? "text-[#FF3E00]" : ""}`}>
                    {it.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
