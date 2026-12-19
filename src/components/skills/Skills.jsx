import React from 'react';
import { motion } from 'framer-motion';
import {
  Server,
  Database,
  Layout,
  Wrench,
  Code2,
  Sparkles,
  Cpu,
  Layers,
  Terminal
} from 'lucide-react';
import { skillsCategories } from '../../data/portfolioData';

const iconMap = {
  Server,
  Database,
  Layout,
  Wrench,
  Code2,
  Sparkles,
  Layers,
  Terminal
};

export const Skills = () => {
  return (
    <section id="skills" className="py-18 md:py-24 border-t border-borderTheme-light dark:border-borderTheme-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
            <Cpu className="w-3 h-3 text-accent-light dark:text-accent-dark" />
            <span>Tech Stack & Skills</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
            Technologies & Capabilities
          </h2>
          <p className="text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
            Core languages, frameworks, databases, and AI tooling backed by hands-on project and internship experience.
          </p>
        </div>

        {/* Clean Categorized Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillsCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                className="p-5 rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark hover:border-accent-light/50 dark:hover:border-accent-dark/50 transition-all duration-200"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-accent-light dark:text-accent-dark" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-textMain-light dark:text-textMain-dark">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-xs font-mono text-textMain-light dark:text-textMain-dark"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
