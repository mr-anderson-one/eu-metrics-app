import { AdapterInput, CountryMetric } from '@/lib/types';

// Shared helpers to normalize SDMX/JSON-stat into CountryMetric
export function pointsFromKeyed(
  obj: Record<string, number | null>,
  dateKey = 'date'
): CountryMetric['values'] {
  return Object.entries(obj)
    .map(([d, v]) => ({ date: d, value: v as number | null }))
    .sort((a,b) => a.date.localeCompare(b.date));
}

export function ensureCountryMetric(
  partial: Partial<CountryMetric>
): CountryMetric {
  if (!partial.countryCode || !partial.metric || !partial.values) {
    throw new Error('Invalid CountryMetric normalization');
  }
  return partial as CountryMetric;
}

export const normalizeDate = (s: string) => s;

// Adapter contract type guard (compile-time by TS) + small runtime assert
export function validateInput(a: AdapterInput) {
  if (!a.countryCode || !a.metric) throw new Error('Missing countryCode/metric');
}
