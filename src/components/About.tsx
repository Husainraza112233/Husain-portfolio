import React, { useEffect, useRef } from 'react';
import { Landmark, Compass, Award, Rocket, CheckCircle2 } from 'lucide-react';
import TiltCard from './TiltCard';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal the section header
      gsap.fromTo('.about-header', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-header',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Reveal left narrative card
      gsap.fromTo('.about-card-left',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-card-left',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Reveal right roadmap items
      gsap.fromTo('.about-roadmap-item',
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-roadmap-container',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const roadmapSteps = [
    {
      phase: "Phase 01",
      title: "The Frontend Masterclass",
      desc: "Architecting interactive user environments using React, Tailwind and advanced animation libraries. Over 4 years of refining UX fidelity.",
      status: "Active / Perfected",
      icon: Compass,
      color: "text-blue-400"
    },
    {
      phase: "Phase 02",
      title: "Extending Infrastructure",
      desc: "Delving deep into Node.js, server-side database indices, cloud computing models, and high-performance system routing configurations.",
      status: "In Progress / Scaled",
      icon: Landmark,
      color: "text-amber-400"
    },
    {
      phase: "Phase 03",
      title: "Launching the Digital Agency",
      desc: "Synthesizing full product lifecycles into a boutique agency service. Building custom-designed software ecosystems for founders globally.",
      status: "Horizon 2026/27",
      icon: Rocket,
      color: "text-emerald-400"
    }
  ];

  return (
    <section ref={containerRef} id="about" className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto relative">
      <div className="absolute top-[40%] right-[5%] w-72 h-72 bg-emerald-500/5 blur-[120px] pointer-events-none" />

      {/* Section Title */}
      <div className="about-header mb-16 md:mb-20 text-center md:text-left">
        <p className="font-mono text-xs text-blue-400 uppercase tracking-widest mb-3">Origins & Trajectory</p>
        <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-white">
          THE VISIONARY JOURNEY
        </h2>
        <div className="h-[2px] w-12 bg-blue-500 mt-4 mx-auto md:mx-0" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Left Side: Short, persuasive brand narrative */}
        <div className="about-card-left lg:col-span-5 space-y-6">
          <TiltCard 
            glowColor="rgba(16, 185, 129, 0.1)" 
            className="border border-slate-900/60 bg-slate-950/25 backdrop-blur-md"
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-emerald-400" />
              <span className="font-mono text-xs tracking-wider text-emerald-400 uppercase">THE MISSION STATMENT</span>
            </div>

            <h3 className="font-display font-medium text-2xl text-white mb-4 leading-snug">
              Bridging Pixel-Perfect UX with Bulletproof Systems.
            </h3>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
              I am <span className="text-white font-medium">Husain Raza</span>, a digital craftsman based in the energetic tech hub of <span className="text-white font-medium">Lahore, Pakistan</span>. 
              My expertise lives in creating immersive client-side software environments where typography, structural speed, and layout fluidly interact.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              While my roots are in crafting elite frontend architectures, I am aggressively expanding into back-end frameworks, system scaling, and custom databases. My ultimate horizon is clear: to establish a top-tier digital agency that produces breathtaking client solutions.
            </p>

            <div className="border-t border-slate-900 pt-6 space-y-3">
              <div className="flex items-center gap-3 text-xs md:text-sm text-slate-300 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Lahore, Pakistan Base of Operations</span>
              </div>
              <div className="flex items-center gap-3 text-xs md:text-sm text-slate-300 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Premium Quality Standard Protocol</span>
              </div>
              <div className="flex items-center gap-3 text-xs md:text-sm text-slate-300 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>End-to-End Agency Development Pipeline</span>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Right Side: Trajectory roadmap steps */}
        <div className="lg:col-span-7 space-y-6">
          <p className="font-mono text-xs text-slate-400 tracking-wider uppercase mb-4 text-center lg:text-left">
            // STRATEGIC AGENCY GROWTH PATHWAY
          </p>
          
          <div className="about-roadmap-container space-y-4">
            {roadmapSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={index}
                  className="about-roadmap-item glass-panel p-6 rounded-xl flex flex-col md:flex-row gap-5 items-start border border-slate-900 hover:border-slate-800 transition-all duration-300"
                >
                  <div className={`p-3 rounded-lg bg-slate-900 border border-slate-800 shrink-0 ${step.color}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="space-y-2 w-full">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 w-full">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] tracking-widest text-blue-500 uppercase font-semibold">
                          {step.phase}
                        </span>
                        <h4 className="font-display font-medium text-lg text-white">
                          {step.title}
                        </h4>
                      </div>
                      <span className="font-mono text-[10px] text-slate-400 bg-slate-950/60 border border-slate-900 px-2.5 py-0.5 rounded-full inline-block self-start md:self-auto">
                        {step.status}
                      </span>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
