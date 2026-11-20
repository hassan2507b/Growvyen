import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Eye, Globe } from 'lucide-react';

export default function Projects({ onSelectProject }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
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
      views: '3.2k',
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
      views: '2.1k',
      status: 'Live Demo',
    },
    {
      id: 3,
      title: 'E-commerce Store',
      category: 'Full Stack',
      image: '/images/ecommerce-beauty.png',
      fallbackImage: '/images/project-3.png',
      description:
        'A luxury beauty e-commerce store showcasing premium skincare and makeup products with an elegant shopping experience.',
      tags: ['E-commerce', 'Skincare', 'Makeup', 'UI/UX'],
      link: 'https://hassan2507b.github.io/Luxury-beauty-Website/',
      views: '4.5k',
      status: 'Live Demo',
    },
    {
      id: 4,
      title: 'e-commerce Bags Website',
      category: 'Full Stack',
      image: '/images/ecommerce-bags.png',
      fallbackImage: '/images/project-4.png',
      description:
        'A stylish e-commerce store for premium bags, featuring curated brands, elegant product showcases, and a seamless shopping experience.',
      tags: ['E-commerce', 'Bags', 'Fashion', 'UI/UX'],
      link: 'https://hassan2507b.github.io/bags/',
      views: '1.9k',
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
      views: '2.8k',
      status: 'Live Demo',
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 4 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= projects.length - 4 ? 0 : prev + 1));
  };

  return (
    <section id="work" className="py-14 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end mb-8">
          
          {/* Left Column: Title & CTA */}
          <div className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">
                Portfolio Showcase
              </span>
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white mb-2 leading-tight">
              Featured <span className="text-[#f5a623]">Projects</span>
            </h2>

            <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed max-w-md">
              A curated selection of our best work. Click on any project or use the "View Project" button to explore the live websites.
            </p>
          </div>

          {/* Right Column: Carousel Controls Header */}
          <div className="lg:col-span-4 flex items-center justify-center lg:justify-end gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#f5a623] bg-white/5 hover:bg-[#f5a623]/10 text-neutral-200 hover:text-[#f5a623] font-medium text-xs px-4 py-2 rounded-full transition-all duration-300 group mr-2"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#f5a623] group-hover:translate-x-1 transition-transform duration-200" />
            </a>

            <button
              onClick={handlePrev}
              aria-label="Previous project"
              className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-[#f5a623]/20 hover:border-[#f5a623] text-white hover:text-[#f5a623] flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next project"
              className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-[#f5a623]/20 hover:border-[#f5a623] text-white hover:text-[#f5a623] flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {projects.slice(currentIndex, currentIndex + 4).map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject && onSelectProject(project)}
              className="group cursor-pointer rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#13141c] to-[#0d0e13] border border-white/10 hover:border-[#f5a623]/60 p-3 sm:p-3.5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(245,166,35,0.2)] flex flex-col justify-between"
            >
              {/* Thumbnail Container with Hover View Overlay */}
              <div className="relative aspect-[16/11] w-full rounded-lg sm:rounded-xl overflow-hidden bg-[#181922] mb-3 group/thumb">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover/thumb:scale-108 transition-transform duration-700 filter contrast-[1.05]"
                  onError={(e) => {
                    e.currentTarget.src = project.fallbackImage;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
                
                {/* Floating Category Badge */}
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/75 backdrop-blur-md border border-white/15 text-neutral-200 z-10 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f5a623] animate-pulse" />
                  {project.category}
                </span>

                {/* Floating Live Badge */}
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#f5a623]/20 text-[#f5a623] border border-[#f5a623]/40 z-10 backdrop-blur-md">
                  {project.status}
                </span>

                {/* Quick View Button on Hover */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-3 z-20">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject && onSelectProject(project);
                    }}
                    className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold flex items-center gap-1.5 border border-white/20 transition-all hover:scale-105"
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

              {/* Title & Category Info */}
              <div className="px-1 pb-1">
                <h3 className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-[#f5a623] transition-colors duration-200 truncate mb-1">
                  {project.title}
                </h3>
                
                <p className="text-[11px] text-neutral-400 line-clamp-1 mb-3">
                  {project.description}
                </p>

                {/* Prominent "View Project" Action Row */}
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-[11px] text-neutral-400 font-medium">
                    <Eye className="w-3.5 h-3.5 text-[#f5a623]" />
                    <span>{project.views} views</span>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5a623]/15 hover:bg-[#f5a623] text-[#f5a623] hover:text-black font-semibold text-xs border border-[#f5a623]/40 hover:border-[#f5a623] transition-all duration-200 shadow-sm"
                  >
                    <span>View Project</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
