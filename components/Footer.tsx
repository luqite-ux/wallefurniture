'use client'

import Link from 'next/link'
import type { CategoryRecord, TenantSettings } from '@/lib/site-data'
import { BRAND_NAME, COMPANY_NAME } from '@/lib/supabase'
import { trackContactClick } from '@/lib/analytics'
import { SocialBrandIcon, getSocialMeta } from './SocialIcons'

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export function Footer({
  settings,
  categories,
}: {
  settings: TenantSettings
  categories: CategoryRecord[]
}) {
  const year = new Date().getFullYear()
  const socialEntries = Object.entries(settings.social_links || {}).filter(
    ([, url]) => typeof url === 'string' && /^https?:\/\//i.test(url.trim())
  )

  return (
    <footer className="border-t border-stone-200 bg-white text-stone-700">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* ABOUT US (4 cols, matching original white footer) */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-xs font-bold tracking-wider text-stone-900 uppercase">
              ABOUT US
            </h2>
            <div className="h-px w-8 bg-stone-300" />
            <p className="text-xs leading-relaxed text-stone-600">
              {COMPANY_NAME} was established in 2018 and is located in Changzhou, Jiangsu Province. As a professional manufacturer of steel-and-wood office furniture, our core product line includes steel-and-wood computer desks, dining tables, coffee tables, storage cabinets, display racks, and pneumatic/electric smart height-adjustable desks.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <Link href="/" aria-label={`${BRAND_NAME} Home`}>
                <img
                  src={`${R2_BASE}/orig-logo-red-trim.webp`}
                  alt={`${BRAND_NAME} Logo`}
                  className="h-14 w-14 object-contain"
                />
              </Link>
              {socialEntries.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {socialEntries.map(([platform, url]) => {
                    const meta = getSocialMeta(platform)
                    return (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackContactClick('social', platform)}
                        aria-label={meta.label}
                        title={meta.label}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 bg-stone-50 text-stone-700 transition-colors hover:border-[#8B2626] hover:bg-[#8B2626] hover:text-white"
                      >
                        <SocialBrandIcon platform={platform} className="h-3.5 w-3.5" />
                      </a>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {/* QUICK LINKS (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-bold tracking-wider text-stone-900 uppercase">
              QUICK LINKS
            </h2>
            <div className="h-px w-8 bg-stone-300" />
            <ul className="space-y-2.5 text-xs font-medium text-stone-700">
              <li>
                <Link href="/" className="hover:text-[#8B2626]">
                  HOME
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#8B2626]">
                  ABOUT US
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#8B2626]">
                  PRODUCT
                </Link>
              </li>
              <li>
                <Link href="/factory" className="hover:text-[#8B2626]">
                  FACTORY &amp; QC
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-[#8B2626]">
                  NEWS
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#8B2626]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#8B2626]">
                  CONTACT
                </Link>
              </li>
            </ul>
          </div>

          {/* CORE PRODUCT (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold tracking-wider text-stone-900 uppercase">
              CORE PRODUCT
            </h2>
            <div className="h-px w-8 bg-stone-300" />
            <ul className="space-y-2 text-xs text-stone-600">
              <li>
                <Link href="/products" className="font-semibold text-stone-800 hover:text-[#8B2626]">
                  PRODUCT CENTER
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat.slug)}`}
                    className="hover:text-[#8B2626]"
                  >
                    {cat.name_en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFORMATION (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold tracking-wider text-stone-900 uppercase">
              CONTACT INFORMATION
            </h2>
            <div className="h-px w-8 bg-stone-300" />
            <div className="space-y-3 text-xs text-stone-600">
              <p className="font-display text-base font-bold text-stone-900">
                <a
                  href={`tel:${settings.contact_phone.replace(/\s+/g, '')}`}
                  onClick={() => trackContactClick('phone', settings.contact_phone)}
                  className="hover:text-[#8B2626]"
                >
                  {settings.contact_phone}
                </a>
              </p>
              <div>
                <span className="block font-semibold text-stone-800">Email:</span>
                <a
                  href={`mailto:${settings.contact_email}`}
                  onClick={() => trackContactClick('email', settings.contact_email)}
                  className="hover:text-[#8B2626] break-all"
                >
                  {settings.contact_email}
                </a>
              </div>
              <div>
                <span className="block font-semibold text-stone-800">Address:</span>
                <p className="leading-relaxed">{settings.contact_address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Black copyright bar matching original */}
      <div className="bg-black py-4 text-center text-xs text-stone-300">
        <div className="mx-auto max-w-7xl px-4">
          copyright &copy; {year} {COMPANY_NAME} All rights reserved.
        </div>
      </div>
    </footer>
  )
}
