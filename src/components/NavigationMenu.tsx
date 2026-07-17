import { motion } from "motion/react";
import { X, ArrowUpRight, ShieldCheck, HelpCircle, PhoneCall, Layers, Award } from "lucide-react";

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSpecs: () => void;
}

export default function NavigationMenu({ isOpen, onClose, onOpenSpecs }: NavigationMenuProps) {
  if (!isOpen) return null;

  const menuItems = [
    {
      title: "Explore Aurora X1",
      subtitle: "The ultimate hypercar masterpiece",
      action: () => {
        onClose();
        onOpenSpecs();
      },
    },
    {
      title: "Reserve Allocation",
      subtitle: "Secure your bespoke manufacturing slot",
      link: "#reserve",
      icon: <Award className="w-4 h-4 text-white/50" />,
    },
    {
      title: "Design Heritage",
      subtitle: "Aerodynamics meet sculptural mastery",
      link: "#design",
      icon: <Layers className="w-4 h-4 text-white/50" />,
    },
    {
      title: "Bespoke Configurator",
      subtitle: "Tailor exterior titanium ribs and carbon hues",
      link: "#configurator",
      icon: <ShieldCheck className="w-4 h-4 text-white/50" />,
    },
    {
      title: "Contact Concierge",
      subtitle: "Our specialist team is at your disposal",
      link: "#contact",
      icon: <PhoneCall className="w-4 h-4 text-white/50" />,
    },
    {
      title: "Global Showrooms",
      subtitle: "Find virtual and physical ateliers",
      link: "#showrooms",
      icon: <HelpCircle className="w-4 h-4 text-white/50" />,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex flex-col md:flex-row"
      id="navigation-menu-overlay"
    >
      {/* Sidebar background graphics / branding */}
      <div className="hidden md:flex md:w-2/5 border-r border-white/5 flex-col justify-between p-12 relative overflow-hidden bg-gradient-to-b from-neutral-950 to-black">
        <div className="absolute inset-0 bg-radial-gradient from-white/[0.02] to-transparent pointer-events-none" />
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <svg className="w-8 h-8 text-white" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 15L85 80H70L50 42L30 80H15L50 15Z" fill="currentColor" />
          </svg>
          <span className="text-sm font-sans font-bold tracking-[0.3em] text-white">AURORA</span>
        </div>

        {/* Dynamic content */}
        <div>
          <p className="text-2xl font-bold text-white tracking-tight leading-snug mb-4">
            CRAFTING THE TOMORROW OF HIGH-PERFORMANCE TRANSPORTATION.
          </p>
          <div className="w-16 h-[2px] bg-white mb-6" />
          <p className="text-xs text-white/40 leading-relaxed font-sans max-w-sm">
            Each Aurora model is produced in highly restricted series. We prioritize cutting-edge computational design, solid-state cell architecture, and full autonomous cognitive piloting.
          </p>
        </div>

        {/* Footer legal */}
        <div className="text-xs text-white/30 font-mono tracking-wider">
          © 2026 AURORA AUTONOMOUS SYSTEMS. ALL RIGHTS RESERVED.
        </div>
      </div>

      {/* Main navigation links */}
      <div className="flex-1 flex flex-col justify-between p-8 md:p-16 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="self-end p-2 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all text-white focus:outline-none mb-8"
          id="close-navigation-button"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Links stack */}
        <div className="max-w-xl w-full mx-auto md:mx-0 flex-1 flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-6 font-mono">
            NAVIGATION INDEX
          </p>
          <div className="space-y-6 md:space-y-8">
            {menuItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group cursor-pointer border-b border-white/5 pb-4 md:pb-6"
                onClick={item.action ? item.action : onClose}
                id={`menu-item-${idx}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-white/80 transition-colors flex items-center gap-2">
                      {item.title}
                      {item.icon}
                    </h3>
                    <p className="text-xs text-white/40 mt-1 font-sans">
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="p-2 rounded-full border border-white/5 group-hover:border-white/20 group-hover:bg-white/5 transition-all">
                    <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-[2px] group-hover:translate-y-[-2px] transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Small screen brand note */}
        <div className="block md:hidden text-center text-xs text-white/30 font-mono mt-8">
          © 2026 AURORA AUTONOMOUS SYSTEMS
        </div>
      </div>
    </motion.div>
  );
}
