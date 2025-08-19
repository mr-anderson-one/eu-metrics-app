import { MetricKey } from '@/lib/types';

export const SOURCE_ORDER: Record<MetricKey, ('ecb'|'eurostat'|'oecd')[]> = {
  // prefer the institution that "owns" the metric
  inflation: ['ecb', 'eurostat', 'oecd'],
  policy_rate: ['ecb', 'oecd', 'eurostat'],
  unemployment: ['eurostat', 'oecd', 'ecb'],
  gdp: ['oecd', 'eurostat', 'ecb'],
};
