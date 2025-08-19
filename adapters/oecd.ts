import { AdapterFn } from '@/lib/types';
import { OECD } from '@/config/datasources/oecd';
import { ensureCountryMetric } from './base';

export const fromOECD: AdapterFn = async ({ countryCode, metric, startPeriod, endPeriod }) => {
  const m = OECD.metrics[metric];
  if (!m) throw new Error(`OECD: metric not mapped: ${metric}`);
  const key = m.keyTpl(countryCode);
  const url = new URL(`${OECD.baseUrl}/${m.dataset}/${key}/all`);
  url.searchParams.set('contentType', 'json');

  if (startPeriod) url.searchParams.set('startPeriod', startPeriod);
  if (endPeriod) url.searchParams.set('endPeriod', endPeriod);

  const res = await fetch(url.toString(), { headers: { 'Accept': 'application/json' } });
  if (!res.ok) throw new Error(`OECD fetch failed: ${res.status}`);
  const data = await res.json();

  const series = data?.dataSets?.[0]?.series?.['0:0:0:0'] || {};
  const obs = series?.observations || {};
  const timeKeys: string[] = data?.structure?.dimensions?.observation?.[0]?.values?.map((v: any) => v.id) ?? [];

  const values = Object.entries(obs).map(([idx, arr]: any) => ({
    date: timeKeys[parseInt(idx,10)],
    value: (arr?.[0] ?? null) as number | null
  })).filter(p => !!p.date);

  return ensureCountryMetric({
    countryCode,
    metric,
    unit: m.unit,
    source: 'oecd',
    values
  });
};
