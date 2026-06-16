'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowRight, Mail, ChevronDown } from 'lucide-react';
import { TypewriterEffect } from './TypewriterEffect';
import Image from 'next/image';

const socials = [
  { href: 'https://github.com/neihtran', label: 'GitHub', text: 'GitHub' },
  { href: 'https://www.linkedin.com/in/neiht-ran/', label: 'LinkedIn', text: 'LinkedIn' },
  { href: 'mailto:thirnstar16@gmail.com', label: 'Email', text: 'thirnstar16@gmail.com' },
];

export default function Hero() {
  const t = useTranslations('hero');
  const tStats = useTranslations('stats');

  const stats = [
    { value: '3+', label: tStats('projects') },
    { value: '500+', label: tStats('hours') },
    { value: '∞', label: tStats('learning') },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-primary/5 to-accent/5">
      {/* Animated blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-blob blob-1" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-blob blob-2" />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-blob blob-3" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for internship
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-muted mb-2"
            >
              {t('greeting')}
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold font-[family-name:var(--font-poppins)] leading-tight mb-4"
            >
              <span className="gradient-text">{t('name')}</span>
            </motion.h1>

            {/* Role with typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-6"
            >
              <TypewriterEffect
                words={[t('role'), 'Java Developer', 'React / Next.js Dev', 'Python Enthusiast']}
                className="text-xl sm:text-2xl font-semibold text-foreground"
                cursorClassName="bg-primary"
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-muted text-base sm:text-lg max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              {t('tagline')}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                {t('cta')}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border-2 border-primary/20 text-primary font-semibold hover:bg-primary/5 hover:border-primary/40 transition-all duration-300"
              >
                {t('ctaSecondary')}
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {socials.map(({ text, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="group px-4 py-3 rounded-2xl bg-white shadow-md shadow-gray-200 hover:shadow-lg hover:shadow-primary/10 border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 flex items-center gap-2"
                >
                  <span className="text-sm font-medium text-muted group-hover:text-primary transition-colors">{text}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: Avatar + Stats */}
          <div className="flex flex-col items-center order-1 lg:order-2">
            {/* Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
              className="relative mb-8"
            >
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent blur-2xl opacity-20 animate-pulse-glow" />
              {/* Avatar frame */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden gradient-border p-1 bg-white">
                <Image
                  src="/MIK_8848.JPEG"
                  alt="Nguyen Duc Thien"
                  fill
                  className="object-cover object-top rounded-full"
                  priority
                />
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg shadow-primary/10 px-3 py-2 text-xs font-semibold text-primary border border-primary/10"
              >
                ⚡ Java
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-2 -left-6 bg-white rounded-2xl shadow-lg shadow-primary/10 px-3 py-2 text-xs font-semibold text-accent border border-accent/10"
              >
                💡 Full Stack
              </motion.div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-md">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="bg-white rounded-2xl p-4 text-center shadow-md shadow-gray-100 border border-gray-50 hover:shadow-lg hover:shadow-primary/5 transition-shadow"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold font-[family-name:var(--font-poppins)] gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted mt-1 leading-tight">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <span className="text-xs tracking-widest uppercase">{t('scrollHint')}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
