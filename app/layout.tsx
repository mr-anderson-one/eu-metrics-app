import './globals.css';

export const metadata = { title: 'EU Metrics' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body className="min-h-screen bg-gray-50 antialiased">{children}</body>
    </html>
  );
}
