import { getRequestConfig } from 'next-intl/server';
import { match } from '@formatjs/intl-localematcher';
import { locales, defaultLocale, type Locale } from '@/lib/i18n';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !locales.includes(locale as Locale)) {
    locale = defaultLocale;
  }

  return {
    locale: locale as Locale,
    messages: (await import(`@/dictionaries/${locale}.json`)).default,
  };
});
