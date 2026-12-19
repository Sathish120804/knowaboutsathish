import React from 'react';
import { User, CheckCircle2 } from 'lucide-react';
import { aboutContent } from '../../data/portfolioData';

export const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 border-t border-borderTheme-light dark:border-borderTheme-dark">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left: Heading & Personal Statement */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
              <User className="w-3 h-3 text-accent-light dark:text-accent-dark" />
              <span>Introduction</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
              {aboutContent.heading}
            </h2>
            <blockquote className="p-4 rounded-xl border-l-2 border-accent-light dark:border-accent-dark bg-surfaceSubtle-light/60 dark:bg-surfaceSubtle-dark/60 text-sm font-medium text-textMain-light dark:text-textMain-dark leading-relaxed">
              "{aboutContent.statement}"
            </blockquote>
          </div>

          {/* Right: Background & Focus Areas */}
          <div className="lg:col-span-7 space-y-4">
            {aboutContent.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark leading-relaxed"
              >
                {para}
              </p>
            ))}

            <ul className="space-y-2.5 pt-2">
              {aboutContent.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-textMain-light dark:text-textMain-dark"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent-light dark:text-accent-dark shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};
