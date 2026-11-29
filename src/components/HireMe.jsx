import React from 'react';
import {
  Briefcase,
  CalendarClock,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  Globe2,
} from 'lucide-react';

export default function HireMe({ onSelectEngagement }) {
  const models = [
    {
      id: 'project',
      engagementType: 'Project-Based Hire',
      serviceDefault: 'Web Design',
      budgetDefault: 'Discuss via Contact',
      badge: 'Fixed Scope',
      title: 'Project-Based Hire',
      contactPrompt: 'Contact for Custom Quote',
      subtitle: 'Ideal for websites, Wix Studio revamps, e-commerce stores, and AI MVPs.',
      icon: Briefcase,
      featured: false,
      highlights: [
        'Milestone-based clear delivery',
        'Pixel-perfect responsive UI & SEO',
        'Clean source code & full handover',
        'Post-launch 14-day bug support',
      ],
      cta: 'Contact to Hire',
    },
    {
      id: 'retainer',
      engagementType: 'Monthly Retainer',
      serviceDefault: 'Full Stack Development',
      budgetDefault: 'Discuss via Contact',
      badge: 'Most Popular',
      title: 'Dedicated Monthly Retainer',
      contactPrompt: 'Contact for Retainer Plan',
      subtitle: 'Ongoing dedicated web, full-stack, SEO, and AI automation partner for your brand.',
      icon: CalendarClock,
      featured: true,
      highlights: [
        'Priority weekly feature sprints',
        'Direct progress & Admin Portal updates',
        'Continuous speed, SEO & AI scaling',
        'Flexible pause or scale anytime',
      ],
      cta: 'Contact for Retainer',
    },
    {
      id: 'fulltime',
      engagementType: 'Full-Time / Contract Role',
      serviceDefault: 'Software Development',
      budgetDefault: 'Discuss via Contact',
      badge: 'Team Ready',
      title: 'Full-Time / Contract Role',
      contactPrompt: 'Contact to Discuss Role',
      subtitle: 'Bring Hassan onto your engineering or design team for long-term product velocity.',
      icon: Building2,
      featured: false,
      highlights: [
        '40 hrs/week global timezone overlap',
        'React, Node.js, Wix Studio & AI stack',
        'Git workflow, code reviews & agile',
        'Fast onboarding & NDA compliant',
      ],
      cta: 'Contact for Hiring',
    },
  ];

  const handleChoose = (model) => {
    if (onSelectEngagement) {
      onSelectEngagement({
        engagementType: model.engagementType,
        serviceType: model.serviceDefault,
        budget: model.budgetDefault,
      });
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hire" className="py-16 sm:py-20 relative overflow-hidden border-t border-white/[0.05]">
      {/* Subtle Ambient Gold Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] bg-[#f5a623]/8 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header + Live Hiring Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                Open for Hire • Q4 2026 Availability
              </span>
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-[2.6rem] text-white leading-tight mb-2.5">
              Hire <span className="text-[#f5a623]">Hassan Qurban</span> For Your Team
            </h2>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Whether you need a high-converting website, a dedicated monthly engineer, or a full-time team member — choose an engagement model below and submit your hiring brief directly.
            </p>
          </div>

          {/* Quick Trust Metadata */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-neutral-300">
              <Clock className="w-3.5 h-3.5 text-[#f5a623]" />
              <span>&lt; 24h Reply</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-neutral-300">
              <Globe2 className="w-3.5 h-3.5 text-[#f5a623]" />
              <span>Worldwide Remote</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-neutral-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#f5a623]" />
              <span>NDA Ready</span>
            </div>
          </div>
        </div>

        {/* 3 Hiring Model Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {models.map((model) => {
            const Icon = model.icon;
            return (
              <div
                key={model.id}
                className={`group relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                  model.featured
                    ? 'bg-gradient-to-b from-[#1a1b27] via-[#12131c] to-[#0b0c11] border-2 border-[#f5a623]/70 shadow-[0_20px_50px_rgba(245,166,35,0.18)]'
                    : 'bg-gradient-to-b from-[#13141d]/95 to-[#0b0c10]/95 border border-white/10 hover:border-[#f5a623]/45 shadow-xl'
                }`}
              >
                <div>
                  {/* Top Row: Icon & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${
                        model.featured
                          ? 'bg-[#f5a623]/20 border-[#f5a623]/50 text-[#f5a623]'
                          : 'bg-white/5 border-white/10 text-[#f5a623] group-hover:border-[#f5a623]/40'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide ${
                        model.featured
                          ? 'bg-[#f5a623] text-black shadow-[0_0_15px_rgba(245,166,35,0.45)]'
                          : 'bg-white/5 text-neutral-300 border border-white/10'
                      }`}
                    >
                      {model.featured && <Sparkles className="w-3 h-3" />}
                      {model.badge}
                    </span>
                  </div>

                  {/* Title & Contact-for-Pricing Prompt */}
                  <h3 className="font-heading font-extrabold text-xl text-white mb-1">
                    {model.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleChoose(model)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#f5a623] hover:text-[#ffb830] mb-3 transition-colors cursor-pointer"
                  >
                    <span>{model.contactPrompt}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed mb-5">
                    {model.subtitle}
                  </p>

                  {/* Feature List */}
                  <ul className="space-y-2.5 mb-6 pt-4 border-t border-white/10">
                    {model.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-neutral-200">
                        <CheckCircle2 className="w-4 h-4 text-[#f5a623] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={() => handleChoose(model)}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                    model.featured
                      ? 'bg-[#f5a623] hover:bg-[#ffb830] text-black shadow-[0_0_25px_rgba(245,166,35,0.4)]'
                      : 'bg-white/5 hover:bg-[#f5a623] text-white hover:text-black border border-white/15 hover:border-[#f5a623]'
                  }`}
                >
                  <span>{model.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
