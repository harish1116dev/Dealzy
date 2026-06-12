"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { SiteHeader } from "@/components/SiteHeader";
import { Store, Tag, MapPin, Zap, Navigation, MoveRight, ChevronRight, Map, Compass } from "lucide-react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="min-h-screen bg-[#070707] text-[#FAFAFA] font-sans selection:bg-[#FF3E00] selection:text-white" ref={containerRef}>
      <SiteHeader />

      {/* Hero Section with 3D Tilt & Parallax */}
      <main className="relative z-10 overflow-hidden">
        <section className="relative min-h-[90vh] flex flex-col justify-center pt-24 pb-20 md:pt-32 md:pb-32 px-6">
          {/* Animated Background Gradients & Glows */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <motion.div 
              style={{ y: y1 }}
              className="absolute top-[10%] left-[20%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#FF3E00]/30 to-[#9900FF]/20 blur-[120px] mix-blend-screen"
            />
             <motion.div 
              style={{ y: y2 }}
              className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-[#00D4FF]/20 to-[#FF3E00]/10 blur-[100px] mix-blend-screen"
            />
          </div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10 w-full items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ opacity, scale }}
              className="col-span-1 md:col-span-6 flex flex-col justify-center items-start"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium tracking-wide text-white mb-8 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#FF3E00] animate-pulse"></span>
                v2.3 Core Discovery Live
              </div>
              <h1 className="text-[3.5rem] md:text-[5.5rem] leading-[0.95] font-extrabold tracking-[-0.03em] mb-6 drop-shadow-sm">
                Find Deals. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF3E00] to-[#FF8A00]">
                  Near You.
                </span> <br />
                Right Now.
              </h1>
              <p className="text-xl md:text-2xl text-white/60 max-w-lg mb-10 font-light leading-relaxed">
                The Kinetic Curator of local commerce. Discover exclusive discounts and fresh arrivals from your neighborhood stores.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
                <Link href="/map">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="group relative inline-flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-xl font-bold text-lg overflow-hidden transition-colors hover:bg-gray-100 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                    <MapPin className="w-5 h-5" />
                    <span>Explore the Map</span>
                    <div className="absolute inset-0 rounded-xl ring-2 ring-transparent group-hover:ring-white/20 transition-all"></div>
                  </motion.div>
                </Link>
                <Link href="/dashboard/shop/register">
                   <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="group inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:border-white/30 hover:bg-white/5 transition-all backdrop-blur-sm">
                    <Store className="w-5 h-5" />
                    <span>Register a Shop</span>
                  </motion.div>
                </Link>
              </div>
            </motion.div>

            {/* Immersive 3D-like Composition Panel */}
            <div className="col-span-1 md:col-span-6 relative perspective-1000 mt-12 md:mt-0">
              <motion.div 
                initial={{ rotateY: 15, rotateX: 10, opacity: 0, scale: 0.8 }}
                animate={{ rotateY: -5, rotateX: 5, opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 p-4 shadow-2xl backdrop-blur-2xl transform-style-3d"
                 style={{ 
                   boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255,255,255,0.1) inset"
                 }}
              >
                {/* Floating Deal Card 1 */}
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                  className="absolute top-10 left-10 z-20 w-[240px] rounded-2xl bg-black/60 border border-white/10 p-5 backdrop-blur-xl shadow-2xl"
                  style={{ transform: "translateZ(50px)" }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                       <Store className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-1 rounded-md">LIVE</span>
                  </div>
                  <h3 className="font-bold text-lg leading-tight mb-1">Corner Coffee</h3>
                  <p className="text-sm text-white/50 mb-3">200m away • T-Nagar</p>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                    <div className="flex justify-between items-center text-sm">
                       <span className="text-white/60">Buy 1 Get 1</span>
                       <span className="font-black text-[#FF3E00]">Flash Deal</span>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Map UI Fake */}
                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
                  className="absolute bottom-10 right-10 z-10 w-[280px] h-[180px] rounded-2xl bg-[#111] border border-white/10 overflow-hidden shadow-2xl"
                  style={{ transform: "translateZ(30px)" }}
                >
                    {/* Fake Map Grid lines */}
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px'}}></div>
                    
                    {/* Glowing Pin */}
                    <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2">
                       <div className="relative">
                          <MapPin className="w-8 h-8 text-[#FF3E00] absolute -top-8 -left-4 z-10" />
                          <div className="w-4 h-4 bg-[#FF3E00]/40 rounded-full animate-ping absolute -top-6 -left-2 z-0"></div>
                       </div>
                    </div>
                    
                    <div className="absolute bottom-0 w-full p-3 bg-gradient-to-t from-black to-transparent backdrop-blur-[2px]">
                       <div className="bg-white/10 rounded-lg p-2 flex items-center justify-between border border-white/10 backdrop-blur-md">
                         <span className="text-xs font-semibold text-white/80">6 Deals Nearby</span>
                         <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                           <Navigation className="w-3 h-3 text-white" />
                         </div>
                       </div>
                    </div>
                </motion.div>
                
                {/* Visual Connector Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-30 z-0" xmlns="http://www.w3.org/2000/svg">
                   <path d="M 120 180 Q 200 150 240 220 T 360 250" stroke="#FF3E00" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                </svg>
              </motion.div>
            </div>

          </div>
        </section>

        {/* Categories Section - Glassmorphic Grid */}
        <section className="py-32 relative z-10 bg-black/40 border-y border-white/5 backdrop-blur-3xl">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-[#FF3E00] font-bold tracking-widest uppercase mb-3 block text-sm"
                >
                  Discovery Categories
                </motion.span>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-extrabold tracking-tight"
                >
                  Whatever you need, <br/><span className="text-white/40">discounted today.</span>
                </motion.h2>
              </div>
              <motion.div
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
              >
                  <Link href="/explore" className="group flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-6 py-3 hover:bg-white/10 transition-colors">
                    <span className="font-bold text-sm">View All Categories</span>
                    <div className="w-6 h-6 rounded-full bg-[#FF3E00] flex items-center justify-center group-hover:scale-110 transition-transform">
                       <MoveRight className="w-3 h-3 text-white" />
                    </div>
                  </Link>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 border border-white/5 rounded-3xl p-4 bg-white/[0.02] backdrop-blur-sm">
              {[
                { label: "Food & Drinks", color: "from-orange-500 to-red-500", delay: 0.1, icon: "🍔" },
                { label: "Fashion", color: "from-emerald-400 to-teal-500", delay: 0.2, icon: "👗" },
                { label: "Electronics", color: "from-blue-500 to-indigo-500", delay: 0.3, icon: "💻" },
                { label: "Grocery", color: "from-green-500 to-emerald-600", delay: 0.4, icon: "🛒" },
                { label: "Salon & Spa", color: "from-pink-500 to-rose-500", delay: 0.5, icon: "✂️" },
                { label: "Jewellery", color: "from-yellow-400 to-orange-500", delay: 0.6, icon: "💍" },
              ].map((cat, i) => (
                <motion.div
                  key={cat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: cat.delay, duration: 0.5 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group cursor-pointer relative bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center overflow-hidden hover:bg-white/10 transition-colors"
                >
                  <div className={`absolute inset-0 bg-gradient-to-b ${cat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    {cat.icon}
                  </div>
                  <span className="font-semibold text-white/90 group-hover:text-white transition-colors">{cat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Highlights section with Scroll Progress */}
        <section className="py-32 relative bg-[#070707] z-10 px-6">
           <div className="max-w-7xl mx-auto">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div className="sticky top-32 self-start hidden lg:block">
                   <h2 className="text-5xl font-extrabold mb-6 leading-tight">Zero Map Fees. <br/><span className="text-[#00D4FF]">Zero Compromise.</span></h2>
                   <p className="text-xl text-white/60 mb-8 max-w-md">Our revolutionary architecture combines OpenStreetMap, Leaflet, and Google Maps Navigation deep-links to provide a world-class experience without the enterprise API costs.</p>
                   
                   <div className="space-y-6">
                      {[ 
                        { title: "Precision Shop GPS Profiling", icon: Compass },
                        { title: "Direct Navigation Hand-offs", icon: Navigation },
                        { title: "Dynamic Product JSONB Storage", icon: Store }
                      ].map((item, idx) => (
                         <div key={idx} className="flex gap-4 items-start">
                           <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                              <item.icon className="w-5 h-5 text-[#00D4FF]" />
                           </div>
                           <div>
                             <h4 className="text-lg font-bold text-white/90">{item.title}</h4>
                           </div>
                         </div>
                      ))}
                   </div>
                </div>
                
                <div className="space-y-12">
                   {/* Scrollable effect cards */}
                   {[1,2,3].map((item) => (
                      <motion.div 
                        key={item}
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="bg-zinc-900/50 border border-white/10 rounded-[2rem] p-8 md:p-12 backdrop-blur-sm"
                        style={{
                           backgroundImage: `radial-gradient(circle at top right, rgba(255,255,255,0.03) 0%, transparent 60%)`
                        }}
                      >
                        <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-8">
                           {item === 1 ? <Zap className="text-yellow-400" /> : item === 2 ? <Map className="text-emerald-400" /> : <Tag className="text-rose-400" />}
                        </div>
                        <h3 className="text-3xl font-bold mb-4">{
                            item === 1 ? "Cloudinary Edge Acceleration" :
                            item === 2 ? "Live Real-Time Map Radar" :
                            "Mini Storefronts. Built-in."
                        }</h3>
                        <p className="text-white/60 text-lg leading-relaxed mb-8">
                           { item === 1 ? "Images are stored redundantly on Cloudinary and cached across CDN edge nodes for sub-second delivery to any user." : 
                             item === 2 ? "See exactly what deals surround you. Filter by category, scope, and flash status directly on the map interface." : 
                             "Every shop has its own digital product catalog hooked right into the map. Users browse the products before they even visit." }
                        </p>
                        
                      </motion.div>
                   ))}
                </div>
             </div>
           </div>
        </section>

        {/* Interactive CTA Section */}
        <section className="py-32 relative overflow-hidden px-6">
          <div className="absolute inset-0 bg-gradient-to-b from-[#070707] via-[#FF3E00]/10 to-[#070707] pointer-events-none z-0"></div>
          
          <div className="max-w-5xl mx-auto border border-white/10 rounded-[3rem] p-12 md:p-24 text-center relative z-10 bg-white/5 backdrop-blur-xl overflow-hidden group">
            
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:animate-[shimmer_2s_infinite]"></div>

            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg relative z-10">
              Ready to curate your next <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF3E00] to-orange-400">masterpiece deal?</span>
            </h2>
            <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto relative z-10">
               Join thousands of shops mapping their digital storefronts today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 relative z-10">
              <Link
                className="bg-[#FAFAFA] text-[#070707] text-lg px-10 py-5 rounded-2xl font-black hover:bg-gray-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.2)] flex items-center gap-2"
                href="/dashboard/shop/register"
              >
                Register Shop <ChevronRight className="w-5 h-5" />
              </Link>
              <span className="text-white/40 font-medium px-4">or</span>
              <Link
                className="bg-transparent border border-white/20 hover:bg-white/5 text-white text-lg px-10 py-5 rounded-2xl font-bold transition-all flex items-center gap-2"
                href="/map"
              >
                Explore Map
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0A0A0A] pt-20 pb-12 px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link className="text-2xl font-extrabold text-white mb-4 block" href="/">
              Dealzy<span className="text-[#FF3E00]">.</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">Connecting local shoppers with neighborhood stores dynamically.</p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-black mb-6 text-white/40">Discovery</h3>
            <ul className="space-y-4">
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm font-medium" href="/categories">Shop Categories</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm font-medium" href="/map">Live interactive Map</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm font-medium" href="/explore">Featured Deals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-black mb-6 text-white/40">Merchants</h3>
            <ul className="space-y-4">
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm font-medium" href="/dashboard/shop/register">Register Shop</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm font-medium" href="/dashboard/brand/register">Brand HQ Onboarding</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm font-medium" href="/pricing">Plans & Subscriptions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-black mb-6 text-white/40">Platform</h3>
            <ul className="space-y-4">
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm font-medium" href="#">Documentation</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm font-medium" href="#">Privacy & Legal</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-white/40 text-xs">© {new Date().getFullYear()} Dealzy Discovery Platform. All rights reserved.</p>
           <div className="flex gap-4">
              {/* Social icons could go here */}
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity">
                X
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
}
