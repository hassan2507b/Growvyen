import React from 'react';
import { ArrowRight, MessageSquare, Palette, Code2, Rocket } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      step: '01. Discovery',
      title: 'Understanding Your Needs',
      description: 'Requirements gathering, market research, and strategic roadmap alignment.',
      icon: MessageSquare,
      highlight: false,
    },
    {
      step: '02. Design',
      title: 'Creating Modern Layouts',
      description: 'Wireframing, UI/UX aesthetics, responsive prototypes, and brand integration.',
      icon: Palette,
      highlight: false,
    },
    {
      step: '03. Development',
      title: 'Building Your Website',
      description: 'Clean coding, CMS integration, fast animations, and responsive optimization.',
      icon: Code2,
      highlight: true, // highlighted active in the original screenshot
    },
    {
      step: '04. Launch',
      title: 'Going Live & Support',
      description: 'Testing, domain setup, technical SEO checklist, and post-launch maintenance.',
      icon: Rocket,
      highlight: false,
    },
  ];

  return (
    <section id="process" className="py-14 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Heading & Button */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white mb-2 leading-tight">
              My <span className="text-[#f5a623]">Process</span>
            </h2>

            <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed mb-6">
              A transparent, streamlined, and results-driven workflow.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#f5a623] bg-white/5 hover:bg-[#f5a623]/10 text-neutral-200 hover:text-[#f5a623] font-medium text-xs sm:text-sm px-6 py-2.5 rounded-full transition-all duration-300 group shadow-sm"
            >
              <span>How It Works</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#f5a623] group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </div>

          {/* Right Column: Steps connected by line */}
          <div className="lg:col-span-9 relative">
            {/* Connecting golden line on desktop */}
            <div className="hidden md:block absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-gradient-to-r from-transparent via-[#f5a623]/60 to-transparent -z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 relative z-10">
              {steps.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center group cursor-default"
                  >
                    {/* Circle Icon with Pulse/Glow */}
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center mb-3.5 transition-all duration-300 ${
                        item.highlight
                          ? 'bg-[#181924] border-2 border-[#f5a623] shadow-[0_0_30px_rgba(245,166,35,0.5)] scale-110'
                          : 'bg-[#101117] border border-white/15 group-hover:border-[#f5a623]/70 group-hover:bg-[#f5a623]/10'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 transition-transform duration-300 group-hover:scale-110 ${
                          item.highlight ? 'text-[#f5a623]' : 'text-neutral-300 group-hover:text-[#f5a623]'
                        }`}
                      />
                    </div>

                    {/* Step Title & Description */}
                    <span
                      className={`text-xs font-bold mb-1 tracking-wide ${
                        item.highlight ? 'text-[#f5a623]' : 'text-white'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="text-xs text-neutral-300 font-medium mb-1">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-neutral-400 font-normal leading-relaxed max-w-[180px]">
                      {item.description}
                    </span>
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
