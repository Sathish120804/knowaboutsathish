import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import { experienceData } from '../../data/portfolioData';

export const Experience = () => {
  return (
    <section id="experience" className="py-16 md:py-24 border-t border-borderTheme-light dark:border-borderTheme-dark">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
            <Briefcase className="w-3 h-3 text-accent-light dark:text-accent-dark" />
            <span>Work History</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
            Experience
          </h2>
          <p className="text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
            Internship experience integrating REST APIs, handling backend data exchange, applying state management, and resolving application bugs in team workflows.
          </p>
        </div>

        {/* Clean Professional Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-borderTheme-light dark:border-borderTheme-dark space-y-8">
          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.08 }}
              className="relative p-6 rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark shadow-sm hover:border-accent-light/50 dark:hover:border-accent-dark/50 transition-colors"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-7 w-3 h-3 rounded-full bg-accent-light dark:bg-accent-dark ring-4 ring-bg-light dark:ring-bg-dark"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-textMain-light dark:text-textMain-dark">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-textSecondary-light dark:text-textSecondary-dark">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-accent-light dark:text-accent-dark">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{exp.company}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
                  <Calendar className="w-3.5 h-3.5 text-accent-light dark:text-accent-dark" />
                  <span>{exp.period}</span>
                </span>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark mt-3">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{resp}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-borderTheme-light/60 dark:border-borderTheme-dark/60">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-textSecondary-light dark:text-textSecondary-dark"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
