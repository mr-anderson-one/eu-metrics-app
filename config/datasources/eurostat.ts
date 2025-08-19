import { MetricKey } from '@/lib/types';

/**
 * Eurostat "API Statistics" (JSON-stat 2.0) or SDMX; keep flexible.
 * See: https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access
 */
export const EUROSTAT = {
  statsBase: process.env.EUROSTAT_STATS_BASE || 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data',
  sdmxBase: process.env.EUROSTAT_SDMX_BASE || 'https://ec.europa.eu/eurostat/api/dissemination/sdmx/3.0/data',
  metrics: {
    unemployment: {
      dataset: 'une_rt_m', // Unemployment rate monthly (example)
      paramsTpl: (cc: string) => ({ geo: cc, unit: 'PC_ACT', age: 'Y15-74', s_adj: 'SA' }),
      unit: 'percent'
    }
  } as Record<MetricKey, any>
};
