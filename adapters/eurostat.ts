import { AdapterFn } from '@/lib/types';
import { EUROSTAT } from '@/config/datasources/eurostat';
import { ensureCountryMetric } from './base';

export const fromEurostat: AdapterFn = async ({ countryCode, metric, startPeriod, endPeriod }) => {
  const m = EUROSTAT.metrics[metric];
  if (!m) throw new Error(`Eurostat: metric not mapped: ${metric}`);

  // Try JSON-stat first (API Statistics)
  const url = new URL(`${EUROSTAT.statsBase}/${m.dataset}`);
  const params = m.paramsTpl(countryCode);
  Object.entries(params).forEach(([k,v]) => url.searchParams.append(k, String(v)));
  if (startPeriod) url.searchParams.set('time', `${startPeriod}-`);        // JSON-stat time filter (simplified)
  if (endPeriod)   url.searchParams.set('time', `${startPeriod || ''}-${endPeriod}`);

  const res = await fetch(url.toString(), { headers: { 'Accept': 'application/json' } });
  if (!res.ok) throw new Error(`Eurostat fetch failed: ${res.status}`);
  const js = await res.json();

  // Minimal JSON-stat parser (dataset.value indexed by dimension)
  const values: { date: string; value: number | null }[] = [];
  const { dimension, value } = js;
  const timeCats = dimension?.time?.category?.index ?? {};
  const timeByIdx = Object.entries(timeCats).reduce<Record<string,string>>((acc,[t, idx]) => {
    acc[String(idx)] = t; return acc;
  }, {});

  Object.entries(value || {}).forEach(([flatIdx, v]) => {
    // flat index layout depends on dataset; for monthly time-only slices this is OK
    const date = timeByIdx[flatIdx.split(':').pop() as string] ?? '';
    if (date) values.push({ date, value: v as number | null });
  });

  return ensureCountryMetric({
    countryCode,
    metric,
    unit: m.unit,
    source: 'eurostat',
    values: values.sort((a,b)=>a.date.localeCompare(b.date))
  });
};
