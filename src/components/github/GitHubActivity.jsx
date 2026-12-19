import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export const GitHubActivity = () => {
  return (
    <section id="github" className="py-12 md:py-16 border-t border-borderTheme-light dark:border-borderTheme-dark">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-sm">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-accent-light dark:text-accent-dark">
              <Github className="w-3.5 h-3.5" />
              <span>Explore More on GitHub</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
              Explore All My Projects & Repositories
            </h2>
            <p className="text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
              Browse additional full-stack builds, AI experiments, and open-source code on my GitHub profile.
            </p>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-textMain-light dark:bg-textMain-dark text-bg-light dark:text-bg-dark hover:bg-accent-light dark:hover:bg-accent-dark hover:text-white dark:hover:text-bg-dark transition-colors shadow-sm shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>Explore All My Repositories</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
