import React, { useState, useEffect } from 'react';
import { Send, Menu, X, ArrowUpRight, ShieldCheck, LogIn, LogOut, Briefcase } from 'lucide-react';

export default function Navbar({
  activeSection = 'home',
  user,
  onOpenAuth,
  onOpenAdminPanel,
  onOpenMyRequests,
  onLogout,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Process', href: '#process', id: 'process' },
    { name: 'Hire Me', href: '#hire', id: 'hire' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#08080a]/90 backdrop-blur-xl border-b border-white/[0.08] py-2.5 sm:py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          
          {/* Brand Logo with Panther Emblem */}
          <a
            href="#home"
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none"
            aria-label="Hassan Qurban Homepage"
          >
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#f5a623]/60 shadow-[0_0_15px_rgba(245,166,35,0.4)] group-hover:scale-105 group-hover:border-[#f5a623] transition-all duration-300 bg-[#0d0e14] shrink-0">
              <img
                src="/images/logo-nav.png"
                alt="Hassan Qurban Logo"
                className="w-full h-full object-cover scale-105"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-sm sm:text-base tracking-[0.16em] text-white uppercase group-hover:text-neutral-100 transition-colors">
                HASSAN <span className="font-bold text-[#f5a623]">QURBAN</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs lg:text-[13px] font-medium tracking-wide">
            {navLinks.map((link) => {
              const isActive = activeSection.toLowerCase() === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative py-1.5 transition-colors duration-200 focus:outline-none ${
                    isActive
                      ? 'text-[#f5a623] font-semibold'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#f5a623] rounded-full shadow-[0_0_10px_rgba(245,166,35,0.8)]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-2.5">
            {user?.role === 'admin' ? (
              <>
                <button
                  onClick={onOpenAdminPanel}
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-[#f5a623]/20 border border-[#f5a623]/50 text-[#f5a623] font-semibold text-xs px-4 py-2 rounded-full transition-all cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Panel</span>
                </button>
                <button
                  onClick={onLogout}
                  title="Logout"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-rose-500/20 border border-white/10 text-neutral-300 hover:text-rose-300 flex items-center justify-center transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </>
            ) : user?.role === 'client' ? (
              <>
                <button
                  onClick={onOpenMyRequests}
                  className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#f5a623]/50 text-neutral-200 hover:text-[#f5a623] font-medium text-xs px-4 py-2 rounded-full transition-all cursor-pointer"
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>My Requests</span>
                </button>
                <button
                  onClick={onLogout}
                  title="Logout"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-rose-500/20 border border-white/10 text-neutral-300 hover:text-rose-300 flex items-center justify-center transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <button
                onClick={() => onOpenAuth && onOpenAuth('client')}
                className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#f5a623]/50 text-neutral-200 hover:text-[#f5a623] font-medium text-xs px-4 py-2 rounded-full transition-all cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-[#f5a623]" />
                <span>Login</span>
              </button>
            )}

            <a
              href="#contact"
              className="group flex items-center gap-2 bg-[#f5a623] hover:bg-[#ffb830] active:scale-95 text-black font-semibold text-xs lg:text-[13px] px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(245,166,35,0.3)] hover:shadow-[0_0_25px_rgba(245,166,35,0.5)] hover:-translate-y-0.5"
            >
              <span>Let's Talk</span>
              <Send className="w-3.5 h-3.5 rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 fill-black stroke-black" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="#contact"
              className="flex items-center gap-1.5 bg-[#f5a623] text-black font-semibold text-[11px] px-3.5 py-1.5 rounded-full shadow-md"
            >
              <span>Let's Talk</span>
              <Send className="w-3 h-3 rotate-45 fill-black stroke-black" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/90 hover:text-[#f5a623] hover:border-[#f5a623]/50 transition-all focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu Modal */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden animate-fadeIn">
          {/* Backdrop blur overlay */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Menu Drawer */}
          <div className="fixed top-0 right-0 bottom-0 w-[78%] max-w-xs bg-[#0b0c12] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl z-50">
            <div>
              {/* Drawer Header with Logo */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-[#f5a623]/60 bg-[#0d0e14]">
                    <img
                      src="/images/logo-nav.png"
                      alt="Hassan Qurban Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-heading font-bold text-xs tracking-wider text-white">
                    HASSAN <span className="text-[#f5a623]">QURBAN</span>
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full text-neutral-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links List */}
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = activeSection.toLowerCase() === link.id;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-[#f5a623]/15 text-[#f5a623] border border-[#f5a623]/30 font-semibold'
                          : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#f5a623]" />}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Info & CTA */}
            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              {user?.role === 'admin' ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenAdminPanel) onOpenAdminPanel();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-white/10 border border-[#f5a623]/50 text-[#f5a623] font-semibold text-xs py-2.5 rounded-full cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Open Admin Panel</span>
                </button>
              ) : user?.role === 'client' ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenMyRequests) onOpenMyRequests();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-white/10 border border-white/15 text-white font-semibold text-xs py-2.5 rounded-full cursor-pointer"
                >
                  <Briefcase className="w-4 h-4 text-[#f5a623]" />
                  <span>My Requests</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenAuth) onOpenAuth('client');
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-white/10 border border-white/15 text-white font-semibold text-xs py-2.5 rounded-full cursor-pointer"
                >
                  <LogIn className="w-4 h-4 text-[#f5a623]" />
                  <span>Client / Admin Login</span>
                </button>
              )}

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#ffb830] text-black font-semibold text-xs py-3 rounded-full shadow-[0_0_20px_rgba(245,166,35,0.4)]"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {user && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onLogout) onLogout();
                  }}
                  className="text-[11px] text-rose-300 hover:underline text-center cursor-pointer"
                >
                  Logout ({user.email})
                </button>
              )}

              <p className="text-[11px] text-neutral-500 text-center">
                Karachi, Pakistan &bull; Available Worldwide
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
