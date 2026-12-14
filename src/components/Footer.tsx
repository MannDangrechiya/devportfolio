import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-6 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
            {PERSONAL_INFO.name}
          </div>
          
          <div className="text-slate-500 text-[10px] uppercase tracking-widest">
            © {new Date().getFullYear()} {PERSONAL_INFO.name} — All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <a 
              href={PERSONAL_INFO.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[10px] text-slate-500 hover:text-cyan-400 transition-colors uppercase tracking-widest"
            >
              GitHub
            </a>
            <a 
              href={PERSONAL_INFO.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[10px] text-slate-500 hover:text-cyan-400 transition-colors uppercase tracking-widest"
            >
              LinkedIn
            </a>
            <a 
              href={PERSONAL_INFO.pubDev} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[10px] text-slate-500 hover:text-cyan-400 transition-colors uppercase tracking-widest"
            >
              pub.dev
            </a>
            
            <button 
              onClick={scrollToTop}
              className="ml-4 p-2 bg-white/5 hover:bg-white/10 text-white rounded-md border border-white/10 transition-all hover:scale-110"
              aria-label="Scroll to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
