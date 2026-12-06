import React, { useState, useMemo } from 'react';
import { ArrowRight, ExternalLink, Eye } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: 'National Parks Website',
    category: 'Node.js',
    image: '/images/nationalpark.png',
    fallbackImage: '/images/project-1.png',
    description:
      'A wildlife and national parks website showcasing breathtaking landscapes, rare animals, and unforgettable outdoor adventures with interactive guides.',
    tags: ['Node.js', 'Responsive Design', 'SEO', 'Lead Gen'],
    link: 'https://hassan2507b.github.io/National-Parks/',
    status: 'Live Site',
  },
  {
    id: 2,
    title: 'Mehndi Website',
    category: 'Full Stack',
    image: '/images/mehndi-website.png',
    fallbackImage: '/images/project-2.png',
    description:
      'An elegant bridal mehndi website showcasing henna artistry, bespoke wedding designs, bridal services, and appointment booking.',
    tags: ['Full Stack', 'Mehndi Booking', 'Digital Menu', 'UI/UX'],
    link: 'https://hassan2507b.github.io/Mehndi-website-/',
    status: 'Live Demo',
  },
  {
    id: 3,
    title: 'Luxury Beauty Store',
    category: 'E-Commerce',
    image: '/images/ecommerce-beauty.png',
    fallbackImage: '/images/project-3.png',
    description:
      'A luxury beauty e-commerce store showcasing premium skincare and makeup products with an elegant shopping experience.',
    tags: ['E-commerce', 'Skincare', 'Makeup', 'UI/UX'],
    link: 'https://hassan2507b.github.io/Luxury-beauty-Website/',
    status: 'Live Demo',
  },
  {
    id: 4,
    title: 'Premium Bags Store',
    category: 'E-Commerce',
    image: '/images/ecommerce-bags.png',
    fallbackImage: '/images/project-4.png',
    description:
      'A stylish e-commerce store for premium bags, featuring curated brands, elegant product showcases, and a seamless shopping experience.',
    tags: ['E-commerce', 'Bags', 'Fashion', 'UI/UX'],
    link: 'https://hassan2507b.github.io/bags/',
    status: 'Live Demo',
  },
  {
    id: 5,
    title: 'Shreak Juices',
    category: 'Full Stack',
    image: '/images/shrek-juices.png',
    fallbackImage: '/images/project-1.png',
    description:
      'A vibrant juice bar website featuring fresh fruit blends, an appetizing menu, and convenient online ordering.',
    tags: ['Juice Bar', 'Fresh Juices', 'Online Ordering', 'UI/UX'],
    link: 'https://hassan2507b.github.io/Shreak-And-Juics/',
    status: 'Live Demo',
  },
  {
    id: 6,
    title: 'School Management System',
    category: 'PHP',
    image: '/images/school-management.jpg',
    fallbackImage: '/images/project-2.png',
    description:
      'A complete PHP-based school management system for Elite Scholars featuring a full Admin Dashboard, Student & Staff Portals, online admissions, campus directory, and academic tracking.',
    tags: ['PHP', 'Admin Dashboard', 'Full Stack', 'Student Portal'],
    link: 'https://school-managment-website.site.je/',
    status: 'Live Site',
  },
];

const CATEGORIES = ['All', 'Full Stack', 'E-Commerce', 'Node.js', 'PHP'];

export default function Projects({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="work" className="py-16 sm:py-20 relative border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div>
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">
                Portfolio Showcase
              </span>
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white mb-2 leading-tight">
              Featured <span className="text-[#f5a623]">Projects</span>
            </h2>

            <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed max-w-lg">
              A curated selection of live websites and applications. Filter by category or open any project for a closer preview.
            </p>
          </div>

          {/* Filter Pills + CTA */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-[#f5a623] text-black border-[#f5a623] shadow-[0_0_15px_rgba(245,166,35,0.35)]'
                    : 'bg-white/5 text-neutral-300 border-white/10 hover:border-[#f5a623]/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 border border-[#f5a623]/40 hover:border-[#f5a623] bg-[#f5a623]/10 hover:bg-[#f5a623] text-[#f5a623] hover:text-black font-semibold text-xs px-4 py-1.5 rounded-full transition-all duration-300 ml-1"
            >
              <span>Start Yours</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject && onSelectProject(project)}
              className="group cursor-pointer rounded-2xl bg-gradient-to-b from-[#13141c] to-[#0b0c10] border border-white/10 hover:border-[#f5a623]/60 p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(245,166,35,0.18)] flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail Container */}
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#181922] mb-4 group/thumb">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-700 filter contrast-[1.05]"
                    onError={(e) => {
                      e.currentTarget.src = project.fallbackImage;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/75 backdrop-blur-md border border-white/15 text-neutral-200 z-10 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f5a623] animate-pulse" />
                    {project.category}
                  </span>

                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#f5a623]/20 text-[#f5a623] border border-[#f5a623]/40 z-10 backdrop-blur-md">
                    {project.status}
                  </span>

                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-3 z-20">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onSelectProject) onSelectProject(project);
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold flex items-center gap-1.5 border border-white/20 transition-all hover:scale-105 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#f5a623]" />
                      <span>Quick View</span>
                    </button>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-3.5 py-1.5 rounded-full bg-[#f5a623] hover:bg-[#ffb830] text-black text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(245,166,35,0.4)] transition-all hover:scale-105"
                    >
                      <span>Visit Live</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="font-heading font-bold text-base sm:text-lg text-white group-hover:text-[#f5a623] transition-colors duration-200 mb-1.5">
                  {project.title}
                </h3>

                <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              {/* Tags + Action */}
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5a623]/15 hover:bg-[#f5a623] text-[#f5a623] hover:text-black font-semibold text-xs border border-[#f5a623]/40 hover:border-[#f5a623] transition-all duration-200 shrink-0"
                >
                  <span>Live Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
