import { AdapterFn } from '@/lib/types';
import { ECB } from '@/config/datasources/ecb';
import { ensureCountryMetric } from './base';

export const fromECB: AdapterFn = async ({ countryCode, metric, startPeriod, endPeriod }) => {
  const m = ECB.metrics[metric];
  if (!m) throw new Error(`ECB: metric not mapped: ${metric}`);
  const seriesKey = m.keyTpl(countryCode);
  const url = new URL(`${ECB.baseUrl}/${m.flow}/${seriesKey}`);
  if (startPeriod) url.searchParams.set('startPeriod', startPeriod);
  if (endPeriod) url.searchParams.set('endPeriod', endPeriod);
  url.searchParams.set('format', 'sdmx-json');

  const res = await fetch(url.toString(), { headers: { 'Accept': 'application/json' } });
  if (!res.ok) throw new Error(`ECB fetch failed: ${res.status}`);
  const data = await res.json();

  // Very light SDMX-JSON parsing (simplified; adapt per real structure)
  const series = data?.dataSets?.[0]?.series?.['0:0:0:0:0'] || {};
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
    source: 'ecb',
    values
  });
};
