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
    { name: 'HTML5', icon: Html5Icon },
    { name: 'CSS3', icon: Css3Icon },
    { name: 'JavaScript', icon: JsIcon },
    { name: 'Tailwind CSS', icon: TailwindIcon },
    { name: 'Bootstrap', icon: BootstrapIcon },
    { name: 'Wix Studio', icon: WixStudioIcon },
    { name: 'PHP', icon: PhpIcon },
    { name: 'Laravel', icon: LaravelIcon },
    { name: 'Node.js', icon: NodeIcon },
    { name: 'MySQL', icon: MysqlIcon },
    { name: 'SEO', icon: SeoIcon },
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-white mb-1.5 leading-tight">
              My <span className="text-[#f5a623]">Skills</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed">
              Tools &amp; Technologies I Master.
            </p>
          </div>

          {/* Right Column: Skill Badges Responsive Grid */}
          <div className="lg:col-span-9 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-2.5 sm:gap-3">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="group flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-xl bg-gradient-to-b from-[#13141c] to-[#0d0e12] border border-white/10 hover:border-[#f5a623]/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(245,166,35,0.2)]"
                >
                  <div className="w-6 h-6 sm:w-7 sm:h-7 mb-1.5 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Icon className="w-full h-full object-contain" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-medium text-neutral-300 group-hover:text-white transition-colors duration-200 text-center truncate w-full">
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
