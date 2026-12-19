import React from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { personalInfo, resumeSummary } from '../../data/portfolioData';

export const ResumeSection = () => {
  return (
    <section id="resume" className="py-16 md:py-20 border-t border-borderTheme-light dark:border-borderTheme-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-6 sm:p-8 rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
              <FileText className="w-3 h-3 text-accent-light dark:text-accent-dark" />
              <span>Resume</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
              View or Download My Resume
            </h2>
            <p className="text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
              {resumeSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-textMain-light dark:text-textMain-dark hover:border-accent-light dark:hover:border-accent-dark transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-accent-light dark:text-accent-dark" />
              <span>View Resume</span>
            </a>
            <a
              href={personalInfo.resumePath}
              download="Sathish_A_Resume.pdf"
              className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-textMain-light dark:bg-textMain-dark text-bg-light dark:text-bg-dark hover:bg-accent-light dark:hover:bg-accent-dark hover:text-white dark:hover:text-bg-dark transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
