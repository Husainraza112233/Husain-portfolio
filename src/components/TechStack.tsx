import React, { useState, useEffect, useRef } from 'react';
import { Code, Server, Flame, Sparkles, Orbit, CheckCircle2 } from 'lucide-react';
import TiltCard from './TiltCard';
import { SkillCategory, SkillItem } from '../types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'frontend' | 'backend-ready' | 'animations'>('all');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.stack-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.stack-header',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Filters reveal
      gsap.fromTo('.stack-filter-bar',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.stack-filter-bar',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Footer statistics container reveal
      gsap.fromTo('.stack-footer-cta',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.stack-footer-cta',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Animate skill card grid gracefully whenever selectedCategory updates
  useEffect(() => {
    gsap.fromTo('.stack-card-item',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        overwrite: 'auto'
      }
    );
  }, [selectedCategory]);

  const categories: SkillCategory[] = [
    {
      id: 'frontend',
      title: 'Frontend Mastery',
      description: 'Expert-level design execution, structural state, and visual fidelity.',
      accentColor: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React 18 & 19 Ecosystem', category: 'frontend', level: 95, years: 4, icon: '⚛️', note: 'Advanced state architectures, concurrent rendering hooks.' },
        { name: 'TypeScript Integration', category: 'frontend', level: 92, years: 3, icon: '📘', note: 'Strict typing patterns, custom declarations, robust type safety.' },
        { name: 'Tailwind CSS v3 & v4', category: 'frontend', level: 98, years: 4, icon: '🎨', note: 'Bespoke custom layouts, fluid tokens, custom core layer extensions.' },
        { name: 'Responsive Layout Mechanics', category: 'frontend', level: 100, years: 4, icon: '📱', note: 'Cross-viewport fluid ratios, accessibility standard mappings.' },
        { name: 'HTML5 Semantic Structure', category: 'frontend', level: 95, years: 4, icon: '🌐', note: 'Compliant structural frames, optimal meta configurations.' }
      ]
    },
    {
      id: 'backend-ready',
      title: 'Backend Architecture Learning Curve',
      description: 'Acquiring high-load infrastructure, routing services, and system storage strategies.',
      accentColor: 'from-amber-500 to-orange-500',
      skills: [
        { name: 'Node.js & Express Server Environments', category: 'backend-ready', level: 75, years: 1, icon: '🟢', note: 'API proxy routers, CORS filters, request parsers.' },
        { name: 'PostgreSQL & Relational SQL Storage', category: 'backend-ready', level: 68, years: 1, icon: '💾', note: 'Relational indices, database tables mapping, clean queries.' },
        { name: 'REST & WebSocket Pipelines', category: 'backend-ready', level: 72, years: 1.5, icon: '⚡', note: 'Real-time telemetry endpoints, socket state syncing.' },
        { name: 'Cloud Systems Deployment', category: 'backend-ready', level: 65, years: 1, icon: '☁️', note: 'Container orchestration, environment configuration safety.' }
      ]
    },
    {
      id: 'animations',
      title: 'Animation & Interaction Engineering',
      description: 'Programming premium, natural interactive loops that enhance user focus.',
      accentColor: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Framer Motion (motion/react)', category: 'animations', level: 92, years: 3, icon: '✨', note: 'Layout transitions, state-driven staggers, complex gestures.' },
        { name: 'GSAP Architecture Principles', category: 'animations', level: 85, years: 2, icon: '🌪️', note: 'Timeline synchronization, structural scroll animations.' },
        { name: '3D Interaction & CSS Transform Engine', category: 'animations', level: 90, years: 3, icon: '🌀', note: 'Interactive tilt matrix calculations, glass shader shines.' }
      ]
    }
  ];

  // Helper to extract filtered lists
  const getFilteredSkills = () => {
    if (selectedCategory === 'all') {
      return categories.flatMap(c => c.skills);
    }
    const cat = categories.find(c => c.id === selectedCategory);
    return cat ? cat.skills : [];
  };

  const filteredSkills = getFilteredSkills();

  return (
    <section ref={containerRef} id="stack" className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto relative">
      <div className="absolute top-[10%] left-[40%] text-white w-96 h-96 bg-purple-500/5 blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="stack-header mb-12 md:mb-16 text-center md:text-left">
        <p className="font-mono text-xs text-blue-400 uppercase tracking-widest mb-3">Toolbox & Core Skills</p>
        <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-white">
          THE ENGINE ROOM
        </h2>
        <div className="h-[2px] w-12 bg-blue-500 mt-4 mx-auto md:mx-0" />
      </div>

      {/* Category Filter Controls */}
      <div className="stack-filter-bar flex flex-wrap items-center justify-center md:justify-start gap-2 mb-10 pb-2 border-b border-slate-900">
        <button
          onClick={() => setSelectedCategory('all')}
          id="stack-filter-all"
          className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-blue-500/10 border border-blue-500/30 text-blue-400 font-semibold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/40 border border-transparent'
          }`}
        >
          // ALL SYSTEM ENGINES
        </button>

        <button
          onClick={() => setSelectedCategory('frontend')}
          id="stack-filter-fe"
          className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
            selectedCategory === 'frontend'
              ? 'bg-blue-500/10 border border-blue-500/30 text-blue-400 font-semibold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/40 border border-transparent'
          }`}
        >
          <Code className="w-3.5 h-3.5" />
          FRONTEND MASTERY
        </button>

        <button
          onClick={() => setSelectedCategory('backend-ready')}
          id="stack-filter-be"
          className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
            selectedCategory === 'backend-ready'
              ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/40 border border-transparent'
          }`}
        >
          <Server className="w-3.5 h-3.5" />
          BACKEND TRAJECTORY
        </button>

        <button
          onClick={() => setSelectedCategory('animations')}
          id="stack-filter-anim"
          className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
            selectedCategory === 'animations'
              ? 'bg-purple-500/10 border border-purple-500/30 text-purple-400 font-semibold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/40 border border-transparent'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          INTERACTION MECHANICS
        </button>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filteredSkills.map((skill, index) => {
          // Dynamic category borders and badges
          const isFrontend = skill.category === 'frontend';
          const isBackend = skill.category === 'backend-ready';
          const badgeStyle = isFrontend
            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
            : isBackend
            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
            : 'bg-purple-500/10 text-purple-400 border border-purple-500/20';

          const glowColor = isFrontend
            ? 'rgba(59, 130, 246, 0.12)'
            : isBackend
            ? 'rgba(245, 158, 11, 0.12)'
            : 'rgba(168, 85, 247, 0.12)';

          const levelLabel = isFrontend
            ? `${skill.level}% Mastered`
            : isBackend
            ? `${skill.level}% Learning curve acquired`
            : `${skill.level}% Optimized`;

          return (
            <div
              key={skill.name}
              className="stack-card-item opacity-0 transform translate-y-5"
            >
              <TiltCard
                glowColor={glowColor}
                className="h-full border border-slate-900 bg-slate-950/15 backdrop-blur-md flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Skill Badge and Meta Row */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" role="img" aria-label={skill.name}>
                      {skill.icon}
                    </span>
                    <span className={`text-[10px] font-mono font-medium tracking-wider uppercase px-2 py-0.5 rounded ${badgeStyle}`}>
                      {skill.category.replace('-ready', '')}
                    </span>
                  </div>

                  {/* Skill Title & Lifespan */}
                  <div className="space-y-1">
                    <h3 className="font-display font-medium text-lg text-white">
                      {skill.name}
                    </h3>
                    <p className="font-mono text-[10px] text-slate-500">
                      {skill.years ? `Refination period: ${skill.years} years` : 'Actively expanding index'}
                    </p>
                  </div>

                  {/* Performance Slider Metric */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-slate-400">System Proficiency</span>
                      <span className={isFrontend ? 'text-blue-400' : isBackend ? 'text-amber-400' : 'text-purple-400'}>
                        {levelLabel}
                      </span>
                    </div>

                    {/* Progress Lane */}
                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${
                          isFrontend
                            ? 'from-blue-600 to-cyan-400'
                            : isBackend
                            ? 'from-amber-600 to-orange-400'
                            : 'from-purple-600 to-pink-400'
                        }`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Conceptual Detail Note */}
                <div className="mt-5 pt-4 border-t border-slate-900/40 text-xs text-slate-400 leading-relaxed font-sans">
                  {skill.note || 'Pioneering optimal delivery models.'}
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>

      {/* Trajectory Stat Indicators */}
      <div className="stack-footer-cta mt-16 bg-slate-950/30 border border-slate-900 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 shrink-0">
            <Orbit className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h4 className="font-display font-medium text-base text-white">Future Agency Blueprint Ready</h4>
            <p className="text-slate-400 text-xs md:text-sm mt-0.5">
              Integrating digital commerce workflows, custom API protocols, and premium design patterns.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 rounded-full px-4.5 py-1.5 font-mono text-xs text-slate-400 shrink-0 self-start md:self-auto">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Continuous Integration Verified</span>
        </div>
      </div>
    </section>
  );
}
