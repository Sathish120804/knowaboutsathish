import React, { useState } from 'react';
import {
  Mail,
  Send,
  Check,
  Copy,
  Github,
  Linkedin,
  Instagram,
  MessageCircle,
  Coffee,
  AlertCircle,
  Bot
} from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

const PROJECT_TYPES = [
  'Website Development',
  'Web Application',
  'SaaS Product',
  'AI / Machine Learning',
  'AI Agent Development',
  'Mobile Application',
  'Other'
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    projectType: 'Web Application',
    subject: '',
    description: '',
    website: '' // honeypot
  });

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      setStatus({ type: 'error', text: 'Please enter your full name.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      setStatus({ type: 'error', text: 'Please enter a brief subject.' });
      return;
    }

    if (!formData.description.trim() || formData.description.trim().length < 10) {
      setStatus({
        type: 'error',
        text: 'Please describe your project (at least 10 characters).'
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus({
          type: 'error',
          text:
            data.error ||
            'Email delivery service is not configured yet. Please reach out via WhatsApp or direct email.'
        });
      } else {
        setStatus({
          type: 'success',
          text: data.message || 'Thank you! Your enquiry has been sent.'
        });
        setFormData({
          fullName: '',
          email: '',
          projectType: 'Web Application',
          subject: '',
          description: '',
          website: ''
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text:
          'Unable to reach the email endpoint right now. Please contact directly via WhatsApp or email.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-20 border-t border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light/30 dark:bg-surfaceSubtle-dark/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Clean Intro, Direct Contact & Compact Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <span className="text-xs font-mono font-medium tracking-wider text-accent-light dark:text-accent-dark uppercase block">
                Contact & Collaboration
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark leading-snug">
                Have an Idea? Let's Build Something Together.
              </h2>
              <p className="text-sm text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
                Looking for a developer to build a website, web application, SaaS product, or AI-powered solution? Send a message or connect directly.
              </p>
            </div>

            {/* Direct Email & WhatsApp */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 text-xs sm:text-sm font-medium text-textMain-light dark:text-textMain-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-accent-light dark:text-accent-dark shrink-0" />
                  <span className="truncate">{personalInfo.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-md text-textSecondary-light dark:text-textSecondary-dark hover:text-textMain-light dark:hover:text-textMain-dark shrink-0"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-xs sm:text-sm font-medium text-textMain-light dark:text-textMain-dark hover:border-[#25D366] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>WhatsApp: {personalInfo.phoneFormatted}</span>
                </span>
                <span className="text-[11px] font-mono text-[#25D366]">Chat →</span>
              </a>
            </div>

            {/* Compact Connect With Me Links */}
            <div className="space-y-2.5 pt-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-textSecondary-light dark:text-textSecondary-dark block">
                Connect With Me
              </span>
              <div className="flex flex-wrap gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-xs font-medium text-textMain-light dark:text-textMain-dark hover:border-accent-light dark:hover:border-accent-dark transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-xs font-medium text-textMain-light dark:text-textMain-dark hover:border-sky-500 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-sky-500" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={personalInfo.agensiStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-xs font-medium text-textMain-light dark:text-textMain-dark hover:border-accent-light dark:hover:border-accent-dark transition-colors"
                >
                  <Bot className="w-3.5 h-3.5 text-accent-light dark:text-accent-dark" />
                  <span>AI Agents Store</span>
                </a>

                <a
                  href={personalInfo.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-xs font-medium text-textMain-light dark:text-textMain-dark hover:border-textMain-light dark:hover:border-textMain-dark transition-colors"
                >
                  <span className="font-mono font-bold text-xs">𝕏</span>
                  <span>Twitter</span>
                </a>

                <a
                  href={personalInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-xs font-medium text-textMain-light dark:text-textMain-dark hover:border-pink-500 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-500" />
                  <span>Instagram</span>
                </a>

                <a
                  href={personalInfo.buyMeACoffee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-xs font-medium text-textMain-light dark:text-textMain-dark hover:border-amber-500 transition-colors"
                >
                  <Coffee className="w-3.5 h-3.5 text-amber-500" />
                  <span>Buy Me a Coffee</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean, Compact Enquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 p-5 sm:p-6 rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark shadow-sm space-y-4"
          >
            {/* Honeypot spam protection */}
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label htmlFor="fullName" className="text-xs font-mono font-medium text-textSecondary-light dark:text-textSecondary-dark">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-3 py-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light/40 dark:bg-surfaceSubtle-dark/40 text-sm text-textMain-light dark:text-textMain-dark focus:border-accent-light dark:focus:border-accent-dark transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="email" className="text-xs font-mono font-medium text-textSecondary-light dark:text-textSecondary-dark">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light/40 dark:bg-surfaceSubtle-dark/40 text-sm text-textMain-light dark:text-textMain-dark focus:border-accent-light dark:focus:border-accent-dark transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label htmlFor="projectType" className="text-xs font-mono font-medium text-textSecondary-light dark:text-textSecondary-dark">
                  Project Type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light/40 dark:bg-surfaceSubtle-dark/40 text-sm text-textMain-light dark:text-textMain-dark focus:border-accent-light dark:focus:border-accent-dark transition-colors"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="subject" className="text-xs font-mono font-medium text-textSecondary-light dark:text-textSecondary-dark">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project or collaboration topic"
                  className="w-full px-3 py-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light/40 dark:bg-surfaceSubtle-dark/40 text-sm text-textMain-light dark:text-textMain-dark focus:border-accent-light dark:focus:border-accent-dark transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="description" className="text-xs font-mono font-medium text-textSecondary-light dark:text-textSecondary-dark">
                Message *
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell me briefly about your project, timeline, or idea..."
                className="w-full px-3 py-2 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light/40 dark:bg-surfaceSubtle-dark/40 text-sm text-textMain-light dark:text-textMain-dark focus:border-accent-light dark:focus:border-accent-dark transition-colors resize-none"
              />
            </div>

            {status && (
              <div
                role="status"
                className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                    : 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400'
                }`}
              >
                {status.type === 'success' ? (
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-textMain-light dark:bg-textMain-dark text-bg-light dark:text-bg-dark hover:bg-accent-light dark:hover:bg-accent-dark hover:text-white dark:hover:text-bg-dark transition-all duration-200 shadow-sm disabled:opacity-60"
            >
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};
