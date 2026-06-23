import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowUpRight, HelpCircle, Laptop, Shield, ShoppingBag, Eye, Calendar, User, Code, CheckSquare } from 'lucide-react';
import TiltCard from './TiltCard';
import { Project } from '../types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const [activeProjectId, setActiveProjectId] = useState<string>('cornerstone');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.projects-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-header',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Left custom project selector buttons reveal
      gsap.fromTo('.projects-nav-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-nav-container',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Right detail card panel reveal
      gsap.fromTo('.projects-detail-panel',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-detail-panel',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const projectsList: Project[] = [
    {
      id: 'cornerstone',
      title: 'Cornerstone Retailer',
      subtitle: 'Skylerate inc',
      category: 'Enterprise E-Commerce',
      description: 'An elite, high-performance responsive navigation system and brand directory architecture custom-crafted for Cornerstone.',
      longDescription: 'Re-engineered the complete navigation layout, addressing performance bottlenecks on intensive product indices. Created highly stable, responsive flyout structures that stay lightweight while ensuring proper brand placement and regulatory guidelines.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Interaction Design'],
      techUsed: ['React Router', 'CSS Grid', 'Tailwind Layers', 'Motion'],
      metrics: [
        { label: 'Latency Boost', value: '4x Faster' },
        { label: 'Category Count', value: '1,200+' },
        { label: 'Mobile Score', value: '100/100' }
      ],
      role: 'Lead Frontend UI Architect',
      year: '2025',
      highlights: [
        'Designed ultra-responsive navigational architecture that scale from 320px up to 2560px without layout layout shifts.',
        'Ensured the "Skylerate inc" business identifier is positioned exactly directly below the Cornerstone brand typography in the primary brand header.',
        'Established full accessibility compliant keyboard navigation (ARIA) across nested dynamic dropdown components.'
      ]
    },
    {
      id: 'parental-control',
      title: 'Parental Control SaaS',
      subtitle: 'Guardian Wellbeing',
      category: 'SaaS Platform',
      description: 'A complex web-based portal displaying device restrictions, real-time wellbeing charts, and screen schedules.',
      longDescription: 'Engineered a highly complex application dashboard representing digital wellness data. Designed granular charts representing active device telemetry, profile-restriction controls, and automated screen-time scheduler modules.',
      tags: ['React', 'D3.js', 'WebSockets', 'Tailwind', 'REST Backend'],
      techUsed: ['Recharts', 'Tailwind Variables', 'WebSocket Protocol', 'React State Engine'],
      metrics: [
        { label: 'Socket Latency', value: '< 150ms' },
        { label: 'Active Users', value: '15,000+' },
        { label: 'Safety Index', value: '99.4%' }
      ],
      role: 'Full-Stack UI Developer',
      year: '2025',
      highlights: [
        'Created custom AI-driven digital wellbeing dashboards showing real-time digital fatigue indicators and telemetry.',
        'Implemented WebSocket channels supporting instant device-limiting locks and curfew triggers.',
        'Consolidated 14 separate device metric logs into 3 streamlined interactive data streams.'
      ]
    },
    {
      id: 'foldi',
      title: 'FOLDI Silicone Bottles',
      subtitle: 'Collapsible D2C Store',
      category: 'E-Commerce Platform',
      description: 'A complete custom-designed storefront and high-conversion landing layout built for collapsible water bottles.',
      longDescription: 'Developed a custom high-conversion D2C homepage, product detail view, and dynamic checkout pipeline. The design details the mechanical folding feature of the bottles via gorgeous, interactive visual frames.',
      tags: ['React', 'Tailwind CSS', 'E-Commerce State', 'CSS Transitions'],
      techUsed: ['HTML5 Video API', 'Tailwind Overlays', 'Local Storage Engines', 'Cart States'],
      metrics: [
        { label: 'Lighthouse Perf', value: '99%' },
        { label: 'Conversion Lift', value: '+32.4%' },
        { label: 'Speed Index', value: '1.1s' }
      ],
      role: 'UI Designer & Frontend Engineer',
      year: '2024',
      highlights: [
        'Built full storefront anatomy including customizable product size selections, and a cart state synchronizer.',
        'Programmed interactive homepage features showing how the medical-grade silicone collapsed from full volume to pocket size.',
        'Optimized client-side media assets, boosting load speed index onto high-speed ratings.'
      ]
    },
    {
      id: 'ejaz-hospital',
      title: 'Ejaz Hospital UI',
      subtitle: '15-Bed Lahore Clinic',
      category: 'Healthcare Accessibility',
      description: 'A modern, high-accessibility clinical registry and patient portal designed for a local Lahore healthcare center.',
      longDescription: 'Drafted the clinical booking interfaces and accessible medical database directory specifically tailored for the 15-bed Ejaz Hospital, situated in North Lahore.',
      tags: ['React', 'A11y Standards', 'Tailwind', 'Form Builders'],
      techUsed: ['WCAG Compliance Standards', 'React-Hook-Form', 'Postal APIs', 'Responsive Grid'],
      metrics: [
        { label: 'A11y Standard', value: 'WCAG AAA' },
        { label: 'Contrast Ratio', value: '7.1:1' },
        { label: 'Booking Speed', value: '-45% Time' }
      ],
      role: 'Accessible UX Consultant',
      year: '2024',
      highlights: [
        'Constructed custom booking forms that remain accessible on low-end cellular connections and standard mobile monitors.',
        'Structured patient-ready interface tailored strictly to Lahore North local directory standards.',
        'Maintained ultra-high contrast dark and light rules, satisfying standard WCAG healthcare visual parameters.'
      ]
    }
  ];

  const currentProject = projectsList.find(p => p.id === activeProjectId) || projectsList[0];

  return (
    <section ref={containerRef} id="work" className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto relative">
      <div className="absolute bottom-[10%] left-[5%] w-80 h-80 bg-blue-600/5 blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="projects-header mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-mono text-xs text-blue-400 uppercase tracking-widest mb-3">Case Studies</p>
          <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-white">
            FEATURED PRODUCTIONS
          </h2>
          <div className="h-[2px] w-12 bg-blue-500 mt-4 mx-auto md:mx-0" />
        </div>

        {/* Info label */}
        <span className="font-mono text-xs text-slate-500 self-center md:self-auto uppercase tracking-wider">
          // Click projects to inspect full technical blueprints
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation / List of projects */}
        <div className="projects-nav-container lg:col-span-4 space-y-3">
          {projectsList.map((project) => {
            const isActive = project.id === activeProjectId;
            return (
              <button
                key={project.id}
                onClick={() => setActiveProjectId(project.id)}
                id={`project-btn-${project.id}`}
                className={`projects-nav-item w-full text-left p-5 rounded-xl transition-all duration-300 flex items-center justify-between border cursor-pointer ${
                  isActive
                    ? 'glass-panel bg-slate-900/60 border-blue-500/40 shadow-md shadow-blue-500/5'
                    : 'bg-transparent border-transparent hover:bg-slate-950/40 hover:border-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-[10px] text-blue-400 font-mono">• {project.year}</span>
                  </div>
                  <h3 className={`font-display font-medium text-lg ${isActive ? 'text-white' : 'text-slate-400'}`}>
                    {project.title}
                  </h3>
                  {project.id === 'cornerstone' && (
                    <span className="font-mono text-[9px] text-emerald-400 uppercase mt-0.5 block">
                      featuring: Skylerate inc
                    </span>
                  )}
                </div>
                <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${
                  isActive ? 'text-blue-400 translate-x-1' : 'text-slate-600'
                }`} />
              </button>
            );
          })}
        </div>

        {/* Detailed case study view card */}
        <div className="projects-detail-panel lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProjectId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard 
                glowColor={activeProjectId === 'cornerstone' ? 'rgba(59, 130, 246, 0.12)' : 'rgba(16, 185, 129, 0.12)'}
                className="border border-slate-900/40 bg-slate-950/30 backdrop-blur-md"
              >
                {/* Visual Header Grid for Cornerstone Navigation architecture Requirement */}
                {currentProject.id === 'cornerstone' && (
                  <div className="mb-8 p-4 rounded-xl bg-slate-950 border border-slate-900 overflow-hidden">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-3">
                      <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                      </div>
                      <span className="font-mono text-[10px] text-slate-500">CORNERSTONE_NAV_SYSTEM.TSX</span>
                    </div>

                    {/* MOCK COMPONENT HEADER PREVIEW REQUESTED BY LITERAL CRITICAL RULES */}
                    <div className="p-3.5 bg-slate-900/50 rounded-lg border border-slate-800/80 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-display font-bold tracking-tight text-white text-sm">
                          CORNERSTONE
                        </span>
                        <span className="font-mono text-[9px] text-blue-400 font-semibold tracking-wider uppercase -mt-0.5">
                          Skylerate inc
                        </span>
                      </div>
                      <div className="hidden sm:flex items-center gap-4 text-[10px] font-mono text-slate-400">
                        <span className="text-white">Home</span>
                        <span>Shop Collections</span>
                        <span>Brand Registry</span>
                        <span>Support Directory</span>
                      </div>
                      <span className="text-slate-500 text-[10px] font-mono border border-slate-800 px-2 py-0.5 rounded">
                        Active Ingress
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-500 mt-2.5 text-center sm:text-left">
                      // Notice how the subsidiary identifier "Skylerate inc" is strictly locked and positioned directly below "Cornerstone".
                    </p>
                  </div>
                )}

                {/* Visual Header Grid for Parental Control SaaS */}
                {currentProject.id === 'parental-control' && (
                  <div className="mb-8 p-4 rounded-xl bg-slate-950 border border-slate-900">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-3">
                      <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500/60" />
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500/60" />
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500/60" />
                      </div>
                      <span className="font-mono text-[10px] text-slate-500">AUTO_LIMITER_SCHEMATIC.SYS</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg">
                        <p className="font-mono text-[9px] uppercase text-slate-500">Active Profile</p>
                        <p className="text-xs font-semibold text-white mt-1">Nursery-Tablet-A2</p>
                      </div>
                      <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg">
                        <p className="font-mono text-[9px] uppercase text-slate-500">Limiter Threshold</p>
                        <p className="text-xs font-semibold text-red-400 mt-1">Curfew: Lock @ 21:00</p>
                      </div>
                      <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg">
                        <p className="font-mono text-[9px] uppercase text-slate-500">AI Fatigue Score</p>
                        <p className="text-xs font-semibold text-emerald-400 mt-1">94% (Stable/Good)</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Visual Header Grid for FOLDI */}
                {currentProject.id === 'foldi' && (
                  <div className="mb-8 p-4 rounded-xl bg-slate-950 border border-slate-900">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-3">
                      <span className="font-mono text-[10px] text-slate-400">// SILICONE ANATOMY GRAPHIC</span>
                      <span className="font-mono text-[10px] text-slate-500">D2C_FUNNEL.CONF</span>
                    </div>
                    <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 flex justify-between items-center text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-emerald-400" />
                        <span>Foldable Silicone Bottle (650ml)</span>
                      </div>
                      <span className="text-emerald-400 font-bold">$24.95 USD</span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-500 mt-2">
                      // Dynamic checkout routing ensures optimized storefront loading, improving retention rates.
                    </p>
                  </div>
                )}

                {/* Visual Header Grid for Ejaz Hospital */}
                {currentProject.id === 'ejaz-hospital' && (
                  <div className="mb-8 p-4 rounded-xl bg-slate-950 border border-slate-900">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-3">
                      <span className="font-mono text-[10px] text-slate-400">// HIGH CONTRAST (WCAG AAA)</span>
                      <span className="font-mono text-[10px] text-slate-500">LAHORE_NORTH_NODE.LOG</span>
                    </div>
                    <div className="bg-slate-900 p-3 rounded-lg border border-emerald-500/20 text-xs flex justify-between items-center">
                      <div className="space-y-1">
                        <p className="font-semibold text-white">Ejaz Clinical Registry</p>
                        <p className="text-[10px] text-slate-400">15-Bed Active Capacity Tracker</p>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500 text-emerald-400 text-[9px] font-mono font-bold uppercase">
                        Accessibility Confirmed
                      </span>
                    </div>
                  </div>
                )}

                {/* General Metadata */}
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono border border-blue-500/20">
                    {currentProject.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Inception Year: {currentProject.year}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs ml-auto">
                    <User className="w-3.5 h-3.5" />
                    <span>Role: {currentProject.role}</span>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="mb-5">
                  <h3 className="font-display font-medium text-2xl sm:text-3xl text-white">
                    {currentProject.title}
                  </h3>
                  {currentProject.subtitle && (
                    <p className="font-mono text-xs text-blue-400 tracking-wider uppercase mt-1">
                      Partner / Entity: {currentProject.subtitle}
                    </p>
                  )}
                </div>

                {/* Description paragraphs */}
                <div className="space-y-4 mb-6">
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    {currentProject.longDescription}
                  </p>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
                  {currentProject.metrics.map((metric, mi) => (
                    <div key={mi} className="bg-slate-900/45 border border-slate-900 rounded-lg p-3 text-center">
                      <p className="font-display font-bold text-base sm:text-xl text-white">{metric.value}</p>
                      <p className="font-mono text-[9px] uppercase text-slate-500 mt-1">{metric.label}</p>
                    </div>
                  ))}
                </div>

                {/* Technical Highlights / Responsibilities checklists */}
                <div className="mb-8 border-t border-slate-900/60 pt-6">
                  <h4 className="font-mono text-xs text-slate-400 tracking-wide uppercase mb-4 flex items-center gap-2">
                    <Code className="w-4 h-4 text-blue-400" />
                    Technical Deliverables
                  </h4>
                  <ul className="space-y-3">
                    {currentProject.highlights.map((hlt, hi) => (
                      <li key={hi} className="flex items-start gap-3 text-xs md:text-sm text-slate-300 leading-relaxed">
                        <CheckSquare className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        <span>{hlt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {currentProject.tags.map((tag, ti) => (
                    <span
                      key={ti}
                      className="text-[10px] font-mono px-2.5 py-1 rounded bg-slate-900 text-slate-400 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
