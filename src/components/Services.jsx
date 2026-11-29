import React from 'react';
import { ArrowRight, Monitor, TrendingUp, Bot, Layers, Sparkles, Cpu, CheckCircle2, Zap, ShieldCheck, MessageCircle } from 'lucide-react';

export default function Services({ onSelectService }) {
  const services = [
    {
      id: 'web-design',
      title: 'Web Design',
      titleHighlight: '',
      description: 'Modern, responsive, user-centric web design crafted for maximum conversions and impact.',
      features: ['UI/UX Design', 'Figma to Code', 'Mobile First'],
      icon: (
        <Monitor className="w-7 h-7 text-[#f5a623]" strokeWidth={1.75} />
      ),
    },
    {
      id: 'wix-studio',
      title: 'Wix Studio',
      titleHighlight: 'Wix',
      description: 'Bespoke, high-end Wix Studio websites with custom animations, CMS, and responsive layouts.',
      features: ['Custom Animations', 'CMS Architecture', 'Fast Loading'],
      icon: (
        <div className="w-10 h-7 flex items-center justify-center">
          <span className="font-heading font-black text-2xl tracking-tighter text-white">
            Wi<span className="text-[#f5a623]">X</span>
          </span>
        </div>
      ),
    },
    {
      id: 'full-stack',
      title: 'Full Stack Development',
      titleHighlight: '',
      description: 'Robust frontend and backend architectures built with modern frameworks and clean scalable code.',
      features: ['React & Node.js', 'API Integration', 'Secure DB'],
      icon: (
        <div className="text-[#f5a623] font-mono text-xl sm:text-2xl font-bold flex items-center justify-center">
          &lt;/&gt;
        </div>
      ),
    },
    {
      id: 'organic-seo',
      title: 'Organic SEO',
      titleHighlight: 'SEO',
      description: 'On-page, technical, and local SEO strategies that drive sustained organic traffic and rankings.',
      features: ['Keyword Strategy', 'Speed Optimization', 'Rank #1'],
      icon: (
        <div className="flex items-end justify-center gap-1 w-7 h-7">
          <span className="w-1.5 h-3 bg-[#f5a623]/60 rounded-xs" />
          <span className="w-1.5 h-5 bg-[#f5a623]/80 rounded-xs" />
          <span className="w-1.5 h-7 bg-[#f5a623] rounded-xs shadow-[0_0_8px_rgba(245,166,35,0.7)]" />
          <TrendingUp className="w-3.5 h-3.5 text-[#f5a623] -ml-1 -mt-2 self-start" />
        </div>
      ),
    },
    {
      id: 'ai-development',
      title: 'AI Development',
      titleHighlight: 'AI',
      description: 'Custom AI solutions, fine-tuned LLM agents, intelligent chatbots, and automated workflows.',
      features: ['LLMs & AI Agents', 'Chatbots & RAG', 'Smart Automation'],
      icon: (
        <div className="relative flex items-center justify-center">
          <Bot className="w-7 h-7 text-[#f5a623]" strokeWidth={1.75} />
          <Sparkles className="w-3.5 h-3.5 text-[#f5a623] absolute -top-1 -right-1" />
        </div>
      ),
    },
    {
      id: 'software-development',
      title: 'Software Development',
      titleHighlight: 'Software',
      description: 'Custom enterprise software, scalable SaaS platforms, cloud solutions, and modular API architecture.',
      features: ['Custom SaaS Apps', 'Cloud Architecture', 'Secure APIs'],
      icon: (
        <div className="relative flex items-center justify-center">
          <Layers className="w-7 h-7 text-[#f5a623]" strokeWidth={1.75} />
          <Cpu className="w-3.5 h-3.5 text-[#f5a623] absolute -bottom-1 -right-1" />
        </div>
      ),
    },
  ];

  // Highlights to fill the empty space and add rich credibility
  const guarantees = [
    {
      icon: Zap,
      title: 'Fast Turnaround',
      desc: 'Rapid delivery without compromising code quality',
    },
    {
      icon: ShieldCheck,
      title: '100% Responsive & Tested',
      desc: 'Flawless performance across all modern devices',
    },
    {
      icon: CheckCircle2,
      title: 'SEO & Speed Engineered',
      desc: 'Optimized for top search visibility and sub-second load',
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-20 relative border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Heading, Explore CTA & Sticky Info Box (Fills empty space completely) */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left lg:sticky lg:top-28">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">
                Services &amp; Capabilities
              </span>
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white mb-2 leading-tight">
              My <span className="text-[#f5a623]">Services</span>
            </h2>
            
            <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed mb-6 max-w-sm">
              Everything you need to build, scale, and rank your digital presence with cutting-edge design and engineering.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#f5a623] hover:bg-[#ffb830] active:scale-95 text-black font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-full transition-all duration-300 group shadow-[0_0_20px_rgba(245,166,35,0.3)] mb-8"
            >
              <span>Request a Service</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
            </a>

            {/* Service Guarantees Card (Fills empty area with high-value credibility) */}
            <div className="w-full rounded-2xl bg-gradient-to-b from-[#141520]/90 to-[#0a0b10]/95 border border-white/10 p-5 mb-5 text-left shadow-lg">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Quality Guarantees
                </span>
                <span className="text-[11px] text-[#f5a623] font-medium">
                  Verified Standards
                </span>
              </div>

              <div className="flex flex-col gap-3.5">
                {guarantees.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#f5a623]/10 border border-[#f5a623]/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5 text-[#f5a623]" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-white">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-neutral-400 leading-tight">
                          {item.desc}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Contact / Custom Project Callout Card */}
            <div className="w-full rounded-2xl bg-gradient-to-br from-[#1b1c26]/90 to-[#0f1016]/95 border border-[#f5a623]/30 p-5 text-left shadow-lg">
              <div className="flex items-center gap-2 mb-1.5">
                <MessageCircle className="w-4 h-4 text-[#f5a623]" />
                <span className="text-xs font-bold text-white">
                  Have a Custom Project?
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed mb-3">
                Let's discuss how we can tailor our design and development stack to your exact requirements.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs text-[#f5a623] font-semibold hover:text-[#ffb830] transition-colors"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Right Column: 6 Services Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {services.map((service) => (
              <div
                key={service.id}
                className="group relative rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#13141c]/95 to-[#0b0c10]/95 border border-white/10 hover:border-[#f5a623]/50 p-5 sm:p-6 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(245,166,35,0.15)]"
              >
                {/* Service Icon with Glow on Hover */}
                <div className="mb-4 w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:border-[#f5a623]/40 group-hover:bg-[#f5a623]/10 flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                  {service.icon}
                </div>

                {/* Service Title */}
                <h3 className="font-heading font-bold text-base sm:text-lg text-white mb-2 group-hover:text-white">
                  {service.titleHighlight === 'Wix' ? (
                    <>
                      <span className="text-[#f5a623]">Wix </span>Studio
                    </>
                  ) : service.titleHighlight === 'SEO' ? (
                    <>
                      Organic <span className="text-[#f5a623]">SEO</span>
                    </>
                  ) : service.titleHighlight === 'AI' ? (
                    <>
                      <span className="text-[#f5a623]">AI </span>Development
                    </>
                  ) : service.titleHighlight === 'Software' ? (
                    <>
                      <span className="text-[#f5a623]">Software </span>Development
                    </>
                  ) : (
                    service.title
                  )}
                </h3>

                {/* Service Description */}
                <p className="text-xs text-neutral-400 font-normal leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Feature Tags */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 mt-auto mb-4">
                  {service.features.map((feat, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/5 text-neutral-400 group-hover:text-neutral-300 transition-colors"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => onSelectService && onSelectService(service.title)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#f5a623] hover:text-[#ffb830] transition-colors pt-2 border-t border-white/10 w-full justify-center"
                >
                  <span>Request {service.title}</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
