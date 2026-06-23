import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, CheckCircle2, DollarSign, Calendar, Clock, Briefcase, ChevronRight } from 'lucide-react';
import { InquiryLead } from '../types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.contact-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-header',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Glass panel card reveal
      gsap.fromTo('.contact-panel',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-panel',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const [formData, setFormData] = useState<InquiryLead>({
    name: '',
    email: '',
    company: '',
    budget: 'medium',
    projectType: 'Full-Stack Custom Application',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [leadCode, setLeadCode] = useState('');

  const projectOptions = [
    'Full-Stack Custom Application',
    'High-Fidelity Frontend Refinement',
    'Custom D2C Storefront (e.g. FOLDI Style)',
    'Agency Collaboration/Partnership',
    'Comprehensive Healthcare UI Development'
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate elite server processing
    setTimeout(() => {
      // Create a unique Lead Identification Code
      const randHex = Math.random().toString(16).substring(2, 8).toUpperCase();
      setLeadCode(`HR-${randHex}`);
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section ref={containerRef} id="contact" className="py-20 md:py-28 px-4 md:px-8 max-w-5xl mx-auto relative">
      <div className="absolute top-[30%] right-[10%] w-80 h-80 bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-72 h-72 bg-emerald-500/5 blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="contact-header mb-12 md:mb-16 text-center">
        <p className="font-mono text-xs text-blue-400 uppercase tracking-widest mb-3">Lead Capture</p>
        <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-white">
          AGENCY PARTNERSHIP INQUIRY
        </h2>
        <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto">
          Currently taking on select, high-value enterprise software systems and premium D2C design architectures. Let us build your next competitive advantage.
        </p>
        <div className="h-[2px] w-12 bg-blue-500 mt-4 mx-auto" />
      </div>

      <div className="contact-panel glass-panel rounded-2xl border border-slate-900 overflow-hidden bg-slate-950/20 backdrop-blur-lg">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="contact-form"
              onSubmit={handleSubmit}
              id="agency-contact-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-6 md:p-10 space-y-6"
            >
              {/* Form Input Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Lead Name */}
                <div className="space-y-2">
                  <label htmlFor="lead-name" className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Client Partner Name *
                  </label>
                  <input
                    type="text"
                    id="lead-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Husain Raza"
                    className="w-full px-4 py-3 rounded-lg text-white text-sm glass-input font-sans"
                  />
                </div>

                {/* Lead Email */}
                <div className="space-y-2">
                  <label htmlFor="lead-email" className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Direct Corporate Email *
                  </label>
                  <input
                    type="email"
                    id="lead-email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="partner@corporate.com"
                    className="w-full px-4 py-3 rounded-lg text-white text-sm glass-input font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Optional Company Name */}
                <div className="space-y-2">
                  <label htmlFor="lead-company" className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Company / Entity (Optional)
                  </label>
                  <input
                    type="text"
                    id="lead-company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Skylerate inc"
                    className="w-full px-4 py-3 rounded-lg text-white text-sm glass-input font-sans"
                  />
                </div>

                {/* Selected Project Type */}
                <div className="space-y-2">
                  <label htmlFor="lead-project" className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Required Initiative Type *
                  </label>
                  <select
                    id="lead-project"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg text-white text-sm glass-input font-sans appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='m6 9 6 6 6-6'/></svg>")`, backgroundPosition: 'right 12px center', backgroundSize: '16px', backgroundRepeat: 'no-repeat' }}
                  >
                    {projectOptions.map((opt) => (
                      <option key={opt} className="bg-slate-950 text-white" value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Budgets Tier select */}
              <div className="space-y-3">
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Target Project Allocation Budget
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {(['small', 'medium', 'large', 'enterprise'] as const).map((tier) => {
                    const label =
                      tier === 'small'
                        ? '$5K - $10K USD'
                        : tier === 'medium'
                        ? '$10K - $25K USD'
                        : tier === 'large'
                        ? '$25K - $50K USD'
                        : '$50K+ Enterprise';

                    const isSelected = formData.budget === tier;
                    return (
                      <button
                        type="button"
                        key={tier}
                        onClick={() => setFormData({ ...formData, budget: tier })}
                        className={`p-3 rounded-lg border text-center transition-all duration-300 font-mono text-xs cursor-pointer ${
                          isSelected
                            ? 'bg-blue-500/10 border-blue-500 text-blue-400 font-semibold'
                            : 'border-slate-800 bg-slate-900/25 hover:border-slate-700 text-slate-400'
                        }`}
                      >
                        <DollarSign className="w-3.5 h-3.5 inline-block -mt-0.5 mr-0.5" />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Msg input */}
              <div className="space-y-2">
                <label htmlFor="lead-message" className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Project Brief & Strategic Objectives *
                </label>
                <textarea
                  id="lead-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Summarize the core objectives, timelines, and primary challenges of the system we will be architecting."
                  className="w-full px-4 py-3 rounded-lg text-white text-sm glass-input font-sans resize-none"
                />
              </div>

              {/* Submit CTA button */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="font-mono text-[10px] text-slate-500">
                  * Required records for priority consultation slots.
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  id="contact-submit-btn"
                  className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-700 text-white font-medium text-sm tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Engaging Security Servers...
                    </>
                  ) : (
                    <>
                      Transmit Strategic Brief
                      <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          ) : (
            /* Immersive Success Screen */
            <motion.div
              key="success-container"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 md:p-12 text-center space-y-6"
            >
              <div className="inline-flex p-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-2">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-4">
                <p className="font-mono text-xs text-emerald-400 tracking-widest uppercase font-semibold">
                  Transmission Authenticated
                </p>
                <h3 className="font-display font-medium text-2xl md:text-3xl text-white">
                  Thank You, {formData.name}
                </h3>
                <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">
                  Your corporate strategic brief has been securely transmitted. Our development consult desk will inspect your objectives. Expect a formal response at <span className="text-white font-medium underline">{formData.email}</span> within 12 business hours.
                </p>
              </div>

              {/* Lead metadata box */}
              <div className="max-w-md mx-auto bg-slate-900/50 rounded-xl border border-slate-900 p-5 space-y-3 font-mono text-xs text-left">
                <div className="flex justify-between items-center text-slate-500 pb-2 border-b border-slate-900">
                  <span>METADATA ATTRIBUTE</span>
                  <span>RECORDED STATE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Transaction ID:</span>
                  <span className="text-blue-400 font-bold">{leadCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Initiative Focus:</span>
                  <span className="text-white font-medium text-right truncate max-w-[200px]">{formData.projectType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Allocation tier:</span>
                  <span className="text-emerald-400 lowercase uppercase">
                    {formData.budget === 'small' ? 'Tier 1 ($5k-10k)' : formData.budget === 'medium' ? 'Tier 2 ($10k-25k)' : formData.budget === 'large' ? 'Tier 3 ($25k-50k)' : 'Tier 4 (Enterprise)'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Response Window:</span>
                  <span className="text-amber-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    &lt; 12 hrs
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      company: '',
                      budget: 'medium',
                      projectType: 'Full-Stack Custom Application',
                      message: ''
                    });
                  }}
                  id="reset-form-btn"
                  className="px-6 py-2.5 rounded-lg font-mono text-xs text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all duration-300 cursor-pointer"
                >
                  // Transmit Another Initiative Brief
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Trust Signatures footer lines */}
      <div className="mt-12 text-center grid grid-cols-1 sm:grid-cols-3 gap-6 text-slate-500 font-mono text-[10px] uppercase">
        <div className="flex items-center justify-center gap-2">
          <Briefcase className="w-3.5 h-3.5 text-blue-500" />
          <span>Skylerate Integrated Standard</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-blue-500" />
          <span>Active Operations: Lahore, PK</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Clock className="w-3.5 h-3.5 text-blue-500" />
          <span>GMT+5 Standby response</span>
        </div>
      </div>
    </section>
  );
}
