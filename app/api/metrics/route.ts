import { NextRequest } from 'next/server';
import { z } from 'zod';
import { makeEtag } from '@/lib/etag';
import { cacheGet, cacheKey, cacheSet } from '@/lib/cache';
import { CountryMetric, MetricKey } from '@/lib/types';
import { fromECB } from '@/adapters/ecb';
import { fromEurostat } from '@/adapters/eurostat';
import { fromOECD } from '@/adapters/oecd';
import { SOURCE_ORDER } from '@/config/datasources/defaultOrder';

const QuerySchema = z.object({
  country: z.string().length(2),
  metrics: z.string().optional(), // "gdp,inflation"
  metric: z.string().optional(),
  source: z.enum(['eurostat', 'ecb', 'oecd']).optional(),
  startPeriod: z.string().optional(),
  endPeriod: z.string().optional()
}).refine(q => q.metric || q.metrics, { message: 'metric(s) required' });

const pickAdapter = (s: 'ecb'|'eurostat'|'oecd') => ({
  ecb: fromECB, eurostat: fromEurostat, oecd: fromOECD
}[s]);

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const q = Object.fromEntries(url.searchParams.entries());
  const parsed = QuerySchema.safeParse(q);
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: parsed.error.flatten() }), { status: 400 });
  }

  const { country, metric, metrics, source, startPeriod, endPeriod } = parsed.data;
  const list: MetricKey[] = (metrics ? metrics.split(',') : [metric!]) as MetricKey[];

  const cacheK = cacheKey({ country, metrics: list.join(','), source, startPeriod, endPeriod });
  const inm = cacheGet(cacheK);
  const ifNoneMatch = req.headers.get('if-none-match');
  if (inm && ifNoneMatch && ifNoneMatch === inm.etag) {
    return new Response(null, { status: 304 });
  }
  if (inm && !ifNoneMatch) {
    return new Response(JSON.stringify(inm.payload), {
      status: 200,
      headers: {
        'Cache-Control': 'public, max-age=120',
        'ETag': inm.etag,
        'Content-Type': 'application/json'
      }
    });
  }

  // fetch in parallel
  const results: CountryMetric[] = await Promise.all(list.map(async (m) => {
    const order = source ? [source] as any : SOURCE_ORDER[m];
    let lastErr: Error | null = null;
    for (const s of order) {
      try {
        const adapter = pickAdapter(s);
        return await adapter({ countryCode: country, metric: m, startPeriod, endPeriod });
      } catch (e:any) { lastErr = e; }
    }
    throw lastErr ?? new Error('No datasource succeeded');
  }));

  const payload = { country, metrics: results };
  const etag = makeEtag(payload);
  cacheSet(cacheK, etag, payload);

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Cache-Control': 'public, max-age=120',
      'ETag': etag,
      'Content-Type': 'application/json'
    }
  });
}
