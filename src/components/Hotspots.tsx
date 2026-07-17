import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Info, Sparkles, Cpu, Eye, ShieldAlert } from "lucide-react";

interface HotspotType {
  id: number;
  x: string;
  y: string;
  title: string;
  detail: string;
  icon: React.ReactNode;
}

export default function Hotspots() {
  const [activeId, setActiveId] = useState<number | null>(null);

  const hotspots: HotspotType[] = [
    {
      id: 1,
      x: "18%",
      y: "40%",
      title: "Flow-Ribbed Hood Elements",
      detail: "Form-matched computational fluid dynamic ribs that guide high-speed air currents directly over the low-slung canopy.",
      icon: <Sparkles className="w-4 h-4 text-white" />,
    },
    {
      id: 2,
      x: "48%",
      y: "32%",
      title: "Monocoque Glass Cockpit",
      detail: "Ultra-strengthened continuous composite windshield that offers 360° panoramic viewing with built-in AR navigation elements.",
      icon: <Eye className="w-4 h-4 text-white" />,
    },
    {
      id: 3,
      x: "36%",
      y: "55%",
      title: "Active LED Grille",
      detail: "Intelligent front lighting array that communicates autonomous driving intent directly to other vehicles and pedestrians.",
      icon: <Cpu className="w-4 h-4 text-white" />,
    },
    {
      id: 4,
      x: "72%",
      y: "64%",
      title: "Carbon-Weave Air Intake",
      detail: "Integrated side scoops that funnel direct airflow to the dual high-performance solid-state battery cooling blocks.",
      icon: <ShieldAlert className="w-4 h-4 text-white" />,
    },
  ];

  return (
    <div className="absolute inset-0 z-10 pointer-events-none" id="hotspots-container">
      {hotspots.map((hotspot) => {
        const isActive = activeId === hotspot.id;

        return (
          <div
            key={hotspot.id}
            style={{ left: hotspot.x, top: hotspot.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
            id={`hotspot-node-${hotspot.id}`}
          >
            {/* Pulsing ring indicator */}
            <button
              onClick={() => setActiveId(isActive ? null : hotspot.id)}
              onMouseEnter={() => setActiveId(hotspot.id)}
              onMouseLeave={() => setActiveId(null)}
              className="relative flex items-center justify-center w-6 h-6 rounded-full bg-black/80 border border-white/50 text-white hover:border-white hover:scale-115 transition-all focus:outline-none"
              aria-label={`Explore ${hotspot.title}`}
              id={`hotspot-btn-${hotspot.id}`}
            >
              <span className="absolute inline-flex h-full w-full rounded-full bg-white/20 animate-ping opacity-75" />
              <Info className="w-3.5 h-3.5" />
            </button>

            {/* Hover details bubble */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 w-64 md:w-80 p-4 bg-black/95 border border-white/20 rounded-xl shadow-2xl backdrop-blur-md z-30"
                  id={`hotspot-tooltip-${hotspot.id}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1 rounded bg-white/10">{hotspot.icon}</div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      {hotspot.title}
                    </h4>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed font-sans">
                    {hotspot.detail}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
