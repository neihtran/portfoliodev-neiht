'use client';

import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import { ExternalLink, Globe, X } from 'lucide-react';

const projectColors = [
  'from-primary/20 to-purple-500/20',
  'from-accent/20 to-pink-500/20',
  'from-green-400/20 to-emerald-500/20',
];

const projectEmojis = ['🚀', '👟', '🎓'];

export default function Projects() {
  const t = useTranslations('projects');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeModal, setActiveModal] = useState<number | null>(null);

  const projects = t.raw('items') as Array<{
    name: string;
    category: string;
    description: string;
    tech?: string[];
    live?: string;
    source?: string;
  }>;

  return (
    <section id="projects" className="relative py-20 sm:py-32 bg-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            {t('subtitle')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-[family-name:var(--font-poppins)] mb-4">
            {t('title')}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
        </motion.div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div
                className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                onClick={() => setActiveModal(i)}
              >
                {/* Project image area */}
                <div className={`relative h-48 bg-gradient-to-br ${projectColors[i]} flex items-center justify-center overflow-hidden`}>
                  <div className="text-6xl group-hover:scale-125 transition-transform duration-500">
                    {projectEmojis[i]}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    {project.live && project.live !== '#' && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-white/90 hover:bg-white transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-4 h-4 text-primary" />
                      </a>
                    )}
                    {project.source && project.source !== '#' && (
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-white/90 hover:bg-white transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Globe className="w-4 h-4 text-foreground" />
                      </a>
                    )}
                  </div>

                  {/* Category badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-foreground backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold font-[family-name:var(--font-poppins)] mb-2 group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  {project.tech && project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-gray-100 text-xs font-medium text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {activeModal !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className={`w-full h-40 rounded-2xl bg-gradient-to-br ${projectColors[activeModal]} flex items-center justify-center mb-6`}>
              <div className="text-6xl">
                {projectEmojis[activeModal]}
              </div>
            </div>

            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
              {projects[activeModal].category}
            </span>
            <h3 className="text-2xl font-bold font-[family-name:var(--font-poppins)] mb-3">
              {projects[activeModal].name}
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              {projects[activeModal].description}
            </p>

            {/* Tech tags in modal */}
            {projects[activeModal].tech && projects[activeModal].tech!.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {projects[activeModal].tech!.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-gray-100 text-xs font-semibold text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              {projects[activeModal].live && projects[activeModal].live !== '#' ? (
                <a
                  href={projects[activeModal].live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t('viewLive')}
                </a>
              ) : (
                <span className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-100 text-muted font-semibold opacity-50 cursor-not-allowed">
                  {t('viewLive')}
                </span>
              )}
              {projects[activeModal].source && projects[activeModal].source !== '#' ? (
                <a
                  href={projects[activeModal].source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-200 font-semibold hover:border-primary/30 hover:bg-primary/5 transition-all"
                >
                  <Globe className="w-4 h-4" />
                  {t('viewSource')}
                </a>
              ) : (
                <span className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-100 text-muted font-semibold opacity-50 cursor-not-allowed">
                  <Globe className="w-4 h-4" />
                  {t('viewSource')}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
