import { motion } from "motion/react";
import { X, Zap, Cpu, Shield, Gauge, Compass, Hourglass } from "lucide-react";

interface SpecsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SpecsPanel({ isOpen, onClose }: SpecsPanelProps) {
  if (!isOpen) return null;

  const specs = [
    {
      icon: <Zap className="w-5 h-5 text-white" />,
      label: "Power Output",
      value: "1,950 HP",
      desc: "Quad electric motors with independent active torque vectoring.",
    },
    {
      icon: <Hourglass className="w-5 h-5 text-white" />,
      label: "0 - 60 MPH",
      value: "1.72 Seconds",
      desc: "Unmatched instant launch acceleration in drag-optimized mode.",
    },
    {
      icon: <Gauge className="w-5 h-5 text-white" />,
      label: "Top Speed",
      value: "280 MPH",
      desc: "Electronically limited for ultimate high-speed stability.",
    },
    {
      icon: <Compass className="w-5 h-5 text-white" />,
      label: "Range (EPA)",
      value: "540 Miles",
      desc: "Next-gen solid-state battery cells with ultra-dense energy capacity.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-white" />,
      label: "AI Copilot System",
      value: "Aurora OS v4.2",
      desc: "Full Level 5 autonomous driving engine powered by dual neural chips.",
    },
    {
      icon: <Shield className="w-5 h-5 text-white" />,
      label: "Chassis Material",
      value: "Carbon Monocoque",
      desc: "Formula-1 grade weave pattern for maximum strength and lightness.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8"
      id="specs-panel-overlay"
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="w-full max-w-4xl bg-[#090909] border border-white/10 rounded-2xl p-6 md:p-10 relative overflow-hidden"
        id="specs-panel-content"
      >
        {/* Decorative corner grid background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all text-white focus:outline-none"
          id="close-specs-button"
          aria-label="Close specifications"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2 font-mono">
            AURORA X1 / SPECIFICATIONS
          </p>
          <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-white">
            THE ZENITH OF ELECTRIC ENGINEERING
          </h2>
          <div className="w-12 h-[1px] bg-white mt-4 mx-auto md:mx-0" />
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8">
          {specs.map((spec, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04] transition-all group"
              id={`spec-item-${idx}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                  {spec.icon}
                </div>
                <span className="text-xs font-mono uppercase tracking-[0.15em] text-white/60">
                  {spec.label}
                </span>
              </div>
              <div className="text-2xl font-bold tracking-tight text-white mb-2 font-sans">
                {spec.value}
              </div>
              <p className="text-xs text-white/40 leading-relaxed font-sans">
                {spec.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footer info */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-white/5 gap-4">
          <p className="text-xs text-white/30 text-center md:text-left font-sans">
            * All figures represent engineering prototypes and are subject to minor modifications prior to series production.
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-white text-black text-xs font-mono uppercase tracking-wider font-bold rounded-full hover:bg-neutral-200 active:scale-95 transition-all"
            id="close-specs-panel-cta"
          >
            Acknowledge Specs
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
