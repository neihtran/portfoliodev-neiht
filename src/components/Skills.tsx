'use client';

import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { Code2, Database, Wrench } from 'lucide-react';

const skillCategories = [
  {
    icon: Code2,
    key: 'frontend',
    color: 'from-primary to-blue-500',
    bgColor: 'bg-primary/10',
  },
  {
    icon: Database,
    key: 'backend',
    color: 'from-accent to-orange-400',
    bgColor: 'bg-accent/10',
  },
  {
    icon: Wrench,
    key: 'tools',
    color: 'from-green-400 to-emerald-500',
    bgColor: 'bg-green-400/10',
  },
];

const techColors: Record<string, string> = {
  Java: 'bg-orange-500/10 text-orange-600 border-orange-200 hover:bg-orange-500/20',
  'JavaScript': 'bg-yellow-500/10 text-yellow-600 border-yellow-200 hover:bg-yellow-500/20',
  Python: 'bg-blue-500/10 text-blue-500 border-blue-200 hover:bg-blue-500/20',
  HTML5: 'bg-orange-600/10 text-orange-600 border-orange-200 hover:bg-orange-600/20',
  CSS3: 'bg-blue-600/10 text-blue-600 border-blue-200 hover:bg-blue-600/20',
  Bootstrap: 'bg-purple-500/10 text-purple-500 border-purple-200 hover:bg-purple-500/20',
  'C++': 'bg-blue-400/10 text-blue-400 border-blue-200 hover:bg-blue-400/20',
  React: 'bg-cyan-500/10 text-cyan-500 border-cyan-200 hover:bg-cyan-500/20',
  'React Native': 'bg-blue-500/10 text-blue-500 border-blue-200 hover:bg-blue-500/20',
  Flutter: 'bg-sky-500/10 text-sky-500 border-sky-200 hover:bg-sky-500/20',
  'Next.js': 'bg-gray-900/10 text-gray-800 border-gray-200 hover:bg-gray-900/20',
  'Tailwind CSS': 'bg-sky-400/10 text-sky-400 border-sky-200 hover:bg-sky-400/20',
  TypeScript: 'bg-blue-600/10 text-blue-600 border-blue-200 hover:bg-blue-600/20',
  Git: 'bg-orange-600/10 text-orange-600 border-orange-200 hover:bg-orange-600/20',
  GitHub: 'bg-gray-800/10 text-gray-700 border-gray-200 hover:bg-gray-800/20',
  MySQL: 'bg-blue-500/10 text-blue-500 border-blue-200 hover:bg-blue-500/20',
  PostgreSQL: 'bg-blue-600/10 text-blue-600 border-blue-200 hover:bg-blue-600/20',
  MongoDB: 'bg-green-500/10 text-green-500 border-green-200 hover:bg-green-500/20',
  Figma: 'bg-pink-500/10 text-pink-500 border-pink-200 hover:bg-pink-500/20',
  PHP: 'bg-indigo-500/10 text-indigo-500 border-indigo-200 hover:bg-indigo-500/20',
  JavaSwing: 'bg-red-500/10 text-red-500 border-red-200 hover:bg-red-500/20',
  'Node.js': 'bg-green-600/10 text-green-600 border-green-200 hover:bg-green-600/20',
  Docker: 'bg-blue-500/10 text-blue-500 border-blue-200 hover:bg-blue-500/20',
};

export default function Skills() {
  const t = useTranslations('skills');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const techItems = [
    { key: 'java', name: 'Java' },
    { key: 'js', name: 'JavaScript' },
    { key: 'python', name: 'Python' },
    { key: 'html', name: 'HTML5' },
    { key: 'css', name: 'CSS3' },
    { key: 'bootstrap', name: 'Bootstrap' },
    { key: 'cpp', name: 'C++' },
    { key: 'react', name: 'React' },
    { key: 'nextjs', name: 'Next.js' },
    { key: 'tailwind', name: 'Tailwind CSS' },
    { key: 'reactNative', name: 'React Native' },
    { key: 'flutter', name: 'Flutter' },
    { key: 'ts', name: 'TypeScript' },
    { key: 'nodejs', name: 'Node.js' },
    { key: 'php', name: 'PHP' },
    { key: 'javaSwing', name: 'Java Swing' },
    { key: 'mysql', name: 'MySQL' },
    { key: 'postgresql', name: 'PostgreSQL' },
    { key: 'mongodb', name: 'MongoDB' },
    { key: 'git', name: 'Git' },
    { key: 'github', name: 'GitHub' },
    { key: 'figma', name: 'Figma' },
    { key: 'docker', name: 'Docker' },
  ];

  return (
    <section id="skills" className="relative py-20 sm:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        {/* Skill categories */}
        <div className="grid sm:grid-cols-3 gap-8 mb-16">
          {skillCategories.map(({ icon: Icon, key, bgColor }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 h-full">
                <div className={`w-14 h-14 rounded-2xl ${bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7" style={{ color: key === 'frontend' ? '#6c63ff' : key === 'backend' ? '#ff6584' : '#34d399' }} />
                </div>
                <h3 className="text-xl font-bold font-[family-name:var(--font-poppins)] mb-2">
                  {t(`${key}`)}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {t(`${key}Desc`)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <h3 className="text-lg font-semibold mb-6 text-muted">Tech Stack</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {techItems.map(({ key, name }, i) => (
              <motion.span
                key={key}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.4 + i * 0.03 }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-medium border transition-all cursor-default ${
                  techColors[name] || 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-current opacity-60" />
                {name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
