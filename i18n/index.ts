import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources } from './resources';

export const locales = ['en', 'de', 'fr'] as const;
export type Locale = typeof locales[number];

export function initI18n(lng: Locale) {
  if (!i18next.isInitialized) {
    i18next
      .use(initReactI18next)
      .init({
        resources,
        lng,
        fallbackLng: 'en',
        ns: ['common','metrics'],
        defaultNS: 'common',
        interpolation: { escapeValue: false },
        returnNull: false
      });
  } else {
    i18next.changeLanguage(lng);
  }
  return i18next;
}
