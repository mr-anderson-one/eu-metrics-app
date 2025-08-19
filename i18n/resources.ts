export const resources = {
  en: {
    common: {
      title: 'EU Metrics',
      pickCountry: 'Pick a country',
      random: 'Random Country',
      consentText: 'We use only essential cookies for this demo.',
      acceptAll: 'Accept all',
      acceptNecessary: 'Only necessary',
      metrics: 'Metrics',
    },
    metrics: {
      gdp: 'GDP',
      inflation: 'Inflation',
      policy_rate: 'Policy Rate',
      unemployment: 'Unemployment'
    }
  },
  de: {
    common: {
      title: 'EU-Kennzahlen',
      pickCountry: 'Land wählen',
      random: 'Zufallsland',
      consentText: 'Wir verwenden nur notwendige Cookies für diese Demo.',
      acceptAll: 'Alle akzeptieren',
      acceptNecessary: 'Nur notwendige',
      metrics: 'Kennzahlen',
    },
    metrics: {
      gdp: 'BIP',
      inflation: 'Inflation',
      policy_rate: 'Leitzins',
      unemployment: 'Arbeitslosenquote'
    }
  },
  fr: {
    common: {
      title: 'Indicateurs UE',
      pickCountry: 'Choisir un pays',
      random: 'Pays aléatoire',
      consentText: 'Nous utilisons uniquement des cookies essentiels pour cette démo.',
      acceptAll: 'Tout accepter',
      acceptNecessary: 'Nécessaires uniquement',
      metrics: 'Indicateurs',
    },
    metrics: {
      gdp: 'PIB',
      inflation: 'Inflation',
      policy_rate: 'Taux directeur',
      unemployment: 'Chômage'
    }
  }
} as const;
