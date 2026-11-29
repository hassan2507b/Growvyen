import React from 'react';
import { ArrowRight, UserCheck } from 'lucide-react';
import { SocialLinks } from './SocialIcons';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-8 overflow-hidden"
    >
      {/* Background Ambient Glows & Vector Waves */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Soft radial golden aura behind the portrait */}
        <div className="absolute top-1/4 right-[5%] w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] bg-[#f5a623]/15 rounded-full blur-[90px] sm:blur-[120px] animate-pulse-halo" />
        <div className="absolute top-1/3 left-[-10%] sm:left-[-5%] w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] bg-[#f5a623]/8 rounded-full blur-[100px] sm:blur-[140px]" />
        
        {/* Subtle decorative curved gold wave lines */}
        <svg
          className="absolute right-0 top-0 w-[350px] sm:w-[600px] h-full opacity-20 sm:opacity-25"
          viewBox="0 0 600 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M50 0C180 200 450 350 600 450"
            stroke="url(#goldGradient1)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <path
            d="M0 250C220 380 400 620 600 750"
            stroke="url(#goldGradient1)"
            strokeWidth="1.5"
          />
          <path
            d="M100 600C280 680 460 740 600 780"
            stroke="url(#goldGradient1)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="goldGradient1" x1="0" y1="0" x2="600" y2="800" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f5a623" stopOpacity="0.8" />
              <stop offset="1" stopColor="#d48b11" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full my-auto py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
            {/* Top Availability & Role Badge */}
            <div className="inline-flex items-center gap-2.5 mb-3 sm:mb-4 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-neutral-200 uppercase">
                Available for Hire • Wix Studio &amp; Full Stack
              </span>
            </div>

            {/* Main Title with Responsive Clamp Typography */}
            <h1 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl lg:text-[4.2rem] leading-[1.08] tracking-tight text-white mb-3 sm:mb-4">
              HASSAN <span className="text-[#f5a623] drop-shadow-[0_0_20px_rgba(245,166,35,0.4)]">QURBAN</span>
              <span className="block text-xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-white mt-1.5 sm:mt-2">
                Building Digital Experiences
              </span>
              <span className="block text-xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-white">
                That <span className="text-[#f5a623]">Matter.</span>
              </span>
            </h1>

            {/* Subtitle / Roles Badge */}
            <div className="text-xs sm:text-sm text-neutral-400 font-medium tracking-wide mb-6 sm:mb-8 flex flex-wrap justify-center lg:justify-start items-center gap-2 sm:gap-2.5">
              <span className="text-neutral-300">Web Designer</span>
              <span className="text-[#f5a623] text-xs">•</span>
              <span className="text-neutral-300">Full Stack &amp; Software</span>
              <span className="text-[#f5a623] text-xs">•</span>
              <span className="text-neutral-300">AI Specialist</span>
              <span className="text-[#f5a623] text-xs">•</span>
              <span className="text-neutral-300">SEO</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 sm:gap-4 mb-6 sm:mb-7 w-full sm:w-auto">
              <a
                href="#hire"
                className="group flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#ffb830] active:scale-95 text-black font-bold text-xs sm:text-sm px-6 sm:px-7 py-3 rounded-full shadow-[0_0_25px_rgba(245,166,35,0.4)] hover:shadow-[0_0_35px_rgba(245,166,35,0.6)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>

              <a
                href="#work"
                className="group flex items-center justify-center gap-2 border border-white/20 hover:border-[#f5a623]/80 bg-white/5 hover:bg-[#f5a623]/10 text-white hover:text-[#f5a623] font-medium text-xs sm:text-sm px-5 sm:px-6 py-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>View My Work</span>
              </a>

              <a
                href="#contact"
                className="group flex items-center justify-center gap-2 border border-[#f5a623]/30 hover:border-[#f5a623] bg-[#f5a623]/5 hover:bg-[#f5a623]/15 text-[#f5a623] font-medium text-xs sm:text-sm px-5 py-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Request Project</span>
                <UserCheck className="w-4 h-4" />
              </a>
            </div>

            {/* Authority Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-xl mb-6 sm:mb-7">
              {[
                { value: '4+ Yrs', label: 'Experience' },
                { value: '45+', label: 'Projects Shipped' },
                { value: '100%', label: 'Client Focus' },
                { value: '< 24h', label: 'Response Time' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2.5 text-center lg:text-left backdrop-blur-sm"
                >
                  <div className="font-heading font-black text-sm sm:text-base text-[#f5a623]">
                    {m.value}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-neutral-400 font-medium">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media Links */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <SocialLinks />
            </div>
          </div>

          {/* Right Hero Image Composition */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
            {/* Glowing Golden Circle Halo behind Hassan */}
            <div className="relative w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px] aspect-square flex items-center justify-center">
              {/* Outer Golden Neon Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-[#f5a623]/80 shadow-[0_0_40px_rgba(245,166,35,0.45),inset_0_0_30px_rgba(245,166,35,0.2)] animate-pulse-halo" />
              <div className="absolute -inset-2 rounded-full border border-[#f5a623]/30 blur-[2px]" />
              
              {/* Portrait Cutout / Crop with High Definition Enhancement */}
              <div className="relative w-[92%] h-[92%] rounded-full overflow-hidden flex items-end justify-center bg-gradient-to-b from-[#181924] via-[#0d0e14] to-[#070709] shadow-inner">
                <img
                  src="/images/hassan-hero-hd.png"
                  alt="Hassan Qurban - Web Designer & Full Stack Developer"
                  className="w-full h-full object-cover object-top scale-105 hover:scale-110 transition-transform duration-700 filter contrast-[1.08] brightness-[1.02]"
                  onError={(e) => {
                    e.currentTarget.src = "/images/hassan-hero.png";
                  }}
                />
              </div>

              {/* Dream Design Develop Script Typography */}
              <div className="absolute -top-3 -right-2 sm:-right-6 md:-right-8 z-20 pointer-events-none select-none text-right">
                <div className="font-script text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-[0_2px_12px_rgba(245,166,35,0.6)] leading-tight -rotate-6">
                  <span className="block text-neutral-100">Dream</span>
                  <span className="block text-[#f5a623] font-bold">Design</span>
                  <span className="block text-white">Develop</span>
                  {/* Subtle underline curve */}
                  <svg className="w-20 sm:w-26 md:w-28 h-3 sm:h-4 ml-auto text-[#f5a623]" viewBox="0 0 100 20" fill="none">
                    <path d="M5 12C35 4 70 8 95 14" stroke="#f5a623" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Mouse Scroll Indicator */}
      <div className="w-full flex justify-center items-center pt-4 sm:pt-2">
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="flex flex-col items-center group cursor-pointer p-2"
        >
          <div className="w-5 h-8 sm:h-9 rounded-full border border-neutral-500/50 group-hover:border-[#f5a623] flex items-start justify-center p-1 transition-colors duration-300">
            <div className="w-1.5 h-2 bg-[#f5a623] rounded-full animate-bounce shadow-[0_0_8px_rgba(245,166,35,0.9)]" />
          </div>
        </a>
      </div>
    </section>
  );
}
