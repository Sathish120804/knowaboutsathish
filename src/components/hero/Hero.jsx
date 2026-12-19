import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Coffee,
  Sparkles,
  ArrowUpRight,
  Code2,
  Cpu,
  Layers
} from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export const Hero = () => {
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({
        top: top >= 0 ? top : 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Identity, Intro & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-5"
          >
            {/* Role Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono font-medium tracking-wide uppercase bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark max-w-full">
              <Sparkles className="w-3 h-3 text-accent-light dark:text-accent-dark shrink-0" />
              <span className="leading-tight">{personalInfo.title}</span>
            </div>

            {/* Main H1 */}
            <h1 className="text-[28px] sm:text-4xl lg:text-[42px] font-bold tracking-tight text-textMain-light dark:text-textMain-dark leading-[1.2]">
              {personalInfo.name}{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-light via-indigo-500 to-violet-600 dark:from-accent-dark dark:via-purple-300 dark:to-indigo-300 mt-1.5">
                {personalInfo.headline}
              </span>
            </h1>

            {/* Introduction */}
            <p className="text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark leading-relaxed max-w-xl">
              {personalInfo.intro}
            </p>

            {/* Availability Indicator */}
            <div className="flex items-center gap-2 text-xs text-textSecondary-light dark:text-textSecondary-dark font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{personalInfo.availability}</span>
            </div>

            {/* Primary & Secondary CTAs + Resume */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                onClick={(e) => handleScroll(e, '#work')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-textMain-light dark:bg-textMain-dark text-bg-light dark:text-bg-dark hover:bg-accent-light dark:hover:bg-accent-dark hover:text-white dark:hover:text-bg-dark transition-all duration-200 shadow-sm"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScroll(e, '#contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-textMain-light dark:text-textMain-dark hover:border-accent-light dark:hover:border-accent-dark transition-all duration-200 shadow-sm"
              >
                <span>Let's Collaborate</span>
              </a>

              <a
                href={personalInfo.resumePath}
                download="Sathish_A_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-textMain-light dark:text-textMain-dark hover:border-textMain-light dark:hover:border-textMain-dark transition-all duration-200"
              >
                <Download className="w-4 h-4 text-accent-light dark:text-accent-dark" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Media Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-textSecondary-light dark:text-textSecondary-dark">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-textMain-light dark:hover:text-textMain-dark transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-textMain-light dark:hover:text-textMain-dark transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-textMain-light dark:hover:text-textMain-dark transition-colors"
              >
                <span>X / Twitter</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 hover:text-textMain-light dark:hover:text-textMain-dark transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
              <a
                href={personalInfo.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-amber-500 transition-colors"
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Buy Me a Coffee</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Developer Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark p-6 space-y-5 shadow-lg shadow-black/5 dark:shadow-black/25">
              
              {/* Top Focus Areas */}
              <div className="flex items-center justify-between border-b border-borderTheme-light dark:border-borderTheme-dark pb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-textSecondary-light dark:text-textSecondary-dark block">
                    Engineering Focus
                  </span>
                  <span className="text-sm font-bold text-textMain-light dark:text-textMain-dark">
                    Full-Stack, SaaS & AI Systems
                  </span>
                </div>
                <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  8 Featured Builds
                </span>
              </div>

              {/* 3 Compact Pillars */}
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light/60 dark:border-borderTheme-dark/60">
                  <Code2 className="w-4 h-4 text-accent-light dark:text-accent-dark shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-textMain-light dark:text-textMain-dark">
                      Full-Stack Web & SaaS
                    </div>
                    <div className="text-[11px] text-textSecondary-light dark:text-textSecondary-dark">
                      React.js, ASP.NET Core, Node.js, SQL Server & MongoDB
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light/60 dark:border-borderTheme-dark/60">
                  <Cpu className="w-4 h-4 text-accent-light dark:text-accent-dark shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-textMain-light dark:text-textMain-dark">
                      AI, Machine Learning & Agents
                    </div>
                    <div className="text-[11px] text-textSecondary-light dark:text-textSecondary-dark">
                      Generative AI, RAG, OpenEnv Triage, Isolation Forest & IoT ML
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light/60 dark:border-borderTheme-dark/60">
                  <Layers className="w-4 h-4 text-accent-light dark:text-accent-dark shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-textMain-light dark:text-textMain-dark">
                      Live Web Products
                    </div>
                    <div className="text-[11px] text-textSecondary-light dark:text-textSecondary-dark">
                      Meenakshi Traders & Product We Use Daily on Vercel
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Live Link */}
              <div className="pt-2 border-t border-borderTheme-light dark:border-borderTheme-dark flex items-center justify-between text-xs">
                <span className="font-mono text-textSecondary-light dark:text-textSecondary-dark">
                  product-we-use-daily.vercel.app
                </span>
                <a
                  href="https://product-we-use-daily.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-accent-light dark:text-accent-dark hover:underline"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
