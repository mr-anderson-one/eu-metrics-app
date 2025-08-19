'use client';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import CountryChart from '@/components/CountryChart';
import { useTranslation } from '@/i18n/client';

export default function CountryDetail() {
  const { code, locale } = useParams<{ code: string; locale: string }>();
  const { t } = useTranslation(['common','metrics']);
  const q = useQuery({
    queryKey: ['metrics', code],
    queryFn: async () => {
      const res = await fetch(`/api/metrics?country=${code}&metrics=gdp,inflation,policy_rate,unemployment&startPeriod=2015`);
      if (!res.ok) throw new Error('failed');
      return res.json() as Promise<{ country: string, metrics: any[] }>;
    }
  });

  if (q.isLoading) return <p>Loading…</p>;
  if (q.error) return <p>Failed to load.</p>;

  const inflation = q.data.metrics.find((m) => m.metric === 'inflation') ?? q.data.metrics[0];

  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">
        {t('metrics')} — {code}
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        <CountryChart data={inflation} metric="inflation" />
        {/* Weitere Karten/Charts später */}
      </div>

      <div className="bg-white rounded-2xl shadow p-4">
        <pre className="text-xs overflow-auto" aria-label="raw-metrics">
{JSON.stringify(q.data.metrics, null, 2)}
        </pre>
      </div>
    </main>
  );
}
