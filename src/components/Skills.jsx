import React from 'react';
import {
  Html5Icon,
  Css3Icon,
  JsIcon,
  TailwindIcon,
  BootstrapIcon,
  WixStudioIcon,
  PhpIcon,
  LaravelIcon,
  NodeIcon,
  MysqlIcon,
  SeoIcon,
} from './TechIcons';

export default function Skills() {
  const skills = [
    { name: 'HTML5', role: 'Structure', icon: Html5Icon },
    { name: 'CSS3', role: 'Styling', icon: Css3Icon },
    { name: 'JavaScript', role: 'Frontend & Logic', icon: JsIcon },
    { name: 'Tailwind CSS', role: 'Modern UI', icon: TailwindIcon },
    { name: 'Bootstrap', role: 'Responsive Grid', icon: BootstrapIcon },
    { name: 'Wix Studio', role: 'No-Code & CMS', icon: WixStudioIcon },
    { name: 'PHP', role: 'Server Scripting', icon: PhpIcon },
    { name: 'Laravel', role: 'MVC Framework', icon: LaravelIcon },
    { name: 'Node.js', role: 'Runtime & APIs', icon: NodeIcon },
    { name: 'MySQL', role: 'Relational DB', icon: MysqlIcon },
    { name: 'Organic SEO', role: 'Search Ranking', icon: SeoIcon },
  ];

  return (
    <section id="skills" className="py-16 sm:py-20 relative border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">
                Technical Stack
              </span>
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white leading-tight">
              Tools &amp; <span className="text-[#f5a623]">Technologies</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed">
            Production-proven technologies I use to architect fast, secure, and high-converting digital products.
          </p>
        </div>

        {/* Clean Spacious Grid — No Truncated Labels */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="group flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-b from-[#13141c] to-[#0b0c10] border border-white/10 hover:border-[#f5a623]/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(245,166,35,0.16)]"
              >
                <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-[#f5a623]/40 flex items-center justify-center shrink-0 p-1.5 group-hover:scale-105 transition-transform duration-200">
                  <Icon className="w-full h-full object-contain" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-[13px] font-bold text-white group-hover:text-[#f5a623] transition-colors truncate">
                    {skill.name}
                  </div>
                  <div className="text-[10px] text-neutral-400 truncate">{skill.role}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
