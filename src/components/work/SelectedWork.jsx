import React, { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, FolderGit2, Eye } from 'lucide-react';
import { portfolioProjects } from '../../data/portfolioData';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

// Compact inline model badges (Claude, GPT, Gemini, Llama + 18 more on Agensi AI)
export const AgensiModelsStrip = ({ count = 22 }) => (
  <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark border border-borderTheme-light/80 dark:border-borderTheme-dark/80 text-[10px] font-mono">
    <div className="flex items-center gap-1.5 flex-wrap">
      {/* Claude (Anthropic) */}
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-surface-light dark:bg-surface-dark border border-borderTheme-light/70 dark:border-borderTheme-dark/70 text-textMain-light dark:text-textMain-dark">
        <svg className="w-2.5 h-2.5 text-[#D97757]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
        </svg>
        <span>Claude</span>
      </span>

      {/* GPT (OpenAI) */}
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-surface-light dark:bg-surface-dark border border-borderTheme-light/70 dark:border-borderTheme-dark/70 text-textMain-light dark:text-textMain-dark">
        <svg className="w-2.5 h-2.5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v10M7.5 9.5l9 5M16.5 9.5l-9 5" />
        </svg>
        <span>GPT</span>
      </span>

      {/* Gemini */}
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-surface-light dark:bg-surface-dark border border-borderTheme-light/70 dark:border-borderTheme-dark/70 text-textMain-light dark:text-textMain-dark">
        <svg className="w-2.5 h-2.5 text-indigo-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" />
        </svg>
        <span>Gemini</span>
      </span>

      {/* Llama */}
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-surface-light dark:bg-surface-dark border border-borderTheme-light/70 dark:border-borderTheme-dark/70 text-textMain-light dark:text-textMain-dark">
        <svg className="w-2.5 h-2.5 text-sky-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M7 15a5 5 0 0 1 5-5h0a5 5 0 0 1 5 5v2a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-2z" />
          <circle cx="10" cy="14" r="0.8" fill="currentColor" />
          <circle cx="14" cy="14" r="0.8" fill="currentColor" />
        </svg>
        <span>Llama</span>
      </span>
    </div>

    <span className="font-semibold text-accent-light dark:text-accent-dark shrink-0">
      +{count - 4} more
    </span>
  </div>
);

export const SelectedWork = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="work"
      className="py-16 md:py-24 border-t border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light/30 dark:bg-surfaceSubtle-dark/30"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-1.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase bg-surface-light dark:bg-surface-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
              <FolderGit2 className="w-3 h-3 text-accent-light dark:text-accent-dark" />
              <span>My Projects (01–08)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
              Featured Software, SaaS & AI Work
            </h2>
            <p className="text-sm text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
              Compact overview of live web products, AI agents, SaaS platforms, and engineering builds. Select any card for full technical details.
            </p>
          </div>
        </div>

        {/* Compact 3-Column Grid for Balanced, Scannable Card Sizing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.24) }}
              className="group rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark p-4 flex flex-col justify-between gap-3.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-accent-light/50 dark:hover:border-accent-dark/50 transition-all duration-200"
            >
              <div className="space-y-3">
                {/* Top Number & Status */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[11px] font-mono font-bold text-accent-light dark:text-accent-dark shrink-0">
                      {project.number}
                    </span>
                    <span className="text-[11px] font-mono text-textSecondary-light dark:text-textSecondary-dark truncate">
                      {project.category}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border shrink-0 ${
                      project.isLive
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                        : 'bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-textSecondary-light dark:text-textSecondary-dark border-borderTheme-light dark:border-borderTheme-dark'
                    }`}
                  >
                    {project.isLive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                    <span>{project.status}</span>
                  </span>
                </div>

                {/* Compact Project Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="block w-full h-36 sm:h-40 rounded-xl border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark overflow-hidden focus-visible:outline-none"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    width="800"
                    height="450"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                {/* Title & Concise 2-Line Description */}
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-textMain-light dark:text-textMain-dark tracking-tight leading-snug line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-textSecondary-light dark:text-textSecondary-dark leading-relaxed line-clamp-2 mt-1">
                    {project.description}
                  </p>
                </div>

                {/* Agensi AI 22-Model Logos Strip for Project 03 */}
                {project.supportedModelsCount && (
                  <AgensiModelsStrip count={project.supportedModelsCount} />
                )}
              </div>

              {/* Footer: Compact Tech Tags & Actions */}
              <div className="pt-3 border-t border-borderTheme-light/70 dark:border-borderTheme-dark/70 space-y-2.5">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-textSecondary-light dark:text-textSecondary-dark"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded text-textSecondary-light dark:text-textSecondary-dark">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-textMain-light dark:bg-textMain-dark text-bg-light dark:text-bg-dark hover:bg-accent-light dark:hover:bg-accent-dark hover:text-white dark:hover:text-bg-dark transition-colors"
                    >
                      <span>{project.agensiUrl ? 'Agensi AI' : 'Live'}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark text-textMain-light dark:text-textMain-dark hover:border-textMain-light dark:hover:border-textMain-dark transition-colors"
                    >
                      <Github className="w-3 h-3" />
                      <span>Code</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold text-accent-light dark:text-accent-dark hover:bg-accentSubtle-light dark:hover:bg-accentSubtle-dark transition-colors"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Details</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>

      {/* Expandable Project Details Modal */}
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
};
