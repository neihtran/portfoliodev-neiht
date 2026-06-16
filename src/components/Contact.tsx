'use client';

import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import { MapPin, Mail, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const t = useTranslations('contact');
  const tInfo = useTranslations('contact.info');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('success'), 1500);
  };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  });

  return (
    <section id="contact" className="relative py-20 sm:py-32 bg-surface">
      {/* Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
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
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-6" />
          <p className="text-muted max-w-2xl mx-auto leading-relaxed">
            {t('description')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left: Info */}
          <motion.div
            {...fadeUp(0.2)}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a
                    href="mailto:thirnstar16@gmail.com"
                    className="text-muted text-sm hover:text-primary transition-colors"
                  >
                    thirnstar16@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Location</h3>
                  <p className="text-muted text-sm">{tInfo('location')}</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-semibold mb-4">Follow me</h3>
              <div className="flex gap-3">
                {[
                  { label: 'GitHub', href: 'https://github.com/neihtran', bg: 'bg-gray-100 hover:bg-gray-200', color: 'text-gray-700' },
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/neiht-ran/', bg: 'bg-blue-50 hover:bg-blue-100', color: 'text-blue-600' },
                  { label: 'Facebook', href: 'https://www.facebook.com/neihT.1611', bg: 'bg-blue-50 hover:bg-blue-100', color: 'text-blue-500' },
                ].map(({ label, href, bg, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 py-2.5 rounded-xl text-center text-sm font-medium ${bg} ${color} transition-colors`}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            {...fadeUp(0.3)}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">{t('form.name')}</label>
                  <input
                    type="text"
                    required
                    placeholder="Nguyễn Văn A"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all text-sm bg-gray-50 hover:bg-white focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('form.email')}</label>
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all text-sm bg-gray-50 hover:bg-white focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">{t('form.subject')}</label>
                <input
                  type="text"
                  required
                  placeholder="Chủ đề email của bạn"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all text-sm bg-gray-50 hover:bg-white focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">{t('form.message')}</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Nội dung tin nhắn..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all text-sm bg-gray-50 hover:bg-white focus:bg-white resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  status === 'success'
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30'
                }`}
              >
                {status === 'sending' && (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                )}
                {status === 'success' && <CheckCircle className="w-5 h-5" />}
                {status === 'success'
                  ? t('form.success')
                  : status === 'sending'
                  ? t('form.sending')
                  : t('form.send')}
                {status === 'idle' && <Send className="w-4 h-4" />}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
