import React from 'react';
import { ArrowRight, Gem, MapPin, Mail, CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Gem,
      label: 'Experience',
      text: '4+ Years Experience',
    },
    {
      icon: MapPin,
      label: 'Location',
      text: 'Karachi, Pakistan',
    },
    {
      icon: Mail,
      label: 'Email',
      text: 'hassanwork.pk@gmail.com',
      href: 'mailto:hassanwork.pk@gmail.com',
    },
    {
      icon: CheckCircle2,
      label: 'Status',
      text: 'Available for Hire',
      isAvailable: true,
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 relative border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Main Glassmorphic Card Container */}
        <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#12131b]/95 via-[#0c0d12]/95 to-[#090a0d]/95 border border-[#f5a623]/25 p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-xl overflow-hidden group">
          {/* Subtle Golden Glow corner accent */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#f5a623]/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            {/* Left Column: Workspace / Code Image */}
            <div className="lg:col-span-4 rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 shadow-xl relative group/img">
              <div className="aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden bg-[#161720]">
                <img
                  src="/images/about-me.png"
                  alt="Hassan Qurban working on a laptop"
                  className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform duration-700 filter contrast-[1.05]"
                  onError={(e) => {
                    e.currentTarget.src = '/images/about-desk.png';
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-medium text-neutral-200">
                Code &bull; Create &bull; Innovate
              </div>
            </div>

            {/* Middle Column: Bio & CTA */}
            <div className="lg:col-span-5 flex flex-col justify-center text-left">
              <div className="inline-flex items-center gap-2 self-start mb-3 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse" />
                <span className="text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">
                  Who I Am
                </span>
              </div>

              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white">
                  About <span className="text-[#f5a623]">Me</span>
                </h2>
                <span className="w-10 sm:w-16 h-[2px] bg-[#f5a623] rounded-full" />
              </div>

              <p className="text-xs sm:text-[13px] md:text-sm text-neutral-300 leading-relaxed font-normal mb-5 sm:mb-6">
                I&apos;m Hassan Qurban, a passionate Web Designer, Full Stack Developer, and
                Software &amp; AI Engineer with expertise in modern web frameworks, AI integration,
                and custom software solutions. I turn bold ideas into scalable, high-performance,
                and visually stunning digital experiences that help businesses grow online.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 border border-[#f5a623]/40 hover:border-[#f5a623] bg-white/5 hover:bg-[#f5a623]/15 text-neutral-200 hover:text-[#f5a623] font-medium text-xs sm:text-sm px-5 sm:px-6 py-2.5 rounded-full transition-all duration-300 group/btn shadow-sm"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#f5a623] group-hover/btn:translate-x-1 transition-transform duration-200" />
                </a>
                <a
                  href="#hire"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#f5a623] hover:text-[#ffb830] px-3 py-2 transition-colors"
                >
                  <span>Hiring Options</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Key Stats / Facts */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-3.5 pt-4 sm:pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#f5a623]/30 transition-all duration-200"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#f5a623]/10 border border-[#f5a623]/25 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#f5a623]" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-xs sm:text-[13px] text-neutral-200 hover:text-[#f5a623] transition-colors truncate font-medium"
                        >
                          {item.text}
                        </a>
                      ) : (
                        <span className="text-xs sm:text-[13px] text-neutral-200 font-medium truncate flex items-center gap-1.5">
                          {item.text}
                          {item.isAvailable && (
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
