import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILLS } from '../data';
import { Skill } from '../types';
import { Search, Sparkles, X, ChevronRight, Cpu, Zap, CheckCircle2 } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Mobile & Frameworks',
  'State Management',
  'Backend & Database',
  'Tools & Deployment'
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  // Category counts calculation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: SKILLS.length };
    SKILLS.forEach(skill => {
      counts[skill.category] = (counts[skill.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtering logic
  const filteredSkills = useMemo(() => {
    return SKILLS.filter(skill => {
      const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
      const matchesSearch = searchQuery.trim() === '' || 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.highlights?.some(h => h.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getProficiencyBadgeStyle = (proficiency?: string) => {
    switch (proficiency) {
      case 'Expert':
        return 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border-cyan-500/30 shadow-cyan-500/10';
      case 'Advanced':
        return 'bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-purple-300 border-purple-500/30 shadow-purple-500/10';
      default:
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-emerald-500/10';
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-medium mb-4">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">Arsenal</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mt-3">
              A comprehensive toolkit engineered for building fast, resilient cross-platform mobile apps and cloud backends.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 self-center md:self-end w-full md:w-auto">
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md text-center">
              <div className="text-xl md:text-2xl font-bold text-cyan-400 font-mono">95%</div>
              <div className="text-[11px] text-gray-400 font-medium">Flutter Mastery</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md text-center">
              <div className="text-xl md:text-2xl font-bold text-purple-400 font-mono">9+</div>
              <div className="text-[11px] text-gray-400 font-medium">Core Tech Stack</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md text-center">
              <div className="text-xl md:text-2xl font-bold text-teal-400 font-mono">100%</div>
              <div className="text-[11px] text-gray-400 font-medium">Cross-Platform</div>
            </div>
          </div>
        </motion.div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {CATEGORIES.map(category => {
              const count = categoryCounts[category] || 0;
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-medium transition-all duration-300 whitespace-nowrap flex items-center gap-2 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                      : 'bg-white/[0.03] text-gray-400 hover:text-white border border-white/5 hover:bg-white/[0.07] hover:border-white/10'
                  }`}
                >
                  <span>{category}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-semibold ${
                    isActive ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-gray-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills or tech..."
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-10 pr-9 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Skills Cards Grid */}
        {filteredSkills.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white/[0.02] border border-white/5">
            <Cpu className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white">No matching skills found</h3>
            <p className="text-gray-400 text-sm mt-1">Try clearing your search query or switching categories.</p>
            <button
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded-lg hover:bg-cyan-500/20 transition-all"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    onClick={() => setSelectedSkill(skill)}
                    className="group relative p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
                  >
                    {/* Top Corner Ambient Accent */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/10 via-transparent to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div>
                      {/* Skill Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/10 group-hover:border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:text-cyan-300 transition-all duration-300 shadow-inner">
                          <Icon strokeWidth={1.75} size={24} />
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {skill.proficiency && (
                            <span className={`text-[10px] px-2.5 py-1 rounded-full border font-mono font-medium tracking-wide ${getProficiencyBadgeStyle(skill.proficiency)}`}>
                              {skill.proficiency}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Title & Level */}
                      <div className="flex items-baseline justify-between mb-1">
                        <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                          {skill.name}
                          <ChevronRight className="w-4 h-4 text-gray-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </h3>
                        <span className="text-xs font-mono font-bold text-cyan-400">{skill.level}%</span>
                      </div>

                      <div className="text-xs text-gray-400 font-medium mb-3">
                        {skill.category}
                      </div>

                      {/* Animated Progress Meter */}
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-4">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.1 }}
                          className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full"
                        />
                      </div>

                      {/* Description Excerpt */}
                      {skill.description && (
                        <p className="text-xs text-gray-400 line-clamp-2 mb-4 leading-relaxed">
                          {skill.description}
                        </p>
                      )}
                    </div>

                    {/* Highlight Chips */}
                    {skill.highlights && skill.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                        {skill.highlights.slice(0, 3).map((highlight, hIdx) => (
                          <span 
                            key={hIdx} 
                            className="text-[10px] bg-white/[0.04] text-gray-300 border border-white/5 px-2 py-0.5 rounded-md group-hover:bg-cyan-500/10 group-hover:border-cyan-500/20 group-hover:text-cyan-200 transition-all duration-300"
                          >
                            {highlight}
                          </span>
                        ))}
                        {skill.highlights.length > 3 && (
                          <span className="text-[10px] text-gray-500 px-1 py-0.5 font-mono">
                            +{skill.highlights.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Detail Modal / Drawer */}
      <AnimatePresence>
        {selectedSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden"
            >
              {/* Top Glow Accent */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />

              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-400 hover:text-white flex items-center justify-center transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  {selectedSkill.icon && <selectedSkill.icon strokeWidth={1.5} size={30} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-cyan-400">{selectedSkill.category}</span>
                    {selectedSkill.proficiency && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border font-mono font-medium ${getProficiencyBadgeStyle(selectedSkill.proficiency)}`}>
                        {selectedSkill.proficiency}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-white mt-0.5">{selectedSkill.name}</h3>
                </div>
              </div>

              {/* Meter */}
              <div className="mb-6 bg-white/[0.03] p-4 rounded-2xl border border-white/5">
                <div className="flex items-center justify-between text-xs font-mono text-gray-300 mb-2">
                  <span>PROFICIENCY INDEX</span>
                  <span className="text-cyan-400 font-bold">{selectedSkill.level}%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full transition-all duration-1000"
                    style={{ width: `${selectedSkill.level}%` }}
                  />
                </div>
              </div>

              {/* Description */}
              {selectedSkill.description && (
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Overview</h4>
                  <p className="text-sm text-gray-300 leading-relaxed bg-white/[0.02] p-3.5 rounded-xl border border-white/5">
                    {selectedSkill.description}
                  </p>
                </div>
              )}

              {/* Highlights */}
              {selectedSkill.highlights && selectedSkill.highlights.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">Key Features & Architectural Focus</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedSkill.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-200 bg-white/[0.04] p-2.5 rounded-xl border border-white/5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-white text-xs font-semibold shadow-lg hover:shadow-cyan-500/25 transition-all"
                >
                  Close Spec Sheet
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
