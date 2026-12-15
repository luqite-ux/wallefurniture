/** @type {import('next').NextConfig} */
const adminOrigin = (process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com')
  .trim()
  .replace(/[\r\n]/g, '')
  .replace(/\/+$/, '')

// Legacy wallefurniture.com 301 redirect map (39 sitemap URLs + uppercase paths)
const legacyProductRedirects = [
  { source: '/productinfo/1605010.html', destination: '/products/wl-ct-001-steel-wood-computer-desk', permanent: true },
  { source: '/productinfo/1605009.html', destination: '/products/wl-cd-001-smart-electric-height-adjustable-desk', permanent: true },
  { source: '/productinfo/1605006.html', destination: '/products/wl-ht-001-hotel-guest-room-multi-function-desk', permanent: true },
  { source: '/productinfo/1605004.html', destination: '/products/wl-kd-001-kids-smart-study-desk', permanent: true },
  { source: '/productinfo/1605003.html', destination: '/products/wl-ec-001-smart-electric-adjustable-elderly-care-bed', permanent: true },
  { source: '/productinfo/:path*', destination: '/products', permanent: true },
]

const legacyNewsIds = [
  '1143140', '1143139', '1143137', '1143136', '1143135', '1143134', '1143133', '1143132',
  '1143131', '1143130', '1143129', '1143128', '1143127', '1143126', '1143125', '1143124',
  '1143123', '1143122', '1143121', '1143120', '1143119', '1143118', '1143117', '1143116',
  '1143115', '1143113', '1143112',
]

const legacyNewsRedirects = [
  ...legacyNewsIds.map((id) => ({
    source: `/newsinfo/${id}.html`,
    destination: `/news/legacy-${id}`,
    permanent: true,
  })),
  { source: '/newsinfo/:path*', destination: '/news', permanent: true },
]

const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '*.r2.dev' },
      { protocol: 'https', hostname: '*.globle-trade.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/HOME', destination: '/', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      { source: '/PRODUCT', destination: '/products', permanent: true },
      { source: '/product', destination: '/products', permanent: true },
      { source: '/ABOUTUS', destination: '/about', permanent: true },
      { source: '/aboutus', destination: '/about', permanent: true },
      { source: '/FAQ', destination: '/faq', permanent: true },
      { source: '/NEW', destination: '/news', permanent: true },
      { source: '/new', destination: '/news', permanent: true },
      { source: '/NEWS', destination: '/news', permanent: true },
      { source: '/CONTACT', destination: '/contact', permanent: true },
      ...legacyProductRedirects,
      ...legacyNewsRedirects,
    ]
  },
  async rewrites() {
    if (!/^https?:\/\//i.test(adminOrigin)) return { afterFiles: [] }
    return {
      afterFiles: [
        { source: '/change-password', destination: `${adminOrigin}/change-password` },
        { source: '/admin', destination: `${adminOrigin}/admin` },
        { source: '/admin/:path*', destination: `${adminOrigin}/admin/:path*` },
        { source: '/api/admin/:path*', destination: `${adminOrigin}/api/admin/:path*` },
        { source: '/api/content/:path*', destination: `${adminOrigin}/api/content/:path*` },
        { source: '/api/translate', destination: `${adminOrigin}/api/translate` },
        { source: '/api/translate/:path*', destination: `${adminOrigin}/api/translate/:path*` },
        { source: '/api/seo/:path*', destination: `${adminOrigin}/api/seo/:path*` },
        { source: '/api/upload/:path*', destination: `${adminOrigin}/api/upload/:path*` },
        { source: '/api/public/:path*', destination: `${adminOrigin}/api/public/:path*` },
      ],
    }
  },
}

export default nextConfig
