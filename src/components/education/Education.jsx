import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Calendar,
  Award,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { educationTimeline, certificationsList } from '../../data/portfolioData';

export const Education = () => {
  return (
    <section id="education" className="py-16 md:py-24 border-t border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light/30 dark:bg-surfaceSubtle-dark/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase bg-surface-light dark:bg-surface-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
            <GraduationCap className="w-3 h-3 text-accent-light dark:text-accent-dark" />
            <span>Academic Journey</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
            Education & Certifications
          </h2>
          <p className="text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
            Academic foundation in Electronics and Communication Engineering alongside verified industry certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left: Academic Timeline */}
          <div className="lg:col-span-7 relative pl-6 border-l border-borderTheme-light dark:border-borderTheme-dark space-y-6">
            {educationTimeline.map((edu) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className="relative p-6 rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark shadow-sm space-y-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-7 w-3 h-3 rounded-full bg-accent-light dark:bg-accent-dark ring-4 ring-bg-light dark:ring-bg-dark"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
                    <Calendar className="w-3.5 h-3.5 text-accent-light dark:text-accent-dark" />
                    <span>{edu.period}</span>
                  </span>
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    Score: {edu.score}
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-textMain-light dark:text-textMain-dark">
                    {edu.degree}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-accent-light dark:text-accent-dark mt-0.5">
                    {edu.institution} · {edu.university}
                  </p>
                </div>

                <ul className="space-y-2 pt-2 border-t border-borderTheme-light/60 dark:border-borderTheme-dark/60">
                  {edu.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Right: Certifications */}
          <div className="lg:col-span-5 p-6 rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-accent-light dark:text-accent-dark">
              <ShieldCheck className="w-4 h-4" />
              <span>Certifications</span>
            </div>

            <ul className="space-y-3">
              {certificationsList.map((cert) => (
                <li
                  key={cert.title}
                  className="p-3.5 rounded-xl bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light/60 dark:border-borderTheme-dark/60 flex items-start gap-3"
                >
                  <Award className="w-4 h-4 text-accent-light dark:text-accent-dark shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-textMain-light dark:text-textMain-dark">
                      {cert.title}
                    </div>
                    <div className="text-xs font-mono text-textSecondary-light dark:text-textSecondary-dark">
                      {cert.issuer}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};
