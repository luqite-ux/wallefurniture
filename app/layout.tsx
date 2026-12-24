import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { FloatingSocialDock } from '@/components/FloatingSocialDock'
import { TrackingScripts } from '@/components/TrackingScripts'
import { JsonLd } from '@/components/JsonLd'
import { getCategories, getTenantSettings } from '@/lib/site-data'
import { BRAND_NAME, COMPANY_NAME, SITE_URL, TENANT_ID } from '@/lib/supabase'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#8B2626',
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getTenantSettings()
  const iconUrl = settings.favicon_url || settings.logo_url || '/favicon.ico'
  const rawTitle = (settings.seo_title || '').trim()
  const safeTitle =
    rawTitle && rawTitle.length <= 64
      ? rawTitle
      : 'Walle Smart Furniture | Steel-Wood & Standing Desk Factory'
  const rawDesc = (settings.seo_description || '').trim()
  const safeDesc =
    rawDesc && rawDesc.length <= 155
      ? rawDesc
      : 'ISO9001 & BSCI certified Changzhou manufacturer of steel-wood computer desks, electric standing desks, hall trees, and OEM/ODM export furniture.'

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: safeTitle,
      template: '%s | Walle',
    },
    description: safeDesc,
    keywords: settings.seo_keywords,
    icons: {
      icon: iconUrl,
      shortcut: iconUrl,
      apple: iconUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: SITE_URL,
      siteName: BRAND_NAME,
      title: safeTitle,
      description: safeDesc,
      images: settings.logo_url ? [{ url: settings.logo_url, alt: BRAND_NAME }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: safeTitle,
      description: safeDesc,
    },
    alternates: {
      canonical: SITE_URL,
    },
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [settings, categories] = await Promise.all([getTenantSettings(), getCategories()])

  const organizationLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_NAME,
    alternateName: BRAND_NAME,
    url: SITE_URL,
    logo: settings.logo_url || undefined,
    email: settings.contact_email,
    telephone: settings.contact_phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 188-2, Yanzhuang Bridge, Xinnan Village Committee, Yaoguan Town, Wujin District',
      addressLocality: 'Changzhou',
      addressRegion: 'Jiangsu',
      addressCountry: 'CN',
    },
    sameAs: Object.values(settings.social_links || {}).filter((u) =>
      typeof u === 'string' && /^https?:\/\//i.test(u)
    ),
  }

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-stone-900">
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        <Header settings={settings} categories={categories} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} categories={categories} />
        <FloatingSocialDock socialLinks={settings.social_links} />
        <TrackingScripts
          tenantId={TENANT_ID}
          ga4Id={settings.google_analytics_id}
          gtmId={settings.google_tag_manager_id}
          secondaryGtmId={settings.secondary_gtm_id}
          metaPixelId={settings.meta_pixel_id}
        />
      </body>
    </html>
  )
}
