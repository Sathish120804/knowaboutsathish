import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { AgensiModelsStrip } from './SelectedWork';

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} details`}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/65 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-2xl rounded-2xl bg-surface-light dark:bg-surface-dark border border-borderTheme-light dark:border-borderTheme-dark shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-borderTheme-light dark:border-borderTheme-dark flex items-center justify-between bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-surface-light dark:bg-surface-dark border border-borderTheme-light dark:border-borderTheme-dark text-textMain-light dark:text-textMain-dark">
                Project {project.number}
              </span>
              <span className="text-xs font-mono text-textSecondary-light dark:text-textSecondary-dark uppercase tracking-wider">
                {project.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-textSecondary-light dark:text-textSecondary-dark hover:text-textMain-light dark:hover:text-textMain-dark transition-colors"
              aria-label="Close project modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
            <div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-accentSubtle-light dark:bg-accentSubtle-dark text-accent-light dark:text-accent-dark mb-2">
                {project.status}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-textMain-light dark:text-textMain-dark">
                {project.title}
              </h2>
              <p className="text-sm text-textSecondary-light dark:text-textSecondary-dark mt-2 leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.image && (
              <div className="rounded-xl border border-borderTheme-light dark:border-borderTheme-dark overflow-hidden bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="w-full h-auto max-h-72 object-cover object-top"
                />
              </div>
            )}

            {project.supportedModelsCount && (
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider font-bold text-textMain-light dark:text-textMain-dark block">
                  Agensi AI — Supported Models ({project.supportedModelsCount} Models)
                </span>
                <AgensiModelsStrip count={project.supportedModelsCount} />
              </div>
            )}

            {project.workflowSteps && (
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider font-bold text-textMain-light dark:text-textMain-dark block">
                  System Pipeline
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {project.workflowSteps.map((step, i) => (
                    <div
                      key={step}
                      className="p-2.5 rounded-lg border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-[11px] font-mono text-textMain-light dark:text-textMain-dark"
                    >
                      <span className="text-accent-light dark:text-accent-dark font-bold block mb-0.5">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-textMain-light dark:text-textMain-dark">
                Technical Highlights
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-textSecondary-light dark:text-textSecondary-dark font-bold block mb-2">
                Technologies Used
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-textMain-light dark:text-textMain-dark border border-borderTheme-light dark:border-borderTheme-dark"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-textSecondary-light dark:text-textSecondary-dark">
              Status: <span className="font-semibold text-textMain-light dark:text-textMain-dark">{project.status}</span>
            </span>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-accent-light dark:bg-accent-dark text-white dark:text-bg-dark hover:opacity-90 transition-opacity"
                >
                  <span>{project.agensiUrl ? 'Open on Agensi AI' : 'Live Demo'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-surface-light dark:bg-surface-dark text-textMain-light dark:text-textMain-dark border border-borderTheme-light dark:border-borderTheme-dark hover:border-textMain-light dark:hover:border-textMain-dark transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-textSecondary-light dark:text-textSecondary-dark hover:text-textMain-light dark:hover:text-textMain-dark"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
