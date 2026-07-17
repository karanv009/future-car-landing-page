import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, Brain, Zap, Globe, Car, Gauge, Timer, Route, BatteryCharging, Hexagon, Cpu, Layers, Mic, Sparkles, Armchair, Volume2, Fingerprint, Mail, Github, Instagram, Twitter, Youtube, Linkedin } from "lucide-react";
import SpecsPanel from "./components/SpecsPanel";
import NavigationMenu from "./components/NavigationMenu";

export default function App() {
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div 
      className="min-h-screen bg-black text-white font-sans flex flex-col overflow-x-hidden select-none relative"
      id="app-container"
    >
      {/* Background pure black solid color */}
      <div className="absolute inset-0 bg-black -z-50" />

      {/* SECTION 1: FIRST FOLD (BANNER) */}
      <div className="min-h-screen flex flex-col justify-between relative" id="first-fold">
        {/* 1. Brand Header */}
        <header 
          className="w-full max-w-7xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between relative z-40 shrink-0"
          id="app-header"
        >
          {/* Logo Left */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => window.location.reload()}
            id="logo-brand"
          >
            <svg 
              className="w-7 h-7 text-white transition-transform group-hover:scale-105 duration-300" 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M50 15L85 80H70L50 42L30 80H15L50 15Z" fill="currentColor" />
            </svg>
            <span className="text-sm font-sans font-extrabold tracking-[0.35em] text-white">
              AURORA
            </span>
          </div>

          {/* Menu Right */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2 rounded-full border border-white/5 hover:border-white/30 hover:bg-white/5 transition-all text-white focus:outline-none"
            id="hamburger-menu-btn"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>
        </header>

        {/* 2. Main Content Container - Pure Typographic First-Fold Layout */}
        <main 
          className="flex-1 w-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-center relative z-10 overflow-hidden"
          id="main-content"
        >
          {/* Subtle load entrance animation wrapper with custom grouping to shift heading up and descriptions down */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full flex flex-col items-center justify-center max-w-4xl"
          >
            {/* Upper Group: Tagline and Heading (moved slightly upward) */}
            <div className="flex flex-col items-center space-y-6 md:space-y-8 mb-16 md:mb-24">
              {/* Tag Line */}
              <p 
                className="text-[10px] md:text-xs font-sans tracking-[0.45em] text-white font-semibold text-center uppercase"
                id="tagline-ai"
              >
                AI DRIVEN &nbsp;|&nbsp; ELECTRIC &nbsp;|&nbsp; AUTONOMOUS
              </p>

              {/* Core Title */}
              <h1 
                className="text-center text-white font-sans font-black tracking-tight uppercase leading-[1.05] flex flex-col"
                id="main-title"
              >
                <span className="text-3xl sm:text-5xl md:text-5xl lg:text-6xl font-black block">
                  THE FUTURE OF DRIVING
                </span>
                <span className="text-3xl sm:text-5xl md:text-5xl lg:text-6xl font-black mt-4 block text-white">
                  BEGINS HERE
                </span>
              </h1>
            </div>

            {/* Lower Group: Description and Categories (moved slightly downward) */}
            <div className="flex flex-col items-center space-y-8 md:space-y-10">
              {/* Dynamic Description Text */}
              <p 
                className="text-sm md:text-base max-w-2xl mx-auto text-white/80 leading-relaxed text-center font-sans tracking-wide px-4"
                id="desc-paragraph"
              >
                Introducing Aurora X1 — the world’s most intelligent electric hypercar engineered for the cities of tomorrow.
              </p>

              {/* Core Categories */}
              <div 
                className="text-[10px] md:text-xs uppercase tracking-[0.22em] text-white/70 flex flex-wrap justify-center items-center gap-x-6 gap-y-3 max-w-3xl mx-auto font-sans"
                id="categories-list"
              >
                <span>LUXURY</span>
                <span className="text-white/40">&bull;</span>
                <span>SUSTAINABILITY</span>
                <span className="text-white/40">&bull;</span>
                <span>AUTONOMOUS</span>
                <span className="text-white/40">&bull;</span>
                <span>PERFORMANCE</span>
              </div>
            </div>
          </motion.div>
        </main>

        {/* 3. Bottom CTA Action Area - Placed as the clean anchor point at the bottom of first fold */}
        <footer 
          className="w-full max-w-7xl mx-auto px-6 pb-12 pt-4 flex flex-col items-center justify-center relative z-20 shrink-0"
          id="app-footer"
        >
          <motion.button
            onClick={() => setIsSpecsOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-4 px-10 py-4.5 border border-white/30 hover:border-white bg-transparent text-white rounded-lg uppercase text-xs tracking-[0.25em] font-medium transition-all duration-300 cursor-pointer focus:outline-none"
            id="discover-cta-button"
          >
            <span>DISCOVER AURORA X1</span>
            <span className="text-lg leading-none font-light">&rarr;</span>
          </motion.button>

          {/* Small quick specs overlay */}
          <p className="text-[9px] uppercase tracking-[0.2em] text-white/30 mt-8 font-sans">
            LIMITLESS POWER &bull; 1,950 HP &bull; ACTIVE FLUID DYNAMICS
          </p>
        </footer>
      </div>

      {/* SECTION 2: SECOND FOLD (TECHNOLOGY SECTION - BALANCED FULL-WIDTH LAYOUT) */}
      <section 
        className="w-full border-t border-white/5 py-24 md:py-36 relative bg-black" 
        id="technology-section"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          
          {/* Header category with clean styling */}
          <div className="flex items-center gap-3 justify-center mb-5" id="tech-header-tag">
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-[10px] md:text-xs font-sans tracking-[0.45em] text-white font-semibold uppercase">
              TECHNOLOGY
            </span>
            <span className="w-6 h-[1px] bg-white/20" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-sans uppercase tracking-tight text-white leading-tight text-center mb-6" id="tech-title">
            TECHNOLOGY THAT EVOLVES WITH YOU
          </h2>

          {/* Description Subtext */}
          <p className="text-sm md:text-base text-white/70 leading-relaxed font-sans max-w-3xl text-center mb-16" id="tech-description">
            Every journey is powered by artificial intelligence, advanced engineering, and a seamless digital ecosystem that continuously learns and adapts.
          </p>

          {/* The 4 Premium Cards Grid - Symmetrical 4-column layout on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full" id="tech-cards-grid">
            
            {/* Card 1: AI CO-PILOT */}
            <div 
              className="group border border-white/10 hover:border-white/30 transition-all duration-500 rounded-2xl bg-white/[0.03] backdrop-blur-md shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] p-8 flex flex-col items-center justify-center text-center min-h-[300px] md:min-h-[350px] space-y-6 relative overflow-hidden"
              id="tech-card-ai"
            >
              <span className="absolute top-4 right-5 text-[8px] font-mono text-white/20 uppercase tracking-widest">v4.2</span>
              <div className="p-5 bg-white/[0.04] border border-white/5 rounded-2xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] transition-all duration-300">
                <Brain className="w-12 h-12 stroke-[1.1]" />
              </div>
              <div className="flex flex-col items-center">
                <h3 className="text-xs md:text-sm font-semibold tracking-[0.2em] text-white uppercase mb-3 font-sans">
                  AI CO-PILOT
                </h3>
                <div className="w-8 h-[1px] bg-white/10 group-hover:w-12 transition-all duration-300 mb-3" />
                <p className="text-[12px] md:text-xs text-white/50 leading-relaxed font-sans max-w-[220px]">
                  A self-learning driving assistant that predicts your needs before you ask.
                </p>
              </div>
            </div>

            {/* Card 2: INFINITE ENERGY */}
            <div 
              className="group border border-white/10 hover:border-white/30 transition-all duration-500 rounded-2xl bg-white/[0.03] backdrop-blur-md shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] p-8 flex flex-col items-center justify-center text-center min-h-[300px] md:min-h-[350px] space-y-6 relative overflow-hidden"
              id="tech-card-energy"
            >
              <span className="absolute top-4 right-5 text-[8px] font-mono text-white/20 uppercase tracking-widest">SOLID STATE</span>
              <div className="p-5 bg-white/[0.04] border border-white/5 rounded-2xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] transition-all duration-300">
                <Zap className="w-12 h-12 stroke-[1.1]" />
              </div>
              <div className="flex flex-col items-center">
                <h3 className="text-xs md:text-sm font-semibold tracking-[0.2em] text-white uppercase mb-3 font-sans">
                  INFINITE ENERGY
                </h3>
                <div className="w-8 h-[1px] bg-white/10 group-hover:w-12 transition-all duration-300 mb-3" />
                <p className="text-[12px] md:text-xs text-white/50 leading-relaxed font-sans max-w-[220px]">
                  Solid-state battery technology delivering over <span className="text-white font-semibold">1200 km</span> of intelligent range.
                </p>
              </div>
            </div>

            {/* Card 3: CONNECTED ECOSYSTEM */}
            <div 
              className="group border border-white/10 hover:border-white/30 transition-all duration-500 rounded-2xl bg-white/[0.03] backdrop-blur-md shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] p-8 flex flex-col items-center justify-center text-center min-h-[300px] md:min-h-[350px] space-y-6 relative overflow-hidden"
              id="tech-card-ecosystem"
            >
              <span className="absolute top-4 right-5 text-[8px] font-mono text-white/20 uppercase tracking-widest">INTEGRATED</span>
              <div className="p-5 bg-white/[0.04] border border-white/5 rounded-2xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] transition-all duration-300">
                <Globe className="w-12 h-12 stroke-[1.1]" />
              </div>
              <div className="flex flex-col items-center">
                <h3 className="text-xs md:text-sm font-semibold tracking-[0.2em] text-white uppercase mb-3 font-sans">
                  CONNECTED ECOSYSTEM
                </h3>
                <div className="w-8 h-[1px] bg-white/10 group-hover:w-12 transition-all duration-300 mb-3" />
                <p className="text-[12px] md:text-xs text-white/50 leading-relaxed font-sans max-w-[220px]">
                  Sync your home, phone, and vehicle into one unified experience.
                </p>
              </div>
            </div>

            {/* Card 4: AUTONOMOUS INTELLIGENCE */}
            <div 
              className="group border border-white/10 hover:border-white/30 transition-all duration-500 rounded-2xl bg-white/[0.03] backdrop-blur-md shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] p-8 flex flex-col items-center justify-center text-center min-h-[300px] md:min-h-[350px] space-y-6 relative overflow-hidden"
              id="tech-card-autonomous"
            >
              <span className="absolute top-4 right-5 text-[8px] font-mono text-white/20 uppercase tracking-widest">LEVEL 5</span>
              <div className="p-5 bg-white/[0.04] border border-white/5 rounded-2xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] transition-all duration-300">
                <Car className="w-12 h-12 stroke-[1.1]" />
              </div>
              <div className="flex flex-col items-center">
                <h3 className="text-xs md:text-sm font-semibold tracking-[0.2em] text-white uppercase mb-3 font-sans">
                  AUTONOMOUS INTELLIGENCE
                </h3>
                <div className="w-8 h-[1px] bg-white/10 group-hover:w-12 transition-all duration-300 mb-3" />
                <p className="text-[12px] md:text-xs text-white/50 leading-relaxed font-sans max-w-[220px]">
                  Level-5 autonomous driving with real-time environmental awareness.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: THIRD FOLD (VEHICLE SHOWCASE SPECIFICATIONS SECTION) */}
      <section 
        className="w-full border-t border-white/5 py-24 md:py-36 relative bg-black overflow-hidden" 
        id="specs-showcase-section"
      >
        {/* Decorative subtle ambient lights */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-white/[0.01] rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header bar */}
          <div className="flex justify-between items-center mb-16 md:mb-24" id="specs-section-header">
            <div className="flex items-center gap-3">
              <span className="text-[10px] md:text-xs font-sans font-semibold tracking-[0.4em] text-white/40 uppercase">
                VEHICLE SHOWCASE
              </span>
            </div>
            <span className="text-[10px] md:text-xs font-sans font-extrabold tracking-[0.35em] text-white/30 uppercase">
              AURORA
            </span>
          </div>

          {/* Section Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* LEFT COLUMN: Title, List & Quote */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-12 md:space-y-16" id="specs-left-column">
              <div>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans uppercase tracking-tight text-white leading-[1.1] mb-8" id="specs-showcase-title">
                  ENGINEERED <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/95 to-blue-400">WITHOUT LIMITS</span>
                </h2>
                
                {/* Thin glowing rule */}
                <div className="w-32 h-[1px] bg-gradient-to-r from-blue-500 via-blue-400/50 to-transparent mb-10 shadow-[0_1px_5px_rgba(59,130,246,0.3)]" />
                
                <div className="space-y-4 text-sm md:text-base text-white/60 font-sans tracking-wide leading-relaxed" id="specs-highlights">
                  <p className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    Every surface is sculpted for efficiency.
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    Every line is shaped by artificial intelligence.
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    Every drive feels effortless.
                  </p>
                </div>
              </div>

              {/* Elegant Quote Layout matching original design */}
              <div className="flex items-start gap-4 mt-12 md:mt-16" id="specs-quote-container">
                <span className="text-4xl md:text-5xl font-serif text-blue-500/60 leading-none select-none">&ldquo;</span>
                <div className="border-l border-white/10 pl-5 py-1">
                  <p className="text-sm md:text-base font-light italic text-white/80 leading-relaxed font-sans">
                    Luxury isn't added.<br />
                    It's engineered.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Premium Glassmorphic Specifications Card */}
            <div className="lg:col-span-6 flex justify-end w-full" id="specs-right-column">
              <div 
                className="w-full max-w-xl border border-white/15 rounded-3xl bg-white/[0.03] backdrop-blur-2xl shadow-[inset_0_1.5px_2px_0_rgba(255,255,255,0.08),0_25px_50px_-12px_rgba(0,0,0,0.8)] p-8 md:p-10 flex flex-col space-y-8 relative overflow-hidden"
                id="specs-glass-card"
              >
                {/* Glowing subtle line decoration at the top of the card */}
                <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent shadow-[0_0_15px_rgba(59,130,246,0.5)]" />

                {/* Heading */}
                <div className="text-center relative">
                  <span className="text-[10px] md:text-xs font-mono font-medium tracking-[0.4em] text-white/50 uppercase block">
                    SPECIFICATIONS
                  </span>
                  <div className="w-12 h-[1px] bg-white/10 mx-auto mt-3" />
                </div>

                {/* Specification List */}
                <div className="flex flex-col divide-y divide-white/5" id="specs-list">
                  
                  {/* Spec 1: Acceleration */}
                  <div className="py-4 md:py-5 flex items-center gap-6 group" id="spec-acceleration">
                    <div className="p-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] group-hover:border-white/20 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 shrink-0">
                      <Gauge className="w-6 h-6 stroke-[1.25] text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase block">
                        ACCELERATION
                      </span>
                      <span className="text-xs md:text-sm text-white/80 font-sans tracking-wide mt-1 block">
                        0&ndash;100 km/h in <span className="text-blue-400 font-semibold">1.9</span> Seconds
                      </span>
                    </div>
                  </div>

                  {/* Spec 2: Top Speed */}
                  <div className="py-4 md:py-5 flex items-center gap-6 group" id="spec-topspeed">
                    <div className="p-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] group-hover:border-white/20 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 shrink-0">
                      <Timer className="w-6 h-6 stroke-[1.25] text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase block">
                        TOP SPEED
                      </span>
                      <span className="text-xs md:text-sm text-white/80 font-sans tracking-wide mt-1 block">
                        420 km/h
                      </span>
                    </div>
                  </div>

                  {/* Spec 3: Range */}
                  <div className="py-4 md:py-5 flex items-center gap-6 group" id="spec-range">
                    <div className="p-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] group-hover:border-white/20 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 shrink-0">
                      <Route className="w-6 h-6 stroke-[1.25] text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase block">
                        RANGE
                      </span>
                      <span className="text-xs md:text-sm text-white/80 font-sans tracking-wide mt-1 block">
                        1200+ km
                      </span>
                    </div>
                  </div>

                  {/* Spec 4: Charging */}
                  <div className="py-4 md:py-5 flex items-center gap-6 group" id="spec-charging">
                    <div className="p-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] group-hover:border-white/20 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 shrink-0">
                      <BatteryCharging className="w-6 h-6 stroke-[1.25] text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase block">
                        CHARGING
                      </span>
                      <span className="text-xs md:text-sm text-white/80 font-sans tracking-wide mt-1 block">
                        10&ndash;80% in <span className="text-blue-400 font-semibold">12</span> Min
                      </span>
                    </div>
                  </div>

                  {/* Spec 5: Body */}
                  <div className="py-4 md:py-5 flex items-center gap-6 group" id="spec-body">
                    <div className="p-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] group-hover:border-white/20 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 shrink-0">
                      <Hexagon className="w-6 h-6 stroke-[1.25] text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase block">
                        BODY
                      </span>
                      <span className="text-xs md:text-sm text-white/80 font-sans tracking-wide mt-1 block">
                        Carbon Nano Composite
                      </span>
                    </div>
                  </div>

                  {/* Spec 6: Drive */}
                  <div className="py-4 md:py-5 flex items-center gap-6 group" id="spec-drive">
                    <div className="p-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white group-hover:scale-105 group-hover:bg-white/[0.08] group-hover:border-white/20 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 shrink-0">
                      <Cpu className="w-6 h-6 stroke-[1.25] text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase block">
                        DRIVE
                      </span>
                      <span className="text-xs md:text-sm text-white/80 font-sans tracking-wide mt-1 block">
                        AI Adaptive AWD
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: FOURTH FOLD (SMART INTERIOR SECTION) */}
      <section 
        className="w-full border-t border-white/5 py-24 md:py-36 relative bg-black overflow-hidden" 
        id="smart-interior-section"
      >
        {/* Decorative subtle ambient lights */}
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-white/[0.01] rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header bar */}
          <div className="flex justify-between items-center mb-16 md:mb-24" id="interior-section-header">
            <div className="flex items-center gap-3">
              <span className="text-[10px] md:text-xs font-sans font-semibold tracking-[0.4em] text-white/40 uppercase">
                SMART INTERIOR
              </span>
            </div>
            <span className="text-[10px] md:text-xs font-sans font-extrabold tracking-[0.35em] text-white/30 uppercase">
              AURORA
            </span>
          </div>

          {/* Section Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* LEFT COLUMN: Title, Description, and Feature Cards */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-12" id="interior-left-column">
              <div>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans uppercase tracking-tight text-white leading-[1.1] mb-8" id="interior-showcase-title">
                  YOUR PERSONAL <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/95 to-blue-400">DIGITAL SANCTUARY</span>
                </h2>
                
                {/* Thin glowing rule */}
                <div className="w-32 h-[1px] bg-gradient-to-r from-blue-500 via-blue-400/50 to-transparent mb-10 shadow-[0_1px_5px_rgba(59,130,246,0.3)]" />
                
                <p className="text-sm md:text-base text-white/60 font-sans tracking-wide leading-relaxed mb-12 max-w-xl" id="interior-highlights-text">
                  An interior where technology disappears and the experience takes over. Every detail responds naturally to your presence.
                </p>

                {/* 3x2 Grid of premium features */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="interior-features-grid">
                  
                  {/* Feature 1 */}
                  <div className="group border border-white/15 rounded-2xl bg-white/[0.03] backdrop-blur-xl shadow-[inset_0_1.5px_1.5px_0_rgba(255,255,255,0.08),0_8px_24px_rgba(0,0,0,0.4)] p-5 flex flex-col items-center text-center justify-center min-h-[165px] hover:border-white/30 hover:bg-white/[0.07] hover:scale-[1.02] transition-all duration-500" id="feat-holographic">
                    <Layers className="w-8 h-8 text-blue-400 stroke-[1.25] mb-3 group-hover:scale-105 transition-transform" />
                    <h4 className="text-[10px] font-bold tracking-[0.15em] text-white uppercase mb-1.5 font-sans">
                      HOLOGRAPHIC DASHBOARD
                    </h4>
                    <p className="text-[10px] text-white/40 font-sans leading-normal">
                      All information. Zero distraction.
                    </p>
                  </div>

                  {/* Feature 2 */}
                  <div className="group border border-white/15 rounded-2xl bg-white/[0.03] backdrop-blur-xl shadow-[inset_0_1.5px_1.5px_0_rgba(255,255,255,0.08),0_8px_24px_rgba(0,0,0,0.4)] p-5 flex flex-col items-center text-center justify-center min-h-[165px] hover:border-white/30 hover:bg-white/[0.07] hover:scale-[1.02] transition-all duration-500" id="feat-voice">
                    <Mic className="w-8 h-8 text-blue-400 stroke-[1.25] mb-3 group-hover:scale-105 transition-transform" />
                    <h4 className="text-[10px] font-bold tracking-[0.15em] text-white uppercase mb-1.5 font-sans">
                      VOICE & GESTURE
                    </h4>
                    <p className="text-[10px] text-white/40 font-sans leading-normal">
                      Control everything the natural way.
                    </p>
                  </div>

                  {/* Feature 3 */}
                  <div className="group border border-white/15 rounded-2xl bg-white/[0.03] backdrop-blur-xl shadow-[inset_0_1.5px_1.5px_0_rgba(255,255,255,0.08),0_8px_24px_rgba(0,0,0,0.4)] p-5 flex flex-col items-center text-center justify-center min-h-[165px] hover:border-white/30 hover:bg-white/[0.07] hover:scale-[1.02] transition-all duration-500" id="feat-lighting">
                    <Sparkles className="w-8 h-8 text-blue-400 stroke-[1.25] mb-3 group-hover:scale-105 transition-transform" />
                    <h4 className="text-[10px] font-bold tracking-[0.15em] text-white uppercase mb-1.5 font-sans">
                      AMBIENT LIGHTING
                    </h4>
                    <p className="text-[10px] text-white/40 font-sans leading-normal">
                      Lights that adapt to your mood.
                    </p>
                  </div>

                  {/* Feature 4 */}
                  <div className="group border border-white/15 rounded-2xl bg-white/[0.03] backdrop-blur-xl shadow-[inset_0_1.5px_1.5px_0_rgba(255,255,255,0.08),0_8px_24px_rgba(0,0,0,0.4)] p-5 flex flex-col items-center text-center justify-center min-h-[165px] hover:border-white/30 hover:bg-white/[0.07] hover:scale-[1.02] transition-all duration-500" id="feat-seating">
                    <Armchair className="w-8 h-8 text-blue-400 stroke-[1.25] mb-3 group-hover:scale-105 transition-transform" />
                    <h4 className="text-[10px] font-bold tracking-[0.15em] text-white uppercase mb-1.5 font-sans">
                      ZERO GRAVITY SEATING
                    </h4>
                    <p className="text-[10px] text-white/40 font-sans leading-normal">
                      Engineered for maximum comfort.
                    </p>
                  </div>

                  {/* Feature 5 */}
                  <div className="group border border-white/15 rounded-2xl bg-white/[0.03] backdrop-blur-xl shadow-[inset_0_1.5px_1.5px_0_rgba(255,255,255,0.08),0_8px_24px_rgba(0,0,0,0.4)] p-5 flex flex-col items-center text-center justify-center min-h-[165px] hover:border-white/30 hover:bg-white/[0.07] hover:scale-[1.02] transition-all duration-500" id="feat-audio">
                    <Volume2 className="w-8 h-8 text-blue-400 stroke-[1.25] mb-3 group-hover:scale-105 transition-transform" />
                    <h4 className="text-[10px] font-bold tracking-[0.15em] text-white uppercase mb-1.5 font-sans">
                      360° IMMERSIVE AUDIO
                    </h4>
                    <p className="text-[10px] text-white/40 font-sans leading-normal">
                      Sound that wraps around you.
                    </p>
                  </div>

                  {/* Feature 6 */}
                  <div className="group border border-white/15 rounded-2xl bg-white/[0.03] backdrop-blur-xl shadow-[inset_0_1.5px_1.5px_0_rgba(255,255,255,0.08),0_8px_24px_rgba(0,0,0,0.4)] p-5 flex flex-col items-center text-center justify-center min-h-[165px] hover:border-white/30 hover:bg-white/[0.07] hover:scale-[1.02] transition-all duration-500" id="feat-biometrics">
                    <Fingerprint className="w-8 h-8 text-blue-400 stroke-[1.25] mb-3 group-hover:scale-105 transition-transform" />
                    <h4 className="text-[10px] font-bold tracking-[0.15em] text-white uppercase mb-1.5 font-sans">
                      BIOMETRICS
                    </h4>
                    <p className="text-[10px] text-white/40 font-sans leading-normal">
                      Your car. Your profile. Your preferences.
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Image & Quote */}
            <div className="lg:col-span-6 flex flex-col items-center w-full" id="interior-right-column">
              {/* Glass container for the generated picture */}
              <div 
                className="w-full border border-white/15 rounded-3xl bg-white/[0.03] backdrop-blur-2xl p-2.5 shadow-[inset_0_1.5px_2px_0_rgba(255,255,255,0.1),0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden"
                id="interior-img-wrapper"
              >
                <img 
                  src="/src/assets/images/aurora_interior_1784052349344.jpg" 
                  alt="Aurora X1 Smart Interior Cockpit Sanctuary" 
                  className="w-full h-auto object-cover rounded-[18px] transition-transform duration-700 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Elegant Quote matching original blueprint exactly */}
              <div className="flex items-start gap-4 mt-8 self-start max-w-md ml-2" id="interior-quote-container">
                <span className="text-4xl md:text-5xl font-serif text-blue-500/60 leading-none select-none">&ldquo;</span>
                <div className="border-l border-white/10 pl-5 py-1">
                  <p className="text-sm md:text-base font-light italic text-white/80 leading-relaxed font-sans">
                    The cabin understands you <br />
                    before you touch a single button.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: DESIGN DETAILS (HIGH-FIDELITY AUTOMOTIVE GRID WITH GLASS EFFECT CARDS) */}
      <section 
        className="w-full border-t border-white/5 py-24 md:py-36 relative bg-black overflow-hidden" 
        id="design-details-section"
      >
        {/* Decorative subtle ambient glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/[0.03] rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/[0.01] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Heading matching original design exactly */}
          <div className="text-center mb-16 md:mb-24" id="design-section-header">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-blue-500/50" />
              <span className="text-[10px] md:text-xs font-sans font-bold tracking-[0.4em] text-blue-400 uppercase">
                ENGINEERED TO INSPIRE
              </span>
              <span className="w-8 h-[1px] bg-blue-500/50" />
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans uppercase tracking-tight text-white leading-tight mb-6" id="design-main-title">
              DESIGN IN EVERY DETAIL
            </h2>
            
            <p className="text-sm md:text-base text-white/50 font-sans tracking-wide leading-relaxed max-w-2xl mx-auto" id="design-subtitle">
              Every curve. Every light. Every element has a purpose. <br className="hidden sm:inline" />
              Crafted for the future. Designed to stand apart.
            </p>
          </div>

          {/* Design Cards Grid */}
          <div className="flex flex-col space-y-6 md:space-y-8" id="design-cards-container">
            
            {/* Top Row: Cards 01 & 02 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              
              {/* Card 01: Signature Front Grille */}
              <div 
                className="border border-white/15 rounded-3xl bg-white/[0.03] backdrop-blur-2xl p-6 md:p-8 shadow-[inset_0_1.5px_2px_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.7)] hover:border-white/30 hover:bg-white/[0.06] hover:scale-[1.01] transition-all duration-500 overflow-hidden flex flex-col md:flex-row items-center gap-6"
                id="design-card-01"
              >
                <div className="flex-1 space-y-4 text-left">
                  <span className="text-blue-400 font-mono text-xs font-semibold tracking-widest block">01</span>
                  <h3 className="text-lg md:text-xl font-bold font-sans uppercase tracking-wider text-white">
                    SIGNATURE <br className="hidden md:inline" />
                    FRONT GRILLE
                  </h3>
                  <div className="w-10 h-[1px] bg-blue-500/50" />
                  <p className="text-xs text-white/50 font-sans leading-relaxed">
                    Parametric grille design with active airflow channels that adapt for performance and efficiency.
                  </p>
                </div>
                
                <div className="w-full md:w-[220px] lg:w-[240px] aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shrink-0">
                  <img 
                    src="/src/assets/images/design_grille_fixed_1784054139853.jpg" 
                    alt="Signature Front Grille Detail" 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Card 02: Aerodynamic Side Air Intake */}
              <div 
                className="border border-white/15 rounded-3xl bg-white/[0.03] backdrop-blur-2xl p-6 md:p-8 shadow-[inset_0_1.5px_2px_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.7)] hover:border-white/30 hover:bg-white/[0.06] hover:scale-[1.01] transition-all duration-500 overflow-hidden flex flex-col md:flex-row items-center gap-6"
                id="design-card-02"
              >
                <div className="flex-1 space-y-4 text-left">
                  <span className="text-blue-400 font-mono text-xs font-semibold tracking-widest block">02</span>
                  <h3 className="text-lg md:text-xl font-bold font-sans uppercase tracking-wider text-white">
                    AERODYNAMIC <br className="hidden md:inline" />
                    SIDE AIR INTAKE
                  </h3>
                  <div className="w-10 h-[1px] bg-blue-500/50" />
                  <p className="text-xs text-white/50 font-sans leading-relaxed">
                    Sculpted airflow intakes channel air efficiently to cool the systems and enhance performance.
                  </p>
                </div>
                
                <div className="w-full md:w-[220px] lg:w-[240px] aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shrink-0">
                  <img 
                    src="/src/assets/images/design_intake_fixed_1784054155780.jpg" 
                    alt="Aerodynamic Side Air Intake Detail" 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

            </div>

            {/* Middle Row: Cards 03 & 04 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              
              {/* Card 03: Seamless Rear Light Bar */}
              <div 
                className="border border-white/15 rounded-3xl bg-white/[0.03] backdrop-blur-2xl p-6 md:p-8 shadow-[inset_0_1.5px_2px_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.7)] hover:border-white/30 hover:bg-white/[0.06] hover:scale-[1.01] transition-all duration-500 overflow-hidden flex flex-col md:flex-row items-center gap-6"
                id="design-card-03"
              >
                <div className="flex-1 space-y-4 text-left">
                  <span className="text-blue-400 font-mono text-xs font-semibold tracking-widest block">03</span>
                  <h3 className="text-lg md:text-xl font-bold font-sans uppercase tracking-wider text-white">
                    SEAMLESS <br className="hidden md:inline" />
                    REAR LIGHT BAR
                  </h3>
                  <div className="w-10 h-[1px] bg-blue-500/50" />
                  <p className="text-xs text-white/50 font-sans leading-relaxed">
                    Full-width LED light bar with AURORA signature illumination for a striking futuristic presence.
                  </p>
                </div>
                
                <div className="w-full md:w-[220px] lg:w-[240px] aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shrink-0">
                  <img 
                    src="/src/assets/images/design_rear_fixed_1784054172572.jpg" 
                    alt="Seamless Rear Light Bar Detail" 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Card 04: Futuristic Wheel Design */}
              <div 
                className="border border-white/15 rounded-3xl bg-white/[0.03] backdrop-blur-2xl p-6 md:p-8 shadow-[inset_0_1.5px_2px_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.7)] hover:border-white/30 hover:bg-white/[0.06] hover:scale-[1.01] transition-all duration-500 overflow-hidden flex flex-col md:flex-row items-center gap-6"
                id="design-card-04"
              >
                <div className="flex-1 space-y-4 text-left">
                  <span className="text-blue-400 font-mono text-xs font-semibold tracking-widest block">04</span>
                  <h3 className="text-lg md:text-xl font-bold font-sans uppercase tracking-wider text-white">
                    FUTURISTIC <br className="hidden md:inline" />
                    WHEEL DESIGN
                  </h3>
                  <div className="w-10 h-[1px] bg-blue-500/50" />
                  <p className="text-xs text-white/50 font-sans leading-relaxed">
                    Aero-optimized turbine wheels reduce drag while delivering exceptional stability and style.
                  </p>
                </div>
                
                <div className="w-full md:w-[220px] lg:w-[240px] aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shrink-0">
                  <img 
                    src="/src/assets/images/design_wheel_fixed_1784054189910.jpg" 
                    alt="Futuristic Wheel Design Detail" 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

            </div>

            {/* Bottom Row: Full Width Card 05 */}
            <div 
              className="border border-white/15 rounded-3xl bg-white/[0.03] backdrop-blur-2xl p-6 md:p-8 lg:p-10 shadow-[inset_0_1.5px_2px_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.7)] hover:border-white/30 hover:bg-white/[0.06] hover:scale-[1.01] transition-all duration-500 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              id="design-card-05"
            >
              <div className="lg:col-span-4 space-y-4 text-left">
                <span className="text-blue-400 font-mono text-xs font-semibold tracking-widest block">05</span>
                <h3 className="text-xl md:text-2xl font-bold font-sans uppercase tracking-wider text-white">
                  PANORAMIC <br className="hidden lg:inline" />
                  GLASS CANOPY
                </h3>
                <div className="w-10 h-[1px] bg-blue-500/50" />
                <p className="text-xs md:text-sm text-white/50 font-sans leading-relaxed">
                  Seamless glass canopy blends with the body, offering an open, connected driving experience.
                </p>
              </div>
              
              <div className="lg:col-span-8 w-full aspect-[21/9] rounded-2xl overflow-hidden border border-white/10">
                <img 
                  src="/src/assets/images/design_canopy_fixed_1784054206173.jpg" 
                  alt="Panoramic Glass Canopy Detail" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 5: FOOTER (BRAND NEW HIGH-FIDELITY FOOTER WITH GLASS EFFECT CARDS) */}
      <footer 
        className="w-full bg-black border-t border-white/5 pt-24 pb-16 relative overflow-hidden" 
        id="main-site-footer"
      >
        {/* Subtle top ambient glowing light bar */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 md:w-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue-500/60 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.6)]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-500/[0.02] rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          
          {/* 5-Column Navigation Grid + Brand Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
            
            {/* BRAND PANEL - COLUMN 1 */}
            <div className="lg:col-span-3 flex flex-col space-y-6" id="footer-brand-column">
              <div className="flex items-center gap-3">
                <svg className="w-9 h-9 text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 15L85 80H70L50 42L30 80H15L50 15Z" fill="currentColor" />
                </svg>
                <span className="text-xl font-sans font-black tracking-[0.25em] text-white">AURORA</span>
              </div>
              
              <div className="text-blue-400 font-bold tracking-[0.18em] uppercase text-[10px] md:text-xs font-sans">
                REDEFINING MOBILITY FOR TOMORROW.
              </div>
              
              <p className="text-white/50 text-xs leading-relaxed max-w-xs font-sans font-light">
                Aurora Motors is an innovation-driven automotive company building the future of intelligent, sustainable and luxury mobility.
              </p>
            </div>

            {/* NAVIGATION LINKS - COLUMNS 2 TO 6 */}
            <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8" id="footer-links-grid">
              {[
                {
                  title: "PRODUCTS",
                  links: ["All Vehicles", "Electric Series", "Concept Models", "Performance", "Compare Models", "Accessories"]
                },
                {
                  title: "TECHNOLOGY",
                  links: ["AI Intelligence", "Autonomous Drive", "Battery Technology", "Connectivity", "Safety Systems", "Over-The-Air Updates"]
                },
                {
                  title: "INNOVATION",
                  links: ["Our Vision", "Design Philosophy", "Future Mobility", "Sustainability", "Research & Development", "Partnerships"]
                },
                {
                  title: "COMPANY",
                  links: ["About Aurora", "Careers", "Media Center", "Investors", "Newsroom", "Contact Us"]
                },
                {
                  title: "SUPPORT",
                  links: ["Help Center", "Service & Maintenance", "Warranty", "Find a Dealer", "Downloads", "FAQs"]
                }
              ].map((col, idx) => (
                <div key={idx} className="flex flex-col space-y-4" id={`footer-col-${col.title.toLowerCase()}`}>
                  <h4 className="text-white font-bold tracking-[0.18em] text-[11px] md:text-xs font-sans border-b border-white/5 pb-2">
                    {col.title}
                  </h4>
                  <ul className="flex flex-col space-y-2.5">
                    {col.links.map((link, lIdx) => (
                      <li key={lIdx}>
                        <a 
                          href="#" 
                          className="text-white/40 hover:text-blue-400 text-xs transition-colors duration-200 font-sans font-medium"
                          onClick={(e) => e.preventDefault()}
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>

          {/* STAY AHEAD OF THE FUTURE: Glassmorphic Newsletter and Social Follow Card */}
          <div 
            className="border border-white/10 rounded-2xl bg-white/[0.02] backdrop-blur-xl p-8 md:p-10 shadow-[inset_0_1.5px_1.5px_0_rgba(255,255,255,0.08),0_15px_35px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row items-center justify-between gap-8 mb-16"
            id="footer-subscription-glass-card"
          >
            {/* Left: Heading and description with elegant Mail/Inbox Icon */}
            <div className="flex items-center gap-5 w-full lg:w-auto" id="sub-left">
              <div className="p-4 bg-white/[0.04] border border-white/10 rounded-xl text-blue-400 shrink-0 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
                <Mail className="w-6 h-6 stroke-[1.25]" />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs md:text-sm tracking-[0.18em] uppercase font-sans mb-1">
                  STAY AHEAD OF THE FUTURE
                </h4>
                <p className="text-white/50 text-xs font-sans leading-relaxed">
                  Subscribe for the latest updates, launches and innovations.
                </p>
              </div>
            </div>

            {/* Middle: Premium Email Input form with subtle glass borders */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) {
                  setSubscribed(true);
                  setTimeout(() => setSubscribed(false), 4000);
                  setEmail("");
                }
              }}
              className="flex items-center w-full lg:max-w-md border border-white/10 rounded-xl bg-black/40 p-1.5 focus-within:border-blue-500/50 transition-colors"
              id="sub-form"
            >
              <input 
                type="email" 
                placeholder={subscribed ? "Thank you for subscribing!" : "Enter your email"}
                disabled={subscribed}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none font-sans"
                required
              />
              <button 
                type="submit" 
                className="px-6 py-2.5 border border-white/10 hover:border-white/20 bg-white/[0.03] hover:bg-white/[0.08] text-white rounded-lg uppercase text-[10px] tracking-[0.15em] font-semibold transition-all duration-300 flex items-center gap-2 group cursor-pointer shrink-0"
              >
                <span>{subscribed ? "SUBSCRIBED" : "SUBSCRIBE"}</span>
                <span className="text-xs transition-transform group-hover:translate-x-1">&rarr;</span>
              </button>
            </form>

            {/* Right: Social Follow circular icons with glass look & hover states */}
            <div className="flex flex-col sm:flex-row items-center gap-6 w-full lg:w-auto justify-between lg:justify-end" id="sub-socials">
              <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white/40 uppercase font-sans whitespace-nowrap">
                FOLLOW AURORA
              </span>
              <div className="flex items-center gap-3">
                {[
                  { icon: <Github className="w-4 h-4" />, url: "https://github.com" },
                  { icon: <Instagram className="w-4 h-4" />, url: "https://instagram.com" },
                  { icon: <Twitter className="w-4 h-4" />, url: "https://twitter.com" },
                  { icon: <Youtube className="w-4 h-4" />, url: "https://youtube.com" },
                  { icon: <Linkedin className="w-4 h-4" />, url: "https://linkedin.com" }
                ].map((social, idx) => (
                  <a 
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.02] hover:bg-white/[0.08] hover:border-white/30 text-white/60 hover:text-blue-400 flex items-center justify-center transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03)] hover:scale-105"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Copyright and legal links */}
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6" id="footer-bottom-row">
            
            {/* Left Copyright */}
            <p className="text-[10px] md:text-xs font-sans text-white/30 tracking-wide order-3 md:order-1 text-center md:text-left">
              &copy; 2035 Aurora Motors. All rights reserved.
            </p>

            {/* Center: Stylized glowing brand center piece with blue lines */}
            <div className="flex items-center justify-center order-1 md:order-2 shrink-0 w-full md:w-auto relative" id="brand-center-piece">
              {/* Left glowing line */}
              <div className="hidden md:block w-32 h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-blue-500/60" />
              
              {/* Shield wrapper for Logo */}
              <div className="mx-6 p-2 border border-white/10 rounded-xl bg-white/[0.02] backdrop-blur-md shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05),0_0_15px_rgba(59,130,246,0.2)] text-white flex items-center justify-center hover:border-white/30 transition-colors duration-300">
                <svg className="w-4 h-4 text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 15L85 80H70L50 42L30 80H15L50 15Z" fill="currentColor" />
                </svg>
              </div>

              {/* Right glowing line */}
              <div className="hidden md:block w-32 h-[1px] bg-gradient-to-l from-transparent via-blue-500/30 to-blue-500/60" />
            </div>

            {/* Right legal links */}
            <div className="flex items-center gap-6 text-[10px] md:text-xs font-sans font-medium text-white/30 order-2 md:order-3">
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-blue-400 transition-colors">Privacy Policy</a>
              <span className="text-white/10">|</span>
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-blue-400 transition-colors">Terms of Service</a>
              <span className="text-white/10">|</span>
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-blue-400 transition-colors">Cookie Policy</a>
            </div>

          </div>

        </div>
      </footer>

      {/* Interactive Specs Detail Overlay */}
      <AnimatePresence>
        {isSpecsOpen && (
          <SpecsPanel 
            isOpen={isSpecsOpen} 
            onClose={() => setIsSpecsOpen(false)} 
          />
        )}
      </AnimatePresence>

      {/* Navigation Drawer Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <NavigationMenu
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            onOpenSpecs={() => setIsSpecsOpen(true)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

