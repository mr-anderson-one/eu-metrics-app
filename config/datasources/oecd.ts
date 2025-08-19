import { MetricKey } from '@/lib/types';

/**
 * OECD SDMX-JSON base: https://stats.oecd.org/sdmx-json/data
 */
export const OECD = {
  baseUrl: process.env.OECD_BASE_URL || 'https://stats.oecd.org/sdmx-json/data',
  metrics: {
    gdp: {
      dataset: 'SNA_TABLE1', // Expenditure approach table (example)
      keyTpl: (cc: string) => `.${cc}.B1_GE.CARSA.A`, // placeholder keys
      unit: 'index'
    }
  } as Record<MetricKey, any>
};
