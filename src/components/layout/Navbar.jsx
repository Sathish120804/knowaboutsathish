import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Download } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/portfolioData';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#work' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 120;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.querySelector(navLinks[i].href);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({
        top: top >= 0 ? top : 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-bg-light/95 dark:bg-bg-dark/95 backdrop-blur-md border-b border-borderTheme-light dark:border-borderTheme-dark shadow-xs'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Personal Name */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="text-sm sm:text-base font-bold tracking-tight text-textMain-light dark:text-textMain-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors shrink-0"
        >
          {personalInfo.name}
        </a>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative text-xs font-medium transition-colors py-1 ${
                  isActive
                    ? 'text-textMain-light dark:text-textMain-dark font-semibold'
                    : 'text-textSecondary-light dark:text-textSecondary-dark hover:text-textMain-light dark:hover:text-textMain-dark'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-accent-light dark:bg-accent-dark" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle & Resume CTA */}
        <div className="flex items-center space-x-2.5 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg text-textSecondary-light dark:text-textSecondary-dark hover:text-textMain-light dark:hover:text-textMain-dark hover:bg-surfaceSubtle-light dark:hover:bg-surfaceSubtle-dark transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 text-textMain-light" />
            )}
          </button>

          <a
            href={personalInfo.resumePath}
            download="Sathish_A_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-textMain-light dark:bg-textMain-dark text-bg-light dark:text-bg-dark hover:bg-accent-light dark:hover:bg-accent-dark hover:text-white dark:hover:text-bg-dark transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-textSecondary-light dark:text-textSecondary-dark hover:text-textMain-light dark:hover:text-textMain-dark"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark px-4 py-4 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`block text-sm font-medium px-2.5 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-accentSubtle-light dark:bg-accentSubtle-dark text-accent-light dark:text-accent-dark font-semibold'
                      : 'text-textSecondary-light dark:text-textSecondary-dark hover:text-textMain-light dark:hover:text-textMain-dark'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
          <div className="pt-3 border-t border-borderTheme-light dark:border-borderTheme-dark">
            <a
              href={personalInfo.resumePath}
              download="Sathish_A_Resume.pdf"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-light dark:text-accent-dark"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
