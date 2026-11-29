import React from 'react';
import { ChevronUp, ShieldCheck } from 'lucide-react';

export default function Footer({ onOpenAdmin }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#070709] py-8 sm:py-10 text-neutral-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
        
        {/* Left Side: Brand Logo & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-[#f5a623]/60 bg-[#0d0e14] shadow-[0_0_10px_rgba(245,166,35,0.4)] shrink-0">
              <img
                src="/images/logo-nav.png"
                alt="Hassan Qurban Logo"
                className="w-full h-full object-cover scale-105"
              />
            </div>
            <span className="font-heading font-extrabold text-xs sm:text-sm tracking-[0.16em] text-white uppercase">
              HASSAN <span className="font-bold text-[#f5a623]">QURBAN</span>
            </span>
          </div>
          <span className="hidden sm:inline text-neutral-600">|</span>
          <span className="text-[11px] text-neutral-500">
            &copy; 2026 Hassan Qurban. All rights reserved.
          </span>
        </div>

        {/* Center: Brand Tagline */}
        <div className="flex items-center gap-3 text-xs tracking-wider text-neutral-400 font-medium">
          <span className="hover:text-white transition-colors">Build</span>
          <span className="text-[#f5a623] text-sm">•</span>
          <span className="hover:text-white transition-colors">Create</span>
          <span className="text-[#f5a623] text-sm">•</span>
          <span className="hover:text-white transition-colors">Grow</span>
        </div>

        {/* Right Side: Links & Scroll to top */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-[11px] text-neutral-400">
            <a href="#work" className="hover:text-[#f5a623] transition-colors">
              Projects
            </a>
            <span className="text-neutral-700">|</span>
            <a href="#contact" className="hover:text-[#f5a623] transition-colors">
              Request Work
            </a>
            <span className="text-neutral-700">|</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 text-[#f5a623]/90 hover:text-[#f5a623] font-medium transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </button>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:bg-[#f5a623] hover:text-black hover:border-[#f5a623] text-neutral-300 flex items-center justify-center transition-all duration-300 shadow-md group active:scale-95 cursor-pointer"
          >
            <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </button>
        </div>

      </div>
    </footer>
  );
}
