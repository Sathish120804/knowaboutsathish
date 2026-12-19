import React from 'react';
import {
  ArrowUp,
  Github,
  Linkedin,
  Instagram,
  MessageCircle,
  Coffee,
  Bot
} from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({
        top: top >= 0 ? top : 0,
        behavior: 'smooth'
      });
    }
  };

  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#work' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-borderTheme-light dark:border-borderTheme-dark bg-surface-light/40 dark:bg-surface-dark/40 py-12 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-2">
            <div className="text-base font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
              {personalInfo.name}
            </div>
            <p className="text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark leading-relaxed max-w-sm">
              Building practical software, intelligent applications, and meaningful digital experiences.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4 space-y-2.5">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-textMain-light dark:text-textMain-dark">
              Navigation
            </div>
            <ul className="grid grid-cols-2 gap-1.5 text-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-textSecondary-light dark:text-textSecondary-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Icons & Contact CTA */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-textMain-light dark:text-textMain-dark">
              Connect
            </div>
            <div className="flex flex-wrap items-center gap-3 text-textSecondary-light dark:text-textSecondary-dark">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark hover:text-textMain-light dark:hover:text-textMain-dark transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark hover:text-sky-500 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="p-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark hover:text-textMain-light dark:hover:text-textMain-dark transition-colors font-mono text-xs font-bold leading-none w-8 h-8 flex items-center justify-center"
              >
                𝕏
              </a>
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark hover:text-pink-500 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Buy Me a Coffee"
                className="p-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark hover:text-amber-500 transition-colors"
              >
                <Coffee className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.agensiStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AI Agents Store"
                className="p-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors"
              >
                <Bot className="w-4 h-4" />
              </a>
            </div>

            <a
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono text-textMain-light dark:text-textMain-dark hover:text-[#25D366] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp: {personalInfo.phone}</span>
            </a>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-textSecondary-light dark:text-textSecondary-dark pt-6 border-t border-borderTheme-light/60 dark:border-borderTheme-dark/60">
          <div>
            © {currentYear} {personalInfo.name} All rights reserved.
          </div>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 hover:text-textMain-light dark:hover:text-textMain-dark transition-colors py-1 px-2 rounded-md hover:bg-surfaceSubtle-light dark:hover:bg-surfaceSubtle-dark"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
