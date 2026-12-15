'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import type { CategoryRecord, TenantSettings } from '@/lib/site-data'
import { BRAND_NAME, COMPANY_NAME } from '@/lib/supabase'
import { trackContactClick } from '@/lib/analytics'
import { SocialBrandIcon, getSocialMeta } from './SocialIcons'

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
    <footer className="border-t border-stone-800 bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand summary */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              {settings.logo_url ? (
                <img
                  src={settings.logo_url}
                  alt={`${BRAND_NAME} Logo`}
                  className="h-11 w-11 rounded-full bg-white p-0.5 object-contain"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B2626] text-sm font-bold text-white">
                  W
                </div>
              )}
              <div>
                <span className="block font-display text-base font-bold text-white">
                  WALLE SMART FURNITURE
                </span>
                <span className="block text-xs text-stone-400">
                  OEM / ODM Steel-Wood Factory
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-stone-400">
              {COMPANY_NAME} manufactures export-grade steel-wood office desks, smart height-adjustable desks, hall trees, shelves, and modern home furniture for global B2B buyers.
            </p>
            {socialEntries.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {socialEntries.map(([platform, url]) => {
                  const meta = getSocialMeta(platform)
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContactClick('social', platform)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs font-medium text-stone-300 transition-colors hover:border-[#8B2626] hover:text-white"
                    >
                      <SocialBrandIcon platform={platform} className="h-3.5 w-3.5 text-red-400" />
                      {meta.label}
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          {/* Product categories (only non-empty categories) */}
          <div>
            <h2 className="text-sm font-semibold tracking-wider text-white uppercase">
              Product Lines
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat.slug)}`}
                    className="text-stone-400 transition-colors hover:text-white"
                  >
                    {cat.name_en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="text-sm font-semibold tracking-wider text-white uppercase">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/factory" className="text-stone-400 transition-colors hover:text-white">
                  Factory &amp; Certifications
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-stone-400 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-stone-400 transition-colors hover:text-white">
                  Buyer FAQ
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-stone-400 transition-colors hover:text-white">
                  Industry News
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-stone-400 transition-colors hover:text-white">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h2 className="text-sm font-semibold tracking-wider text-white uppercase">
              Factory Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <a
                  href={`mailto:${settings.contact_email}`}
                  onClick={() => trackContactClick('email', settings.contact_email)}
                  className="transition-colors hover:text-white break-all"
                >
                  {settings.contact_email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <a
                  href={`tel:${settings.contact_phone.replace(/\s+/g, '')}`}
                  onClick={() => trackContactClick('phone', settings.contact_phone)}
                  className="transition-colors hover:text-white"
                >
                  {settings.contact_phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span className="leading-relaxed">{settings.contact_address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-800/80 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>
            &copy; {year} {COMPANY_NAME} All rights reserved.
          </p>
          <p>ISO9001 &amp; BSCI Certified Steel-Wood Furniture Manufacturer</p>
        </div>
      </div>
    </footer>
  )
}
