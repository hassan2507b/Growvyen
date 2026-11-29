import React, { useState, useEffect } from 'react';
import {
  Mail,
  MapPin,
  Quote,
  Check,
  Copy,
  LogIn,
  Lock,
  Loader2,
  Briefcase,
  ArrowRight,
  UserCheck,
  LogOut,
  ShieldCheck,
  Phone,
  Sparkles,
} from 'lucide-react';
import { SocialLinks } from './SocialIcons';
import { loginClient, submitWorkRequest } from '../lib/api';

const ENGAGEMENT_OPTIONS = [
  'Project Inquiry',
  'Project-Based Hire',
  'Monthly Retainer',
  'Full-Time / Contract Role',
];

const SERVICE_OPTIONS = [
  'Web Design',
  'Wix Studio',
  'Full Stack Development',
  'Organic SEO',
  'AI Development',
  'Software Development',
  'Custom Project',
];

const BUDGET_OPTIONS = [
  'Discuss via Contact',
  'Flexible / Custom Quote',
  'Short-Term Scope',
  'Long-Term Partnership',
];

export default function TestimonialsAndContact({
  user,
  selectedService,
  selectedEngagement,
  onAuthSuccess,
  onOpenAdminLogin,
  onOpenAdminPanel,
  onOpenMyRequests,
  onLogout,
  onShowToast,
}) {
  const testimonials = [
    {
      id: 1,
      quote:
        'Hassan delivered an outstanding website for our business. Highly professional, creative, and always responsive to our feedback!',
      name: 'Sarah Johnson',
      role: 'CEO, Tech Solutions',
      avatar: '/images/sarah-johnson-hd.jpg',
      fallbackAvatar: '/images/client-avatar.png',
    },
    {
      id: 2,
      quote:
        'Working with Hassan on our Wix Studio revamp was seamless. He met our tight deadline and increased our website conversion rate by over 45%!',
      name: 'David Miller',
      role: 'Founder, Miller Realty Luxury',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
      fallbackAvatar: '/images/client-avatar.png',
    },
    {
      id: 3,
      quote:
        'The technical SEO and lightning-fast loading speeds Hassan engineered helped us reach Google Page 1 within weeks. Exceptional developer!',
      name: 'Elena Rostova',
      role: 'Head of Growth, Luxe Dining',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      fallbackAvatar: '/images/client-avatar.png',
    },
    {
      id: 4,
      quote:
        'Hassan is a rare talent who blends high-end UI design with solid full stack development. Will definitely collaborate again on our next venture.',
      name: 'Michael Chen',
      role: 'CTO, NextGen Healthtech',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
      fallbackAvatar: '/images/client-avatar.png',
    },
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Client Email Gate State (Step 1)
  const [loginData, setLoginData] = useState({
    email: '',
    name: '',
    phone: '',
  });
  const [loggingIn, setLoggingIn] = useState(false);

  // Work / Hiring Request Form State (Step 2)
  const [formData, setFormData] = useState({
    engagementType: selectedEngagement?.engagementType || 'Project Inquiry',
    serviceType: selectedEngagement?.serviceType || selectedService || 'Web Design',
    budget: selectedEngagement?.budget || 'Discuss via Contact',
    companyOrRole: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState(null);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, serviceType: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (selectedEngagement) {
      setFormData((prev) => ({
        ...prev,
        engagementType: selectedEngagement.engagementType || prev.engagementType,
        serviceType: selectedEngagement.serviceType || prev.serviceType,
        budget: selectedEngagement.budget || prev.budget,
      }));
    }
  }, [selectedEngagement]);

  useEffect(() => {
    if (user?.role === 'client') {
      setFormData((prev) => ({
        ...prev,
        phone: prev.phone || user.phone || '',
      }));
    }
  }, [user]);

  const targetPhoneDisplay = '+92 371 0391108';
  const targetEmail = 'hassanwork.pk@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(targetEmail);
    setCopiedEmail(true);
    if (onShowToast) onShowToast(`Email copied: ${targetEmail}`, 'success');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleClientLogin = async (e) => {
    e.preventDefault();
    if (!loginData.email.trim() || !loginData.name.trim()) {
      if (onShowToast) onShowToast('Please enter both your Email and Full Name.', 'error');
      return;
    }

    setLoggingIn(true);
    try {
      const res = await loginClient({
        email: loginData.email.trim(),
        name: loginData.name.trim(),
        phone: loginData.phone.trim(),
      });
      if (onAuthSuccess) onAuthSuccess(res.user);
      if (onShowToast) {
        onShowToast(`Logged in as ${res.user.email}! You can now submit your request.`, 'success');
      }
    } catch (err) {
      if (err.data?.requiresAdminPassword && onOpenAdminLogin) {
        onOpenAdminLogin();
      }
      if (onShowToast) onShowToast(err.message || 'Could not sign in.', 'error');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    if (!formData.message.trim()) {
      if (onShowToast) onShowToast('Please describe your project or hiring requirements.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitWorkRequest({
        name: user.name,
        phone: formData.phone.trim(),
        engagementType: formData.engagementType,
        companyOrRole: formData.companyOrRole.trim(),
        serviceType: formData.serviceType,
        budget: formData.budget,
        message: formData.message.trim(),
      });
      setSubmittedRequest(res.request);
      setFormData((prev) => ({ ...prev, message: '', companyOrRole: '' }));
      if (onShowToast) {
        onShowToast('Saved to database & delivered to Hassan’s Admin Panel!', 'success');
      }
    } catch (err) {
      if (onShowToast) onShowToast(err.message || 'Failed to submit request.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const isHiringMode = formData.engagementType !== 'Project Inquiry';

  return (
    <section id="contact" className="py-16 sm:py-20 relative border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">
                Client Feedback &amp; Inquiry
              </span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white leading-tight">
              Let&apos;s Build Something <span className="text-[#f5a623]">Great</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed">
            Read what clients say, then sign in with your email to submit your project or hiring inquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Card: What Clients Say */}
          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#12131b]/95 via-[#0d0e13]/95 to-[#090a0d]/95 border border-white/10 hover:border-[#f5a623]/30 p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
                  What <span className="text-[#f5a623]">Clients Say</span>
                </h2>
                <div className="flex items-center gap-1 text-[#f5a623] text-xs">{'★'.repeat(5)}</div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed mb-6">
                Trusted by brands, startups, and hiring managers worldwide.
              </p>

              {/* Testimonial Quote Bubble */}
              <div className="relative rounded-2xl bg-[#151622]/90 border border-white/10 p-5 sm:p-6 mb-4 min-h-[180px] flex flex-col justify-between shadow-lg">
                <Quote className="w-8 h-8 text-[#f5a623]/70 mb-2 rotate-180" />

                <p className="text-xs sm:text-[13px] text-neutral-200 leading-relaxed font-normal italic mb-4">
                  "{testimonials[activeTestimonial].quote}"
                </p>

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

          {/* Right Card: Request Work / Hire Hassan */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#12131b]/95 via-[#0d0e13]/95 to-[#090a0d]/95 border border-white/10 hover:border-[#f5a623]/30 p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-300">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-white">
                  Hire Or <span className="text-[#f5a623]">Request Work</span>
                </h2>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#f5a623]/15 text-[#f5a623] border border-[#f5a623]/30 flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-3 h-3" />
                  Client Portal Enabled
                </span>
              </div>

              <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed mb-6">
                Sign in with your email to submit a project brief or hiring offer directly to Hassan&apos;s database and track live status updates.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Direct Contact Info Column (with 1 WhatsApp icon inside SocialLinks) */}
                <div className="md:col-span-5 flex flex-col gap-3.5">
                  <div
                    onClick={copyEmail}
                    title="Click to copy email address"
                    className="flex items-center gap-2.5 text-xs text-neutral-300 hover:text-[#f5a623] transition-colors group cursor-pointer p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#f5a623]/40"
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

                  <div className="flex items-center gap-2.5 text-xs text-neutral-300 p-3 rounded-xl bg-white/[0.03] border border-white/10">
                    <Phone className="w-4 h-4 text-[#f5a623] shrink-0" />
                    <span className="font-mono text-[11px] sm:text-xs text-neutral-200">
                      {targetPhoneDisplay}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-neutral-300 p-3 rounded-xl bg-white/[0.03] border border-white/10">
                    <MapPin className="w-4 h-4 text-[#f5a623] shrink-0" />
                    <span>Karachi, Pakistan • Remote Worldwide</span>
                  </div>

                  {/* Social Links (includes 1 clean WhatsApp icon) */}
                  <div className="pt-2">
                    <span className="block text-[11px] text-neutral-400 font-medium mb-2">
                      Connect on Social
                    </span>
                    <SocialLinks />
                  </div>
                </div>

                {/* Form Column: Step 1 Email Login OR Step 2 Work/Hiring Form */}
                <div className="md:col-span-7">
                  {!user ? (
                    <form
                      onSubmit={handleClientLogin}
                      className="rounded-2xl bg-[#161722]/90 border border-[#f5a623]/30 p-4 sm:p-5 flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <LogIn className="w-4 h-4 text-[#f5a623]" />
                          <span className="text-xs font-bold text-white">
                            Step 1: Login with Email to Continue
                          </span>
                        </div>
                        <Lock className="w-3.5 h-3.5 text-neutral-500" />
                      </div>

                      <p className="text-[11px] text-neutral-400 leading-relaxed">
                        Enter your email and name to unlock the project &amp; hiring form. Your submission will be saved directly to Hassan&apos;s workspace.
                      </p>

                      <input
                        type="email"
                        required
                        placeholder="Your Email Address *"
                        value={loginData.email}
                        onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                        className="w-full bg-[#0f1018] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all"
                      />

                      <input
                        type="text"
                        required
                        placeholder="Your Full Name *"
                        value={loginData.name}
                        onChange={(e) => setLoginData({ ...loginData, name: e.target.value })}
                        className="w-full bg-[#0f1018] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all"
                      />

                      <input
                        type="tel"
                        placeholder="Phone Number (Optional)"
                        value={loginData.phone}
                        onChange={(e) => setLoginData({ ...loginData, phone: e.target.value })}
                        className="w-full bg-[#0f1018] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all"
                      />

                      <button
                        type="submit"
                        disabled={loggingIn}
                        className="w-full mt-1 flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#ffb830] disabled:opacity-60 text-black font-bold text-xs sm:text-sm py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(245,166,35,0.35)] cursor-pointer"
                      >
                        {loggingIn ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Signing in...</span>
                          </>
                        ) : (
                          <>
                            <span>Login with Email &amp; Continue</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={onOpenAdminLogin}
                        className="text-[11px] text-neutral-400 hover:text-[#f5a623] transition-colors text-center mt-1 cursor-pointer"
                      >
                        Are you Hassan (Admin)? <span className="underline">Login to Admin Panel</span>
                      </button>
                    </form>
                  ) : user.role === 'admin' ? (
                    <div className="rounded-2xl bg-[#161722]/90 border border-[#f5a623]/40 p-5 space-y-4">
                      <div className="flex items-center gap-2 text-[#f5a623]">
                        <ShieldCheck className="w-5 h-5" />
                        <span className="text-sm font-bold text-white">Logged in as Admin</span>
                      </div>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        You are currently signed in with your fixed admin account (<span className="text-[#f5a623] font-mono">{user.email}</span>). Open the Admin Panel to review client logins, work requests, and hiring inquiries.
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={onOpenAdminPanel}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f5a623] hover:bg-[#ffb830] text-black font-bold text-xs cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Open Admin Panel</span>
                        </button>
                        <button
                          type="button"
                          onClick={onLogout}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 text-xs cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Logout to Test Client Form</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitRequest} className="flex flex-col gap-3">
                      {/* Logged-in Client Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <UserCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                          <div className="truncate">
                            <span className="font-semibold text-white">{user.name}</span>
                            <span className="text-emerald-300/90 ml-1.5 font-mono text-[11px]">
                              ({user.email})
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={onOpenMyRequests}
                            className="text-[11px] font-semibold text-[#f5a623] hover:underline cursor-pointer"
                          >
                            My Requests
                          </button>
                          <span className="text-neutral-600">|</span>
                          <button
                            type="button"
                            onClick={onLogout}
                            className="text-[11px] text-neutral-400 hover:text-white cursor-pointer"
                          >
                            Switch Email
                          </button>
                        </div>
                      </div>

                      {/* Engagement / Hiring Type & Service */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                          value={formData.engagementType}
                          onChange={(e) => setFormData({ ...formData, engagementType: e.target.value })}
                          aria-label="Hiring or Inquiry Type"
                          className="w-full bg-[#161722] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#f5a623] transition-all"
                        >
                          {ENGAGEMENT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>

                        <select
                          value={formData.serviceType}
                          onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                          aria-label="Service or Role Needed"
                          className="w-full bg-[#161722] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#f5a623] transition-all"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          aria-label="Estimated Budget or Salary"
                          className="w-full bg-[#161722] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#f5a623] transition-all"
                        >
                          {BUDGET_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>

                        <input
                          type="tel"
                          placeholder="Phone Number (Optional)"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-[#161722] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all"
                        />
                      </div>

                      {isHiringMode && (
                        <input
                          type="text"
                          placeholder="Company Name / Job Role (e.g. Acme Corp - Senior Frontend)"
                          value={formData.companyOrRole}
                          onChange={(e) => setFormData({ ...formData, companyOrRole: e.target.value })}
                          className="w-full bg-[#161722] border border-[#f5a623]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all"
                        />
                      )}

                      <textarea
                        rows={3}
                        name="message"
                        required
                        placeholder={
                          isHiringMode
                            ? 'Share role details, timeline, tech stack, or hiring expectations...'
                            : 'Describe what work you want done (website, AI bot, SEO, software, etc.)...'
                        }
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#161722] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all resize-none"
                      />

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full mt-1 flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#ffb830] disabled:opacity-60 active:scale-[0.99] text-black font-bold text-xs sm:text-sm py-3 rounded-xl transition-all duration-300 shadow-[0_0_25px_rgba(245,166,35,0.35)] cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Saving Request...</span>
                          </>
                        ) : (
                          <>
                            <Briefcase className="w-4 h-4" />
                            <span>
                              {isHiringMode ? 'Submit Hiring Request' : 'Submit Request to Hassan'}
                            </span>
                          </>
                        )}
                      </button>

                      {submittedRequest && (
                        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-xs flex flex-wrap items-center justify-between gap-2 animate-fadeIn">
                          <div className="flex items-center gap-1.5 font-semibold text-emerald-300">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>Request #{submittedRequest.id} saved &amp; sent to Admin Panel!</span>
                          </div>
                          <button
                            type="button"
                            onClick={onOpenMyRequests}
                            className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-[11px] cursor-pointer"
                          >
                            Track Status
                          </button>
                        </div>
                      )}
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
