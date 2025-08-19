export type MetricKey = 'gdp' | 'inflation' | 'policy_rate' | 'unemployment';

export type CountryMetricPoint = {
  date: string;        // ISO (YYYY-MM or YYYY)
  value: number | null;
};

export type CountryMetric = {
  countryCode: string; // ISO-2 (e.g., "DE")
  metric: MetricKey;
  unit: string;        // e.g., "percent", "index", "EUR"
  source: 'eurostat' | 'ecb' | 'oecd';
  values: CountryMetricPoint[];
  updatedAt?: string;  // ISO timestamp (from upstream if available)
};

export type AdapterInput = {
  countryCode: string;
  metric: MetricKey;
  // optional timeframe hints
  startPeriod?: string; // "2010" | "2010-01" | ...
  endPeriod?: string;
};

export type AdapterFn = (args: AdapterInput) => Promise<CountryMetric>;
