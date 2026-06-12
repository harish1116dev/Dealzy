"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { UserBottomNav } from "@/components/UserBottomNav";
import dynamic from 'next/dynamic';
import { motion, useAnimation, useMotionValue, useDragControls, PanInfo } from "framer-motion";
import { Search, MapPin, Compass, Navigation, ChevronUp, ChevronDown } from "lucide-react";
import { useLocationStore } from "@/lib/store";

const MapComponent = dynamic(() => import("@/components/MapComponent"), { ssr: false });

const ALL_CATEGORIES = ["All", "Food", "Fashion", "Electronics", "Pharmacy", "Salon", "Jewellery"] as const;

interface DealItem {
  id: string;
  pct: string;
  title: string;
  shop: string;
  tone: "flash" | "discount" | "loyalty";
  category: string;
}

const DUMMY_DEALS: DealItem[] = [
  { id: "d1", pct: "40% OFF", title: "Flash deal on biryani", shop: "Chennai Bites · 200m", tone: "flash", category: "Food" },
  { id: "d2", pct: "₹200 OFF", title: "Weekend salon combo", shop: "Glow Studio · 1.2 km", tone: "discount", category: "Salon" },
  { id: "d3", pct: "Stamp Card", title: "Collect 10 stamps → free coffee", shop: "Bean Corner · 400m", tone: "loyalty", category: "Food" },
  { id: "d4", pct: "30% OFF", title: "New arrivals flash sale", shop: "Style Street · 800m", tone: "flash", category: "Fashion" },
  { id: "d5", pct: "₹500 OFF", title: "Smart watch clearance", shop: "Tech Hub · 1.5 km", tone: "discount", category: "Electronics" },
];

const DUMMY_LOCATIONS = [
  { id: "1", lat: 13.0827, lng: 80.2707, title: "Chennai Bites", deal: "40% OFF Flash" },
  { id: "2", lat: 13.0900, lng: 80.2600, title: "Glow Studio", deal: "₹200 OFF" },
  { id: "3", lat: 13.0750, lng: 80.2800, title: "Bean Corner", deal: "Stamp Card" },
  { id: "4", lat: 13.0870, lng: 80.2650, title: "Style Street", deal: "30% OFF" },
  { id: "5", lat: 13.0800, lng: 80.2750, title: "Tech Hub", deal: "₹500 OFF" },
];

// Snap points for the bottom sheet (in pixels from bottom of screen)
const COLLAPSED_HEIGHT = 80;
const PEEK_RATIO = 0.35;
const EXPANDED_RATIO = 0.72;

type SheetState = "collapsed" | "peek" | "expanded";

export default function Page() {
  const [mapCenter, setMapCenter] = useState<[number, number]>([13.0827, 80.2707]);
  const [isLocating, setIsLocating] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sheetState, setSheetState] = useState<SheetState>("peek");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const { setLocation } = useLocationStore();
  const sheetRef = useRef<HTMLDivElement>(null);

  // Calculate snap heights based on window
  const getSnapHeight = useCallback((state: SheetState) => {
    if (typeof window === "undefined") return 300;
    const vh = window.innerHeight;
    switch (state) {
      case "collapsed": return COLLAPSED_HEIGHT;
      case "peek": return vh * PEEK_RATIO;
      case "expanded": return vh * EXPANDED_RATIO;
    }
  }, []);

  const [sheetHeight, setSheetHeight] = useState(300);

  useEffect(() => {
    setSheetHeight(getSnapHeight(sheetState));
  }, [sheetState, getSnapHeight]);

  // Recalculate on resize
  useEffect(() => {
    const onResize = () => setSheetHeight(getSnapHeight(sheetState));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [sheetState, getSnapHeight]);

  const handleLocateMe = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude, accuracy } = position.coords;
          setLocation(latitude, longitude, accuracy);
          setMapCenter([latitude, longitude]);
          setUserLocation({ lat: latitude, lng: longitude });
          setIsLocating(false);
        },
        (error) => {
          console.warn("Geolocation unavailable or denied: ", error.message);
          setIsLocating(false);
        },
        { enableHighAccuracy: true }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
      setIsLocating(false);
    }
  };

  useEffect(() => {
    handleLocateMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredDeals = activeCategory === "All"
    ? DUMMY_DEALS
    : DUMMY_DEALS.filter(d => d.category === activeCategory);

  const handleDragEnd = (_: any, info: PanInfo) => {
    const velocity = info.velocity.y;
    const offset = info.offset.y;
    
    // Fast swipe up → expand
    if (velocity < -300) {
      if (sheetState === "collapsed") setSheetState("peek");
      else setSheetState("expanded");
      return;
    }
    // Fast swipe down → collapse
    if (velocity > 300) {
      if (sheetState === "expanded") setSheetState("peek");
      else setSheetState("collapsed");
      return;
    }

    // Slow drag: choose nearest snap based on offset
    if (offset < -60) {
      if (sheetState === "collapsed") setSheetState("peek");
      else if (sheetState === "peek") setSheetState("expanded");
    } else if (offset > 60) {
      if (sheetState === "expanded") setSheetState("peek");
      else if (sheetState === "peek") setSheetState("collapsed");
    }
  };

  const cycleSheet = () => {
    if (sheetState === "collapsed") setSheetState("peek");
    else if (sheetState === "peek") setSheetState("expanded");
    else setSheetState("collapsed");
  };

  return (
    <div className="relative min-h-[100dvh] overflow-hidden bg-[#070707] text-white">
      
      {/* Map layer — fully interactive background */}
      <div className="absolute inset-0 z-0">
        <MapComponent 
          center={mapCenter} 
          locations={DUMMY_LOCATIONS} 
          userLocation={userLocation}
        />
      </div>

      {/* Floating Search Header */}
      <div className="relative z-10 px-4 pt-6 pointer-events-none">
        <div className="mx-auto max-w-3xl pointer-events-auto">
          <div className="rounded-[1.5rem] bg-black/60 backdrop-blur-2xl border border-white/10 px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#FF3E00] flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div className="font-black tracking-tight text-white/90">Deal Radar</div>
              </div>
              <Link className="h-10 px-4 rounded-full bg-white/10 flex items-center gap-2 hover:bg-white/20 transition-all text-sm font-bold" href="/search">
                <Search className="w-4 h-4" /> Search
              </Link>
            </div>
            
            {/* Category Filters */}
            <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {ALL_CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCategory(c)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[12px] font-bold transition-all ${
                    activeCategory === c 
                      ? "bg-[#FF3E00] text-white shadow-[0_0_12px_rgba(255,62,0,0.4)]" 
                      : "bg-white/5 border border-white/10 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Locate Button */}
      <div className="absolute right-6 z-20 pointer-events-auto" style={{ bottom: sheetHeight + 24 }}>
        <button 
          onClick={handleLocateMe}
          className={`w-14 h-14 rounded-full bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-xl hover:bg-[#FF3E00] transition-all ${isLocating ? 'animate-pulse' : ''}`}
        >
          {isLocating ? (
            <Compass className="w-6 h-6 text-white animate-spin" />
          ) : (
            <Navigation className="w-6 h-6 text-[#00D4FF]" />
          )}
        </button>
      </div>

      {/* Draggable Bottom Sheet */}
      <motion.div 
        ref={sheetRef}
        className="absolute inset-x-0 bottom-16 z-20 pointer-events-auto"
        animate={{ height: sheetHeight }}
        transition={{ type: "spring", damping: 30, stiffness: 350 }}
      >
        <div className="h-full mx-auto max-w-3xl bg-black/85 backdrop-blur-2xl rounded-t-[2rem] border-t border-x border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden">
          
          {/* Drag Handle */}
          <motion.div 
            className="flex-shrink-0 pt-3 pb-2 cursor-grab active:cursor-grabbing"
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0}
            onDragEnd={handleDragEnd}
          >
            <div className="flex justify-center mb-2">
              <div className="h-1.5 w-12 rounded-full bg-white/25" />
            </div>
            <div className="px-6 flex items-center justify-between" onClick={cycleSheet}>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#FF3E00]">
                Live Deals Around You
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-white/40">
                  {filteredDeals.length} {filteredDeals.length === 1 ? 'deal' : 'deals'}
                </span>
                {sheetState === "expanded" ? (
                  <ChevronDown className="w-4 h-4 text-white/40" />
                ) : (
                  <ChevronUp className="w-4 h-4 text-white/40" />
                )}
              </div>
            </div>
          </motion.div>

          {/* Deal Cards — scrollable area */}
          <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-4">
            {sheetState !== "collapsed" && (
              <div className="space-y-3 mt-2">
                {filteredDeals.length === 0 ? (
                  <div className="text-center py-8 text-white/40">
                    <div className="text-3xl mb-2">🔍</div>
                    <div className="text-sm font-medium">No deals found in this category</div>
                    <button 
                      className="mt-3 text-[#FF3E00] text-sm font-bold" 
                      onClick={() => setActiveCategory("All")}
                    >
                      Show all deals
                    </button>
                  </div>
                ) : (
                  filteredDeals.map((d, i) => (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * i }}
                      key={d.id}
                      className={`rounded-2xl border overflow-hidden p-4 flex items-center justify-between gap-4 ${
                        d.tone === "flash" ? "bg-white/5 border-[#FF3E00]/30" : 
                        d.tone === "loyalty" ? "bg-white/5 border-purple-500/30" : "bg-white/5 border-white/10"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className={`text-xl font-black tracking-tight tabular-nums ${
                          d.tone === "flash" ? "text-transparent bg-clip-text bg-gradient-to-r from-[#FF3E00] to-orange-400" : 
                          d.tone === "loyalty" ? "text-purple-400" : "text-[#00D4FF]"
                        }`}>
                          {d.pct}
                        </div>
                        <div className="font-bold text-white text-sm mt-0.5 truncate">{d.title}</div>
                        <div className="text-xs font-medium text-white/50 mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3 flex-shrink-0" /> {d.shop}
                        </div>
                      </div>
                      <Link
                        className={`h-10 px-5 rounded-xl font-bold whitespace-nowrap inline-flex items-center justify-center transition-transform hover:scale-105 shadow-lg text-sm flex-shrink-0 ${
                          d.tone === "flash" ? "bg-[#FF3E00] text-white" : 
                          d.tone === "loyalty" ? "bg-white text-black" : "bg-white/10 text-white backdrop-blur-md"
                        }`}
                        href={`/deal/${d.id}`}
                      >
                        Redeem
                      </Link>
                    </motion.div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <UserBottomNav />
    </div>
  );
}
