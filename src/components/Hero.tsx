import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Mail, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6">
              Crafting digital <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
                experiences.
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed"
          >
            Principal Full-Stack Developer & UI/UX Engineer specializing in building exceptional, high-performance web applications that merge stunning design with robust engineering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-16"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-cyan-500/20 hover:scale-105 transition-transform"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-white/10 bg-white/5 backdrop-blur-sm text-white px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-6"
          >
            <SocialLink href="#" icon={<Github className="w-6 h-6" />} label="GitHub" />
            <SocialLink href="#" icon={<Linkedin className="w-6 h-6" />} label="LinkedIn" />
            <SocialLink href="#" icon={<Twitter className="w-6 h-6" />} label="Twitter" />
            <SocialLink href="#" icon={<Mail className="w-6 h-6" />} label="Email" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="text-gray-400 hover:text-cyan-400 transition-colors p-2 hover:bg-cyan-400/10 rounded-full"
    >
      {icon}
    </a>
  );
}
