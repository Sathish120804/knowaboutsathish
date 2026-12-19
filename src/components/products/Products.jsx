import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, CheckCircle2, Layers } from 'lucide-react';
import { independentProducts } from '../../data/portfolioData';

const statusBadgeStyle = (tone) => {
  switch (tone) {
    case 'emerald':
      return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25';
    case 'amber':
      return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25';
    default:
      return 'bg-accentSubtle-light dark:bg-accentSubtle-dark text-accent-light dark:text-accent-dark border-accent-light/25 dark:border-accent-dark/25';
  }
};

export const Products = () => {
  return (
    <section id="products" className="py-18 md:py-24 border-t border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light/40 dark:bg-surfaceSubtle-dark/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase bg-surface-light dark:bg-surface-dark border border-borderTheme-light dark:border-borderTheme-dark text-textSecondary-light dark:text-textSecondary-dark">
            <Layers className="w-3 h-3 text-accent-light dark:text-accent-dark" />
            <span>Independent Products</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-textMain-light dark:text-textMain-dark">
            Products I've Built
          </h2>
          <p className="text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
            Independent web platforms and SaaS products designed and engineered to solve real-world workflows.
          </p>
        </div>

        {/* Distinct Product Showcase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {independentProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.06 }}
              className="rounded-2xl border border-borderTheme-light dark:border-borderTheme-dark bg-surface-light dark:bg-surface-dark p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-accent-light/50 dark:hover:border-accent-dark/50 transition-all duration-200"
            >
              <div className="space-y-4">
                {/* Top Meta */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-textSecondary-light dark:text-textSecondary-dark">
                    PRODUCT {product.number}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${statusBadgeStyle(
                      product.statusTone
                    )}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        product.statusTone === 'emerald'
                          ? 'bg-emerald-500'
                          : product.statusTone === 'amber'
                          ? 'bg-amber-500 animate-pulse'
                          : 'bg-accent-light dark:bg-accent-dark animate-pulse'
                      }`}
                    />
                    <span>{product.status}</span>
                  </span>
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-textMain-light dark:text-textMain-dark tracking-tight">
                    {product.name}
                  </h3>
                  <p className="text-xs font-mono text-accent-light dark:text-accent-dark mt-0.5">
                    {product.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
                  {product.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 pt-1">
                  {product.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-textSecondary-light dark:text-textSecondary-dark"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Tech Stack & Actions */}
              <div className="pt-5 mt-5 border-t border-borderTheme-light/70 dark:border-borderTheme-dark/70 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {product.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-textSecondary-light dark:text-textSecondary-dark"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {product.liveUrl && (
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-textMain-light dark:bg-textMain-dark text-bg-light dark:text-bg-dark hover:bg-accent-light dark:hover:bg-accent-dark hover:text-white dark:hover:text-bg-dark transition-colors"
                    >
                      <span>Visit Live Product</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {product.repoUrl && (
                    <a
                      href={product.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-borderTheme-light dark:border-borderTheme-dark bg-surfaceSubtle-light dark:bg-surfaceSubtle-dark text-textMain-light dark:text-textMain-dark hover:border-textMain-light dark:hover:border-textMain-dark transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};
