import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Terminal, Globe, Calendar, Layers, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
  onExploreWorkClick: () => void;
}

export default function Hero({ onContactClick, onExploreWorkClick }: HeroProps) {
  const [lahoreTime, setLahoreTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setLahoreTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-4 md:px-8 py-12 md:py-20 overflow-hidden">
      {/* Decorative neon gradient blur background blobs */}
      <div className="absolute top-[20%] left-[15%] w-72 h-72 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-80 h-80 rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none" />

      {/* Futuristic Header Metadata line */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8 z-10 flex flex-wrap items-center justify-center gap-3 md:gap-4 font-mono text-xs text-slate-400"
      >
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-slate-200">AVAILABLE FOR INQUIRIES</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md">
          <Globe className="w-3.5 h-3.5 text-blue-400 animate-spin-slow" />
          <span>LAHORE, PK: <span className="text-blue-300 font-medium">{lahoreTime || '01:45 PM'}</span></span>
        </div>
      </motion.div>

      {/* Main Hero Header */}
      <div className="text-center max-w-4xl z-10">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-mono text-xs md:text-sm tracking-[0.25em] text-blue-400 uppercase mb-4"
        >
          Architecting High-Fidelity Digital Systems
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-medium text-4xl sm:text-6xl md:text-8xl tracking-tight text-white mb-6 leading-[1.05]"
        >
          HUSAIN RAZA
        </motion.h1>

        {/* Dynamic visual separator */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: 'easeInOut' }}
          className="h-[1px] w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto mb-10 md:mb-12 px-2"
        >
          Frontend Engineer venturing into raw backend infrastructure. 
          Pioneering premium digital solutions for future-focused startups, and founding the next paradigm of full-scale digital agencies.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
        >
          <button
            onClick={onContactClick}
            id="hero-cta-agency"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm tracking-wide transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
          >
            Launch Agency Inquiry
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            onClick={onExploreWorkClick}
            id="hero-cta-explore"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel text-slate-300 hover:text-white font-medium text-sm tracking-wide transition-all duration-300 hover:bg-slate-800/40 hover:border-slate-700 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Layers className="w-4 h-4 text-slate-400" />
            Explore Case Studies
          </button>
        </motion.div>
      </div>

      {/* Floating features / capabilities dashboard indicators */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 md:mt-24 px-4"
      >
        <div className="glass-panel p-4 rounded-xl bg-slate-950/20 backdrop-blur-lg border border-slate-900 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-slate-500">Architecture</p>
            <p className="font-display font-medium text-xs text-white">Full-Stack Scale</p>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl bg-slate-950/20 backdrop-blur-lg border border-slate-900 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-slate-500">Geo Base</p>
            <p className="font-display font-medium text-xs text-white">Lahore, Pakistan</p>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl bg-slate-950/20 backdrop-blur-lg border border-slate-900 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-slate-500">Digital Goal</p>
            <p className="font-display font-medium text-xs text-white">Full-Service Agency</p>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl bg-slate-950/20 backdrop-blur-lg border border-slate-900 flex items-center gap-3 col-span-2 lg:col-span-1">
          <div className="p-2.5 rounded-lg bg-orange-500/10 text-orange-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-slate-500">Design Code</p>
            <p className="font-display font-medium text-xs text-white">Interactive Glassmorphism</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
