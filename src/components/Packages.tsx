import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DART_PACKAGES, PERSONAL_INFO } from '../data';
import { Package, ExternalLink, Github, Copy, Check, Award, FlaskConical } from 'lucide-react';

const PACKAGE_CATEGORIES = ['All', 'Core & Architecture', 'Networking', 'Testing & Quality', 'UI & Widgets'] as const;

export function Packages() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPackages = useMemo(() => {
    return activeCategory === 'All'
      ? DART_PACKAGES
      : DART_PACKAGES.filter((pkg) => pkg.category === activeCategory);
  }, [activeCategory]);

  const copyInstallCommand = (id: string, name: string) => {
    const cmd = name === 'flutter_universal_testing' ? `flutter pub add --dev ${name}` : `flutter pub add ${name}`;
    navigator.clipboard?.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section id="packages" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono font-medium mb-4">
              <Package className="w-3.5 h-3.5" />
              <span>PUBLISHED ON PUB.DEV</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Open-Source <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">Dart Packages</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl">
              6 modular Dart &amp; Flutter packages published under{' '}
              <a
                href="https://github.com/MannDangrechiya/flutter-universal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline"
              >
                flutter-universal
              </a>
              — each achieving <span className="text-white font-semibold">160/160 pub points</span> with zero warnings.
            </p>
          </div>

          <a
            href={PERSONAL_INFO.pubDev}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-end px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold text-cyan-300 transition-colors"
          >
            View All on pub.dev <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {PACKAGE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-white border border-cyan-500/40'
                    : 'bg-white/[0.03] text-gray-400 hover:text-white border border-white/5 hover:bg-white/[0.07]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Packages Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => (
              <motion.div
                key={pkg.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className="text-[11px] font-mono text-gray-400">{pkg.category}</span>
                      <h3 className="text-lg font-bold text-white font-mono group-hover:text-cyan-300 transition-colors break-all">
                        {pkg.name}
                      </h3>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      v{pkg.version}
                    </span>
                  </div>

                  {/* Metrics Row */}
                  <div className="flex flex-wrap items-center gap-3 mb-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg font-mono">
                      <Award className="w-3.5 h-3.5" /> {pkg.pubPoints}/160 pts
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-violet-300 bg-violet-500/10 border border-violet-500/20 px-2.5 py-1 rounded-lg font-mono">
                      <FlaskConical className="w-3.5 h-3.5" /> {pkg.testsCount} tests
                    </span>
                  </div>

                  <p className="text-sm text-gray-400 leading-relaxed mb-4">{pkg.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {pkg.highlights.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 text-[11px] rounded-md bg-white/[0.04] border border-white/10 text-gray-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    onClick={() => copyInstallCommand(pkg.id, pkg.name)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 hover:text-cyan-300 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
                    title="Copy flutter pub add command"
                  >
                    {copiedId === pkg.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> pub add
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={pkg.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-colors"
                      title="GitHub Source"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={pkg.pubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 text-xs font-semibold border border-cyan-500/30 transition-colors"
                    >
                      pub.dev <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
