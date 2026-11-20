import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Tag, Eye, Globe, Copy, Check } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const copyUrl = () => {
    if (project.link) {
      navigator.clipboard.writeText(project.link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn">
      {/* Background click listener */}
      <div className="fixed inset-0 -z-10" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-[#0f1017] border border-[#f5a623]/40 rounded-2xl p-5 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[92vh] overflow-y-auto no-scrollbar">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-[#f5a623] hover:text-black flex items-center justify-center text-white transition-all z-20 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Project Image Showcase with Live Badge */}
        <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-5 bg-[#181924] border border-white/10 shadow-lg group">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = project.fallbackImage;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          
          {/* Top Floating Info */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/70 backdrop-blur-md text-[#f5a623] border border-[#f5a623]/40 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5a623] animate-pulse" />
              {project.category}
            </span>
          </div>

          <div className="absolute bottom-3 left-3 flex items-center gap-2 text-xs text-white/90 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
            <Eye className="w-3.5 h-3.5 text-[#f5a623]" />
            <span>{project.views || '2.4k'} Project Views</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-2.5">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Live URL Pill Box */}
        {project.link && (
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 mb-5 text-xs text-neutral-300">
            <div className="flex items-center gap-2 truncate mr-3">
              <Globe className="w-4 h-4 text-[#f5a623] shrink-0" />
              <span className="truncate text-neutral-200 font-mono text-[11px] sm:text-xs">
                {project.link}
              </span>
            </div>
            <button
              onClick={copyUrl}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white transition-colors shrink-0 text-[11px] cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {project.tags?.map((t, idx) => (
            <span
              key={idx}
              className="text-xs px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-neutral-300 flex items-center gap-1.5"
            >
              <Tag className="w-3 h-3 text-[#f5a623]" />
              {t}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full text-xs sm:text-sm text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href={project.link || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#f5a623] hover:bg-[#ffb830] active:scale-95 text-black font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-full transition-all shadow-[0_0_20px_rgba(245,166,35,0.4)]"
          >
            <span>Open Live Website</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
