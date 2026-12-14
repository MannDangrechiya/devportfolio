import { motion } from 'motion/react';
import { Menu, X, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Packages', href: '#packages' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 transition-all duration-300"
    >
      <div className="w-full">
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl px-6 sm:px-8 py-4 flex items-center justify-between shadow-2xl">
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl overflow-hidden border border-cyan-500/30 group-hover:border-cyan-400 group-hover:scale-105 transition-all duration-300 shadow-md shadow-cyan-500/10 bg-slate-900">
                <img 
                  src={PERSONAL_INFO.avatarUrl} 
                  alt={PERSONAL_INFO.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              {/* Online status dot */}
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950 flex items-center justify-center">
                <span className="w-full h-full bg-emerald-400 rounded-full animate-ping opacity-75" />
              </span>
            </div>
            <span className="hidden sm:block text-lg font-semibold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              {PERSONAL_INFO.name}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Mann_Dangrechiya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-500/30 text-cyan-300 hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition-all hover:scale-105"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
            <button
              className="md:hidden text-gray-300 hover:text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-full left-0 right-0 mt-4 px-6"
        >
          <div className="backdrop-blur-xl bg-[#0d0f12]/95 border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Mann_Dangrechiya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 px-4 py-3 rounded-lg text-sm font-bold"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
