import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, ShieldAlert, Cpu, ArrowUp, Menu, X, Code, ExternalLink, Mail, Phone, ChevronRight } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Contact from './components/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll callback to adjust header blur and active highlighted section
  useEffect(() => {
    const handleScroll = () => {
      // Offset status
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }

      // Track sections
      const sections = ['hero', 'about', 'work', 'stack', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId === 'hero' ? 'root' : sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      setMobileMenuOpen(false);
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-[#030712] min-h-screen selection:bg-blue-500/20 selection:text-blue-300 antialiased overflow-x-hidden text-slate-300">
      
      {/* Slim, fixed scroll-progress indicator at the very top of the viewport */}
      <div 
        id="scroll-progress-bar"
        className="fixed top-0 left-0 right-0 h-[3px] bg-slate-950/40 z-[100] pointer-events-none"
      >
        <div 
          className="h-full bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-400 transition-all duration-75 ease-out shadow-[0_0_8px_rgba(59,130,246,0.6)]" 
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Decorative full body digital grid background overlay */}
      <div className="absolute inset-0 neon-grid pointer-events-none opacity-[0.25] h-full" />
      
      {/* Dynamic ambient cursor glowing blobs inside the document */}
      <div className="fixed -top-40 left-1/3 w-[50vw] h-[50vw] rounded-full bg-blue-900/10 blur-[160px] pointer-events-none z-0" />
      <div className="fixed bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-emerald-900/5 blur-[160px] pointer-events-none z-0" />

      {/* FIXED PREMIUM NAVIGATION HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled
            ? 'glass-panel bg-slate-950/80 backdrop-blur-xl border-slate-900/80 py-4 shadow-xl shadow-black/40'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo Brand Identifier */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            id="nav-logo"
            className="flex flex-col text-left group cursor-pointer"
          >
            <span className="font-display font-bold text-lg md:text-xl text-white tracking-tight flex items-center gap-2">
              <Cpu className="w-5 h-5 text-blue-500 group-hover:rotate-45 transition-transform duration-500" />
              HUSAIN RAZA
            </span>
            <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest -mt-0.5 group-hover:text-blue-400 transition-colors">
              Frontend & Systems Architect
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-950/40 border border-slate-900 p-1.5 rounded-full backdrop-blur-md">
            {[
              { id: 'hero', label: 'Launch' },
              { id: 'about', label: 'Trajectory' },
              { id: 'work', label: 'Selected Work' },
              { id: 'stack', label: 'Toolbox' },
              { id: 'contact', label: 'Inquiry' }
            ].map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => link.id === 'hero' ? window.scrollTo({ top: 0, behavior: 'smooth' }) : scrollToSection(link.id)}
                  id={`nav-link-${link.id}`}
                  className={`px-4.5 py-1.5 rounded-full text-xs font-mono tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white font-medium'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* CTA Header Action */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('contact')}
              id="header-cta-btn"
              className="px-5 py-2 rounded-xl text-xs font-mono bg-slate-900 hover:bg-slate-850 hover:text-white border border-slate-800 hover:border-slate-700 transition-all duration-300 cursor-pointer"
            >
              // ENGAGE AGENCY_
            </button>
          </div>

          {/* Mobile Menu Action trigger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-trigger"
            className="md:hidden p-2 text-slate-400 hover:text-white bg-slate-950/60 border border-slate-900 rounded-lg cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* MOBILE MENU INTERFACE CONTAINER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-slate-950/95 border-b border-slate-900/60 backdrop-blur-2xl overflow-hidden mt-4"
            >
              <div className="px-5 py-6 space-y-4 font-mono text-sm max-w-sm">
                {[
                  { id: 'hero', label: 'System Home' },
                  { id: 'about', label: 'Origin & Trajectory' },
                  { id: 'work', label: 'Selected Case Studies' },
                  { id: 'stack', label: 'Core Technical Stack' },
                  { id: 'contact', label: 'Agency Partnership' }
                ].map((link, idx) => (
                  <button
                    key={link.id}
                    onClick={() => link.id === 'hero' ? (window.scrollTo({ top: 0, behavior: 'smooth' }), setMobileMenuOpen(false)) : scrollToSection(link.id)}
                    id={`mobile-link-${link.id}`}
                    className={`w-full text-left py-2 border-b border-slate-900/30 font-medium transition-colors cursor-pointer ${
                      activeSection === link.id ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-slate-600 mr-2">0{idx + 1}.</span>
                    {link.label}
                  </button>
                ))}

                <button
                  onClick={() => scrollToSection('contact')}
                  id="mobile-menu-cta"
                  className="w-full mt-4 p-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-center text-xs tracking-wider transition-colors cursor-pointer"
                >
                  LAUNCH AGENCY INQUIRY SYSTEM
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* CORE PORTFOLIO VIEWPORT AREA */}
      <main className="pt-24 z-10 relative">
        {/* HERO AREA */}
        <section id="hero">
          <Hero 
            onContactClick={() => scrollToSection('contact')} 
            onExploreWorkClick={() => scrollToSection('work')}
          />
        </section>

        {/* Dynamic section indicator line */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-900 to-transparent" />

        {/* ABOUT AREA */}
        <About />

        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-900 to-transparent" />

        {/* PROJECTS CASE STUDIES */}
        <Projects />

        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-900 to-transparent" />

        {/* TECHNICAL STACKS */}
        <TechStack />

        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-900 to-transparent" />

        {/* CONTACT INQUIRY */}
        <Contact />
      </main>

      {/* FUTURISTIC PREMIUM FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-16 px-4 md:px-8 relative z-15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Footer branding */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-col text-left">
              <span className="font-display font-bold text-xl text-white tracking-tight flex items-center gap-2">
                <Cpu className="w-5 h-5 text-blue-500" />
                HUSAIN RAZA
              </span>
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest -mt-0.5">
                Frontend & Systems Architect
              </span>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Creating bespoke digital commerce routes, SaaS controllers, and pixel perfect layouts. Formulating high end assets representing future design philosophies.
            </p>

            <p className="font-mono text-[10px] text-slate-600">
              // Lahore, Pakistan • Active Standby Operations
            </p>
          </div>

          {/* Footer Quick routes */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs text-white uppercase tracking-wider">SYSTEM LINKS</h4>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                  // Launch System Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                  // Origin Roadmaps
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('work')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                  // Case Studies Archive
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('stack')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                  // Toolbox Specifications
                </button>
              </li>
            </ul>
          </div>

          {/* Quick contact / direct connection */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-xs text-white uppercase tracking-wider">DIRECT COM CHANNEL</h4>
            <div className="space-y-3 font-mono text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <span className="p-1.5 rounded bg-slate-900 border border-slate-800 text-blue-400">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span className="hover:text-white transition-colors">husainraza.dev@gmail.com</span>
              </div>
              <p className="text-[10px] leading-relaxed text-slate-500">
                Founders / Enterprises with validated brief requests secure instant schedule consultations. Let us initiate the strategy.
              </p>
            </div>
          </div>
        </div>

        {/* Lower copyrights & developer statement */}
        <div className="max-w-7xl mx-auto border-t border-slate-900/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-slate-500">
          <div>
            © {currentYear} Husain Raza. Registered Agency Launch Protocol. All Rights Reserved.
          </div>
          <div className="flex items-center gap-3">
            <span>DESIGN PHILOSOPHY: GLASSMORPHISM v4</span>
            <span>•</span>
            <span>BUILT WITH REACT 19 & TAILWIND V4</span>
          </div>
        </div>
      </footer>

      {/* BACK TO TOP FLOATING SYSTEM BUTTON */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            id="back-to-top-btn"
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-blue-600/90 hover:bg-blue-500 text-white cursor-pointer shadow-lg shadow-blue-500/20 backdrop-blur-md transition-all border border-blue-400/20 hover:-translate-y-1"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
