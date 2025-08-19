import { I18nProvider } from '@/i18n/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { locales } from '@/i18n';
import ConsentBanner from '@/components/ConsentBanner';

export default function LocaleLayout({
  params, children
}: { params: { locale: string }, children: React.ReactNode }) {
  const lang = locales.includes(params.locale as any) ? params.locale : 'en';
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: 120_000, refetchOnWindowFocus: false } }
  });

  return (
    <html lang={lang}>
      <body>
        <I18nProvider lang={lang}>
          <QueryClientProvider client={client}>
            <div className="container mx-auto p-4">
              {children}
            </div>
            <ConsentBanner />
          </QueryClientProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
