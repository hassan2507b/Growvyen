import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Quote, Check, Copy, MessageSquare, ExternalLink } from 'lucide-react';
import { SocialLinks, WhatsAppIcon } from './SocialIcons';

export default function TestimonialsAndContact({ onShowToast }) {
  // Testimonials state
  const testimonials = [
    {
      id: 1,
      quote:
        'Hassan delivered an outstanding website for our business. Highly professional, creative, and always responsive to our feedback!',
      name: 'Sarah Johnson',
      role: 'CEO, Tech Solutions',
      avatar: '/images/sarah-johnson-hd.jpg',
      fallbackAvatar: '/images/client-avatar.png',
      rating: 5,
    },
    {
      id: 2,
      quote:
        'Working with Hassan on our Wix Studio revamp was seamless. He met our tight deadline and increased our website conversion rate by over 45%!',
      name: 'David Miller',
      role: 'Founder, Miller Realty Luxury',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
      fallbackAvatar: '/images/client-avatar.png',
      rating: 5,
    },
    {
      id: 3,
      quote:
        'The technical SEO and lightning-fast loading speeds Hassan engineered helped us reach Google Page 1 within weeks. Exceptional developer!',
      name: 'Elena Rostova',
      role: 'Head of Growth, Luxe Dining',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      fallbackAvatar: '/images/client-avatar.png',
      rating: 5,
    },
    {
      id: 4,
      quote:
        'Hassan is a rare talent who blends high-end UI design with solid full stack development. Will definitely collaborate again on our next venture.',
      name: 'Michael Chen',
      role: 'CTO, NextGen Healthtech',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
      fallbackAvatar: '/images/client-avatar.png',
      rating: 5,
    },
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const targetWhatsApp = '923710391108';
  const targetWhatsAppDisplay = '+92 371 0391108';
  const targetEmail = 'hassanwork.pk@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(targetEmail);
    setCopiedEmail(true);
    if (onShowToast) onShowToast(`Email copied: ${targetEmail}`, 'success');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      if (onShowToast) onShowToast('Please fill out Name, Email, and Message.', 'error');
      return;
    }

    // Format professional WhatsApp message with emojis and structure
    const formattedMessage = `*New Project Inquiry from Portfolio* 🚀\n\n👤 *Client Name:* ${formData.name.trim()}\n📧 *Client Email:* ${formData.email.trim()}\n\n💬 *Project Message:*\n${formData.message.trim()}\n\n---\n_Sent directly from Hassan Qurban Portfolio_`;

    const encodedText = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${targetWhatsApp}&text=${encodedText}`;

    // Open WhatsApp in a new tab / mobile app
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setSentSuccess(true);
    if (onShowToast) {
      onShowToast(`Opening WhatsApp to send message directly to Hassan (${targetWhatsAppDisplay})!`, 'success');
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          
          {/* Left Card: What Clients Say */}
          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#12131b]/95 via-[#0d0e13]/95 to-[#090a0d]/95 border border-white/10 hover:border-[#f5a623]/30 p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
                  What <span className="text-[#f5a623]">Clients Say</span>
                </h2>
                <div className="flex items-center gap-1 text-[#f5a623] text-xs">
                  {'★'.repeat(5)}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed mb-6">
                Trusted by brands, startups, and agencies worldwide.
              </p>

              {/* Testimonial Quote Bubble */}
              <div className="relative rounded-2xl bg-[#151622]/90 border border-white/10 p-5 sm:p-6 mb-4 min-h-[170px] flex flex-col justify-between shadow-lg">
                <Quote className="w-8 h-8 text-[#f5a623]/70 mb-2 rotate-180" />
                
                <p className="text-xs sm:text-[13px] text-neutral-200 leading-relaxed font-normal italic mb-4">
                  "{testimonials[activeTestimonial].quote}"
                </p>

                {/* Client Profile */}
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-[#f5a623]/50 shrink-0 bg-[#222]">
                    <img
                      src={testimonials[activeTestimonial].avatar}
                      alt={testimonials[activeTestimonial].name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = testimonials[activeTestimonial].fallbackAvatar;
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xs sm:text-sm text-white">
                      {testimonials[activeTestimonial].name}
                    </h3>
                    <p className="text-[11px] text-neutral-400">
                      {testimonials[activeTestimonial].role}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2 pt-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  aria-label={`Show testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeTestimonial === idx
                      ? 'w-7 bg-[#f5a623] shadow-[0_0_10px_rgba(245,166,35,0.7)]'
                      : 'w-2 bg-neutral-600 hover:bg-neutral-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Card: Get In Touch */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#12131b]/95 via-[#0d0e13]/95 to-[#090a0d]/95 border border-white/10 hover:border-[#f5a623]/30 p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
                  Get In <span className="text-[#f5a623]">Touch</span>
                </h2>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 font-medium shadow-[0_0_12px_rgba(16,185,129,0.2)]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Instant WhatsApp Response
                </span>
              </div>

              <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed mb-6">
                Fill the form below to send your project details <span className="text-[#25D366] font-semibold">directly to my WhatsApp</span> for an instant reply.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
                
                {/* Contact Info Details Column */}
                <div className="md:col-span-5 flex flex-col gap-3.5">
                  {/* WhatsApp Direct Pill */}
                  <a
                    href={`https://wa.me/${targetWhatsApp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-xs text-neutral-200 hover:text-emerald-400 transition-all p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 hover:border-emerald-500/60 shadow-[0_0_15px_rgba(16,185,129,0.15)] group cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-semibold text-emerald-300">{targetWhatsAppDisplay}</span>
                    <ExternalLink className="w-3 h-3 text-emerald-400 ml-auto group-hover:translate-x-0.5 transition-transform" />
                  </a>

                  {/* Email Box */}
                  <div
                    onClick={copyEmail}
                    title="Click to copy email address"
                    className="flex items-center gap-2.5 text-xs text-neutral-300 hover:text-[#f5a623] transition-colors group cursor-pointer p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#f5a623]/40"
                  >
                    <Mail className="w-4 h-4 text-[#f5a623] shrink-0" />
                    <span className="truncate flex-1 font-mono text-[11px] sm:text-xs text-neutral-200">
                      {targetEmail}
                    </span>
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#f5a623]" />
                    )}
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2.5 text-xs text-neutral-300 p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
                    <MapPin className="w-4 h-4 text-[#f5a623] shrink-0" />
                    <span>Karachi, Pakistan</span>
                  </div>

                  {/* Social Links */}
                  <div className="pt-2">
                    <span className="block text-[11px] text-neutral-400 font-medium mb-2">Connect on Social</span>
                    <SocialLinks />
                  </div>
                </div>

                {/* Form Inputs Column - Sends Directly to WhatsApp */}
                <form onSubmit={handleWhatsAppSubmit} className="md:col-span-7 flex flex-col gap-3">
                  <div>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#161722] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-all"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Your Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#161722] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-all"
                    />
                  </div>

                  <div>
                    <textarea
                      rows={3}
                      name="message"
                      required
                      placeholder="Your Message / Project Requirements"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#161722] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-all resize-none"
                    />
                  </div>

                  {/* WhatsApp Direct Send Button */}
                  <button
                    type="submit"
                    className="w-full mt-1 flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] active:scale-[0.99] text-black font-bold text-xs sm:text-sm py-3 rounded-xl transition-all duration-300 shadow-[0_0_25px_rgba(37,211,102,0.35)] hover:shadow-[0_0_35px_rgba(37,211,102,0.55)] cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-black" />
                    <span>Send Message to WhatsApp</span>
                  </button>

                  {sentSuccess && (
                    <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs text-center flex items-center justify-center gap-1.5 animate-fadeIn">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>WhatsApp chat opened! Click Send in WhatsApp to deliver message.</span>
                    </div>
                  )}

                  <p className="text-[10px] text-neutral-500 text-center">
                    Message is automatically formatted with your details and sent to {targetWhatsAppDisplay}.
                  </p>
                </form>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
