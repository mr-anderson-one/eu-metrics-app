'use client';
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CountryMetric } from '@/lib/types';
import { useTranslation } from '@/i18n/client';
import { nf } from '@/lib/format';

export default function CountryChart({ data, metric }: { data: CountryMetric, metric: string }) {
  const { i18n, t } = useTranslation(['metrics']);

  const rows = data.values.map(p => ({
    date: p.date, value: p.value
  }));

  return (
    <div className="w-full h-80 bg-white rounded-2xl shadow p-4" role="region" aria-label={`${t(metric as any)} chart`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={rows}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" minTickGap={20} />
          <YAxis tickFormatter={(v:number)=>nf(i18n.language).format(v)} />
          <Tooltip formatter={(v:number)=>nf(i18n.language).format(v)} />
          <Line type="monotone" dataKey="value" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
