'use client';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { initI18n } from './index';
import { ReactNode } from 'react';

export function I18nProvider({ lang, children }: { lang: string; children: ReactNode }) {
  const i18n = initI18n(lang as any);
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

export { useTranslation };
