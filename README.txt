# EU Metrics App (Next.js + TS + Tailwind + TanStack Query + Recharts)

Mehrsprachige (DE/EN/FR) App, die EU-Kennzahlen aus Eurostat, EZB und OECD via Server-Proxy abruft. Containerisiert & k3s-ready.

## Setup

```bash
git clone <repo>
cd eu-metrics-app
cp .env.example .env
npm ci
npm run dev
# http://localhost:3000/en
