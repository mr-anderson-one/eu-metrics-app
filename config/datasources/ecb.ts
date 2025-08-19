import { MetricKey } from '@/lib/types';

/**
 * Minimal mappings for ECB Data Portal SDMX keys.
 * Adjust series keys to your needs later.
 * Docs: https://data-api.ecb.europa.eu/service/data (SDMX 2.1). 
 */
export const ECB = {
  baseUrl: process.env.ECB_BASE_URL || 'https://data-api.ecb.europa.eu/service/data',
  metrics: {
    inflation: {
      flow: 'ICP',             // HICP
      keyTpl: (cc: string) => `M.${cc}.N.000000.4.ANR`, // YoY rate (example)
      unit: 'percent'
    },
    policy_rate: {
      flow: 'FM',              // Monetary policy rates (example)
      keyTpl: (_cc: string) => 'M.U2.EUR.4F.B.AMR.POLICYRATE', // placeholder
      unit: 'percent'
    }
  } as Record<MetricKey, any>
};
