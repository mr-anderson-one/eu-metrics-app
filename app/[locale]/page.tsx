import CountryPicker from '@/components/CountryPicker';
import { useTranslation } from '@/i18n/client';

export default function Home() {
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">EU Metrics</h1>
      <CountryPicker />
    </main>
  );
}
