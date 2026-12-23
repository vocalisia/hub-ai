/** @type {import('next').NextConfig} */
const createNextIntlPlugin = require('next-intl/plugin')

const withNextIntl = createNextIntlPlugin('./i18n.ts')

const nextConfig = {
  outputFileTracingRoot: __dirname,
  serverExternalPackages: ['sharp'],
  // Next streams metadata into <body> on dynamic pages; Google ignores a canonical
  // found there. Matching every user agent keeps title and canonical in <head>.
  htmlLimitedBots: /.*/,
  experimental: {
    // Tree-shake large packages â€” emits per-export chunks so unused
    // framer-motion features are dropped from each route bundle
    optimizePackageImports: ['framer-motion', 'lucide-react']
  },
  images: {
    domains: [
      'ai-due.com',
      'aiautomationsaas.com',
      'iapmesuisse.ch'
    ],
    formats: ['image/avif', 'image/webp']
  },
  async headers() {
    return [
      {
        source: '/_next/static/(.*)',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
        ]
      },
      {
        source: '/api/(.*)',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' }
        ]
      },
      {
        source: '/:locale/blog/:slug*',
        headers: [
          { key: 'Cache-Control', value: 'no-store' }
        ]
      }
    ]
  }
}

module.exports = withNextIntl(nextConfig)
