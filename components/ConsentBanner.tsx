'use client';
import { useEffect, useState } from 'react';
import { useTranslation } from '@/i18n/client';

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation(['common']);

  useEffect(() => {
    if (!localStorage.getItem('consent')) setOpen(true);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 max-w-xl w-[90%] bg-white border shadow-lg rounded-2xl p-4 flex items-start gap-4">
      <p className="text-sm">{t('consentText')}</p>
      <div className="ml-auto flex gap-2">
        <button onClick={() => { localStorage.setItem('consent','necessary'); setOpen(false); }}
          className="px-3 py-2 rounded-xl border">
          {t('acceptNecessary')}
        </button>
        <button onClick={() => { localStorage.setItem('consent','all'); setOpen(false); }}
          className="px-3 py-2 rounded-xl bg-blue-600 text-white">
          {t('acceptAll')}
        </button>
      </div>
    </div>
  );
}
