'use client';
import { EU_COUNTRIES } from '@/config/countries';
import { useRouter, usePathname } from 'next/navigation';
import { useTranslation } from '@/i18n/client';

export default function CountryPicker() {
  const router = useRouter();
  const pathname = usePathname(); // /en or /de...
  const { t, i18n } = useTranslation(['common']);
  const lang = i18n.language || 'en';

  const go = (code: string) => {
    const base = `/${lang}/country/${code}`;
    router.push(base);
  };

  const rnd = () => {
    const idx = Math.floor(Math.random() * EU_COUNTRIES.length);
    go(EU_COUNTRIES[idx].code);
  };

  const dn = new Intl.DisplayNames([lang], { type: 'region' });

  return (
    <div className="flex items-end gap-3" role="group" aria-label={t('pickCountry')}>
      <label htmlFor="country" className="sr-only">{t('pickCountry')}</label>
      <select
        id="country"
        className="border rounded-xl p-2 focus:outline-none focus-visible:ring w-64"
        onChange={(e) => go(e.target.value)}
        aria-label={t('pickCountry')}
      >
        <option value="" disabled selected>{t('pickCountry')}</option>
        {EU_COUNTRIES.map(c => (
          <option key={c.code} value={c.code}>
            {dn.of(c.code)}
          </option>
        ))}
      </select>

      <button
        onClick={rnd}
        className="px-3 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring"
        aria-label={t('random')}
      >
        {t('random')}
      </button>
    </div>
  );
}
