'use client';

import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Calendar, MapPin, GraduationCap, Download } from 'lucide-react';
import { useRef } from 'react';
import Image from 'next/image';

export default function About() {
  const t = useTranslations('about');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const infoItems = [
    { icon: Calendar, label: t('birthday'), value: '16/11/2001' },
    { icon: MapPin, label: t('location'), value: 'Đà Nẵng, Việt Nam' },
    { icon: GraduationCap, label: t('education'), value: t('degree') },
  ];

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  });

  return (
    <section id="about" className="relative py-20 sm:py-32 bg-white">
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

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            {...fadeUp(0.2)}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Decorative cards */}
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-primary/10 rounded-3xl -z-10" />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/10 rounded-3xl -z-10" />

              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
                <Image
                  src="/MIK_8848.JPEG"
                  alt="Nguyen Duc Thien"
                  fill
                  className="object-cover object-top"
                />
              </div>

              {/* Floating code block */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-8 top-10 bg-white rounded-2xl shadow-xl shadow-gray-200 p-4 text-xs font-mono text-muted border border-gray-100"
              >
                <div className="text-primary font-bold">const</div>
                <div className="text-primary">dev</div>
                <div className="text-muted"> = {'{'} </div>
                <div className="pl-2">
                  <span className="text-accent">passion</span>: <span className="text-green-500">true</span>,<br />
                  <span className="text-accent">learning</span>: <span className="text-purple-500">∞</span>
                </div>
                <div className="text-muted">{'}'}</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <div className="space-y-8">
            <motion.div {...fadeUp(0.3)}>
              <p className="text-muted leading-relaxed text-base sm:text-lg">
                {t('description')}
              </p>
            </motion.div>

            {/* Info grid */}
            <motion.div
              {...fadeUp(0.4)}
              className="grid sm:grid-cols-2 gap-4"
            >
              {infoItems.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-surface border border-gray-100 hover:border-primary/20 hover:shadow-md hover:shadow-primary/5 transition-all"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{label}</p>
                    <p className="text-sm font-semibold">{value}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Tech tags */}
            <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-2">
              {['Java', 'JavaScript', 'Python', 'React', 'Next.js', 'TypeScript', 'MySQL', 'Git'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full bg-white border border-gray-200 text-sm font-medium text-muted hover:border-primary/30 hover:text-primary hover:bg-primary/5 transition-all cursor-default"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CV Button */}
            <motion.div {...fadeUp(0.6)}>
              <a
                href="/CV-Nguyen-Duc-Thien.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                {t('cvDownload')}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
