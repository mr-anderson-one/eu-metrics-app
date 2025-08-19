/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { instrumentationHook: false },
  i18n: {
    locales: ['en','de','fr'],
    defaultLocale: 'en'
  },
  output: 'standalone' // for smaller runtime image
};
module.exports = nextConfig;
