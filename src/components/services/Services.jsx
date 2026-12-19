import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Globe,
  Layers,
  Rocket,
  Sparkles,
  Wrench
} from 'lucide-react';
import { services } from '../../data/portfolioData';

const iconMap = {
  Globe,
  Layers,
  Rocket,
  Sparkles,
  Wrench
};

export const Services = () => {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({
        top: top >= 0 ? top : 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="py-18 md:py-24 border-t border-borderTheme-light dark:border-borderTheme-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
            <Rocket className="w-3 h-3 text-accent-light dark:text-accent-dark" />
            <span>Freelancing & Consulting</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
            Have an Idea? Let's Build It.
          </h2>
          <p className="text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
            Available to collaborate with founders, businesses, and teams to design and build reliable web applications, SaaS platforms, and AI-powered tools.
          </p>
        </div>

        {/* 5 Service Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.28, delay: index * 0.05 }}
                className="p-6 rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark flex flex-col justify-between hover:border-accent-light/50 dark:hover:border-accent-dark/50 shadow-sm transition-all duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark flex items-center justify-center">
                      <Icon className="w-4 h-4 text-accent-light dark:text-accent-dark" />
                    </div>
                    <span className="text-xs font-mono text-textSecondary-light dark:text-textSecondary-dark">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-textMain-light dark:text-textMain-dark">
                    {service.title}
                  </h3>

                  <ul className="space-y-2 pt-2 border-t border-borderTheme-light/60 dark:border-borderTheme-dark/60">
                    {service.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}

          {/* Strong CTA Card filling the 6th slot cleanly on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.28, delay: 0.25 }}
            className="p-6 rounded-2xl border border-accent-light/40 dark:border-accent-dark/40 bg-accentSubtle-light/40 dark:bg-accentSubtle-dark/40 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-accent-light dark:text-accent-dark">
                Next Step
              </span>
              <h3 className="text-lg font-bold text-textMain-light dark:text-textMain-dark leading-snug">
                Have a project in mind? Let's discuss how we can turn your idea into a working product.
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-textMain-light dark:bg-textMain-dark text-bg-light dark:text-bg-dark hover:bg-accent-light dark:hover:bg-accent-dark hover:text-white dark:hover:text-bg-dark transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-textMain-light dark:text-textMain-dark hover:border-textMain-light dark:hover:border-textMain-dark transition-colors"
              >
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
