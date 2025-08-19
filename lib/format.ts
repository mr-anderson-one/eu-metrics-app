export const nf = (locale: string, opts?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(locale, { maximumFractionDigits: 2, ...opts });

export const df = (locale: string, opts?: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short', ...opts });
