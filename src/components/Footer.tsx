'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Heart } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="bg-gradient-to-br from-primary/5 via-white to-accent/5 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center text-center gap-4">
          {/* Logo */}
          <motion.a
            href="#"
            className="text-2xl font-bold font-[family-name:var(--font-poppins)]"
            whileHover={{ scale: 1.05 }}
          >
            <span className="gradient-text">{'<Dev'}</span>
            <span className="text-foreground">/</span>
            <span className="gradient-text">{'Folio>'}</span>
          </motion.a>

          <p className="text-muted text-sm">
            {t('rights')} {t('and')} <Heart className="w-4 h-4 inline text-accent animate-pulse" /> {t('love')}
          </p>

          {/* Social */}
          <div className="flex gap-3">
            {[
              { label: 'GitHub', href: 'https://github.com/neihtran' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/neiht-ran/' },
              { label: 'Email', href: 'mailto:thirnstar16@gmail.com' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="px-4 py-1.5 rounded-full text-xs font-medium bg-white border border-gray-200 text-muted hover:text-primary hover:border-primary/20 transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          <p className="text-xs text-gray-400 mt-2">
            © {new Date().getFullYear()} Nguyen Duc Thien. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
