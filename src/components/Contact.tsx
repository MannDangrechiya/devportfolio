import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';

export function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate network request
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Let's Connect</h2>
          <p className="text-gray-400 text-lg max-w-xl">
            Currently available for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <ContactInfo 
              icon={<Mail />} 
              title="Email" 
              detail="hello@example.com" 
              link="mailto:hello@example.com"
            />
            <ContactInfo 
              icon={<MapPin />} 
              title="Location" 
              detail="San Francisco, CA" 
            />
            <ContactInfo 
              icon={<Phone />} 
              title="Schedule a Call" 
              detail="calendly.com/example" 
              link="#"
            />
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            onSubmit={handleSubmit}
            className="backdrop-blur-md bg-white/5 border border-white/10 p-8 rounded-3xl flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-cyan-500/50 text-white transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-cyan-500/50 text-white transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
              <input 
                type="text" 
                id="subject" 
                required
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-cyan-500/50 text-white transition-all"
                placeholder="Project Inquiry"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
              <textarea 
                id="message" 
                required
                rows={5}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-cyan-500/50 text-white transition-all resize-none"
                placeholder="Hi, I think we need a design system..."
              />
            </div>

            <button
              type="submit"
              disabled={formState !== 'idle'}
              className="relative w-full h-12 bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-bold rounded-lg overflow-hidden transition-all disabled:opacity-70 mt-2"
            >
              <AnimatePresence mode="wait">
                {formState === 'idle' && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center justify-center gap-2"
                  >
                    Send Message <Send size={16} />
                  </motion.div>
                )}
                {formState === 'submitting' && (
                  <motion.div
                    key="submitting"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center justify-center"
                  >
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  </motion.div>
                )}
                {formState === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center justify-center gap-2"
                  >
                    Sent Successfully <CheckCircle2 size={18} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon, title, detail, link }: { icon: React.ReactNode, title: string, detail: string, link?: string }) {
  const content = (
    <>
      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:text-violet-400 transition-all duration-300">
        {icon}
      </div>
      <div>
        <h4 className="text-gray-400 text-sm font-medium mb-1">{title}</h4>
        <div className="text-white font-medium text-lg">{detail}</div>
      </div>
    </>
  );

  if (link) {
    return (
      <a href={link} className="group flex items-center gap-6 p-4 -m-4 rounded-2xl hover:bg-white/5 transition-colors">
        {content}
      </a>
    );
  }

  return (
    <div className="group flex items-center gap-6 p-4 -m-4 rounded-2xl">
      {content}
    </div>
  );
}
