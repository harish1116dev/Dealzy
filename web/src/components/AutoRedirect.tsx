"use client";

import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export function AutoRedirect({ to }: { to: string }) {
  useEffect(() => {
    // Force a hard redirect in the browser, bypassing Next.js client router cache bugs
    window.location.replace(to);
  }, [to]);

  return (
    <div className="min-h-screen bg-[#070707] flex items-center justify-center">
       <Loader2 className="w-8 h-8 text-[#FF3E00] animate-spin" />
    </div>
  );
}
