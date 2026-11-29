import React from 'react';
import { ArrowRight, MessageSquare, Palette, Code2, Rocket } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      label: 'Discovery',
      title: 'Understanding Your Goals',
      description: 'Requirements gathering, audience research, and clear technical roadmap planning.',
      icon: MessageSquare,
    },
    {
      num: '02',
      label: 'Design',
      title: 'Crafting Modern UI/UX',
      description: 'Wireframing, brand-aligned luxury visuals, responsive layouts, and interactive flows.',
      icon: Palette,
    },
    {
      num: '03',
      label: 'Development',
      title: 'Engineering & Integration',
      description: 'Clean scalable code, database architecture, AI workflows, and speed optimization.',
      icon: Code2,
    },
    {
      num: '04',
      label: 'Launch',
      title: 'Deployment & Support',
      description: 'Cross-device QA testing, technical SEO setup, live launch, and ongoing maintenance.',
      icon: Rocket,
    },
  ];

  return (
    <section id="process" className="py-16 sm:py-20 relative border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">
                How We Work
              </span>
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white leading-tight">
              My <span className="text-[#f5a623]">Process</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-xs sm:text-sm text-neutral-400 max-w-sm leading-relaxed">
              A transparent, milestone-driven workflow from first conversation to launch.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#f5a623] bg-white/5 hover:bg-[#f5a623]/10 text-neutral-200 hover:text-[#f5a623] font-semibold text-xs px-5 py-2.5 rounded-full transition-all duration-300 group shrink-0"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#f5a623] group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </div>
        </div>

        {/* 4 Connected Step Cards */}
        <div className="relative">
          {/* Desktop Timeline Connector */}
          <div className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#f5a623]/10 via-[#f5a623]/50 to-[#f5a623]/10 pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="group rounded-2xl bg-gradient-to-b from-[#13141c]/95 to-[#0b0c10]/95 border border-white/10 hover:border-[#f5a623]/55 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(245,166,35,0.14)]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#161722] border border-white/15 group-hover:border-[#f5a623] group-hover:bg-[#f5a623]/15 flex items-center justify-center transition-all duration-300 shadow-md">
                        <Icon className="w-5 h-5 text-[#f5a623] group-hover:scale-110 transition-transform" />
                      </div>
                      <span className="font-heading font-black text-2xl text-white/15 group-hover:text-[#f5a623]/60 transition-colors">
                        {item.num}
                      </span>
                    </div>

                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#f5a623] mb-1">
                      {item.label}
                    </div>
                    <h3 className="font-heading font-bold text-base text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
