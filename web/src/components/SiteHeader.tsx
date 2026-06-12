"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Map, Store, User } from "lucide-react";
import { Show, UserButton } from "@clerk/nextjs";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest: number) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 w-full z-[100] transition-colors duration-500 ${
        scrolled ? "bg-black/60 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
        <Link className="text-2xl font-extrabold tracking-tighter text-white flex items-center gap-1" href="/">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF3E00] to-[#FF8A00] flex items-center justify-center mr-2 shadow-[0_0_15px_rgba(255,62,0,0.5)]">
            <Store className="w-4 h-4 text-white" />
          </div>
          Dealzy<span className="text-[#FF3E00]">.</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-1 bg-white/5 border border-white/10 rounded-full px-2 py-1 backdrop-blur-md">
          <Link
            className="text-white text-sm font-medium px-4 py-2 rounded-full bg-white/10"
            href="/"
          >
            Home
          </Link>
          <Link
            className="text-white/60 text-sm font-medium hover:text-white px-4 py-2 transition-colors duration-200 flex items-center gap-2"
            href="/map"
          >
            <Map className="w-4 h-4" /> Map View
          </Link>
          <Link
            className="text-white/60 text-sm font-medium hover:text-white px-4 py-2 transition-colors duration-200"
            href="/dashboard/shop/register"
          >
            For Merchants
          </Link>
          <Link
            className="text-white/60 text-sm font-medium hover:text-white px-4 py-2 transition-colors duration-200"
            href="/pricing"
          >
            Pricing
          </Link>
        </nav>

        <div className="flex items-center space-x-3">
          <Show when="signed-out">
            <Link 
              className="hidden md:flex text-white/70 text-sm font-medium hover:text-white px-4 py-2 transition-colors" 
              href="/login"
            >
              Log in
            </Link>
            <Link
              className="group relative inline-flex items-center gap-2 bg-gradient-to-tr from-[#FF3E00] to-[#FF8A00] text-white px-5 py-2.5 rounded-full text-sm font-bold active:scale-95 transition-all shadow-[0_0_20px_rgba(255,62,0,0.3)] hover:shadow-[0_0_30px_rgba(255,62,0,0.5)]"
              href="/signup"
            >
              <User className="w-4 h-4" />
              <span>Get Started</span>
              <div className="absolute inset-0 rounded-full ring-2 ring-white/20 scale-100 group-hover:scale-105 transition-all opacity-0 group-hover:opacity-100"></div>
            </Link>
          </Show>
          <Show when="signed-in">
            <Link 
              href="/sync" 
              className="hidden md:flex text-white/70 text-sm font-bold hover:text-white px-4 py-2 transition-colors border border-white/10 rounded-full bg-white/5 mr-2"
            >
              Dashboard
            </Link>
            <UserButton appearance={{
              elements: { userButtonAvatarBox: "w-10 h-10 border-2 border-[#FF3E00] shadow-[0_0_15px_rgba(255,62,0,0.4)]" }
            }} />
          </Show>
        </div>
      </div>
    </motion.header>
  );
}
