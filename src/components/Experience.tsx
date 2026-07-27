import { motion } from 'motion/react';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from '../data';
import { GraduationCap, Award, Briefcase } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Experience Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Experience & Education</h2>
          <p className="text-gray-400 text-lg">
            My professional internship experience, academic background, and technical certifications.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="mb-20">
          <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2 mb-8">
            <Briefcase className="w-5 h-5" /> Work Experience
          </h3>
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-[27px] md:left-1/2 md:-ml-px w-px bg-white/10" />

            <div className="space-y-12">
              {EXPERIENCE.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row gap-8 md:gap-16 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="absolute left-[28px] md:left-1/2 -ml-[12px] md:-ml-[8px] mt-8 flex items-center justify-center w-6 h-6 md:w-4 md:h-4 rounded-full bg-[#0d0f12] z-10">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                  </div>

                  <div className={`flex-1 pl-16 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="backdrop-blur-md bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl hover:border-white/20 transition-colors">
                      <span className="inline-block px-3 py-1 text-[10px] font-medium text-cyan-400 bg-cyan-400/10 rounded-full mb-4">
                        {exp.period}
                      </span>
                      <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                      <div className="text-lg text-gray-400 font-medium mb-6">{exp.company}</div>
                      
                      <ul className={`space-y-3 mb-6 ${index % 2 === 0 ? 'md:text-right' : 'text-left'}`}>
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-gray-300 flex items-start gap-3">
                            <span className="text-cyan-500 mt-1.5">•</span>
                            <span className="flex-1 text-left">{achievement}</span>
                          </li>
                        ))}
                      </ul>

                      <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                        {exp.technologies.map(tech => (
                          <span key={tech} className="px-3 py-1 text-xs font-medium bg-white/5 text-gray-300 border border-white/10 rounded-full">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Education & Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="backdrop-blur-md bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl"
          >
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5" /> Education
            </h3>
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="space-y-2">
                <span className="inline-block px-3 py-1 text-[10px] font-medium text-violet-400 bg-violet-400/10 rounded-full">
                  {edu.period}
                </span>
                <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                <p className="text-gray-400 text-sm">{edu.institution}</p>
                <p className="text-gray-500 text-xs">{edu.location}</p>
                <p className="text-cyan-400 text-xs font-semibold mt-2">{edu.details}</p>
              </div>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="backdrop-blur-md bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl"
          >
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2 mb-6">
              <Award className="w-5 h-5" /> Certifications
            </h3>
            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="flex items-start justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                  <div>
                    <h4 className="text-white font-semibold text-sm">{cert.title}</h4>
                    <p className="text-gray-400 text-xs">{cert.issuer}</p>
                  </div>
                  <span className="text-xs text-cyan-400 font-mono">Verified</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
