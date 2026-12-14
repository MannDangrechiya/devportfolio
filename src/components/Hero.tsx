import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowRight, Phone, Download, FileText, Package } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export function Hero() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Text Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
                Building cross-platform <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-violet-500">
                  Flutter apps.
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base sm:text-lg text-gray-400 mb-10 max-w-2xl leading-relaxed"
            >
              {PERSONAL_INFO.objective}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-white px-7 py-3.5 rounded-xl font-bold shadow-lg shadow-cyan-500/20 hover:scale-105 transition-transform"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Mann_Dangrechiya_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white px-7 py-3.5 rounded-xl font-bold backdrop-blur-md transition-all hover:scale-105 shadow-lg shadow-black/20"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center border border-white/10 bg-white/5 backdrop-blur-sm text-gray-300 px-6 py-3.5 rounded-xl font-medium hover:bg-white/10 hover:text-white transition-colors"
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
              <SocialLink href={PERSONAL_INFO.github} icon={<Github className="w-5 h-5" />} label="GitHub" target="_blank" />
              <SocialLink href={PERSONAL_INFO.linkedin} icon={<Linkedin className="w-5 h-5" />} label="LinkedIn" target="_blank" />
              <SocialLink href={PERSONAL_INFO.pubDev} icon={<Package className="w-5 h-5" />} label="pub.dev Packages" target="_blank" />
              <SocialLink href={`mailto:${PERSONAL_INFO.email}`} icon={<Mail className="w-5 h-5" />} label="Email" />
              <SocialLink href={`tel:${PERSONAL_INFO.phone}`} icon={<Phone className="w-5 h-5" />} label="Phone" />
            </motion.div>
          </div>

          {/* Profile Image Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative group w-full max-w-sm"
            >
              {/* Decorative Glowing Aura */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-80 transition duration-500" />

              {/* Profile Image Container */}
              <div className="relative rounded-3xl bg-[#13161c] border border-white/15 overflow-hidden p-3 shadow-2xl">
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-[380px] sm:h-[420px] object-cover rounded-2xl filter brightness-105 group-hover:scale-102 transition-transform duration-500"
                />

                {/* Floating Info Badge */}
                <div className="absolute bottom-6 left-6 right-6 backdrop-blur-xl bg-black/60 border border-white/10 p-4 rounded-xl flex items-center justify-between shadow-xl">
                  <div>
                    <h3 className="text-white font-bold text-base">{PERSONAL_INFO.name}</h3>
                    <p className="text-cyan-400 text-xs font-mono">{PERSONAL_INFO.title}</p>
                  </div>
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors"
                    title="View Resume PDF"
                  >
                    <FileText className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label, target }: { href: string; icon: React.ReactNode; label: string; target?: string }) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="text-gray-400 hover:text-cyan-400 transition-colors p-2.5 hover:bg-cyan-400/10 rounded-full border border-white/5"
    >
      {icon}
    </a>
  );
}
