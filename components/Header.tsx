'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, ChevronDown, Mail, ArrowRight } from 'lucide-react'
import type { CategoryRecord, TenantSettings } from '@/lib/site-data'
import { BRAND_NAME } from '@/lib/supabase'
import { trackContactClick } from '@/lib/analytics'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products', hasDropdown: true },
  { href: '/factory', label: 'Factory & QC' },
  { href: '/about', label: 'About Us' },
  { href: '/faq', label: 'FAQ' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
]

export function Header({
  settings,
  categories,
}: {
  settings: TenantSettings
  categories: CategoryRecord[]
}) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/95 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="hidden border-b border-stone-100 bg-stone-900 text-xs text-stone-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <p className="truncate">
            OEM/ODM Steel-Wood &amp; Smart Furniture Manufacturer &middot; ISO9001 &amp; BSCI Certified &middot; Changzhou, China
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={`mailto:${settings.contact_email}`}
              onClick={() => trackContactClick('email', settings.contact_email)}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-red-400" />
              {settings.contact_email}
            </a>
            <span className="text-stone-600">|</span>
            <a
              href={`tel:${settings.contact_phone.replace(/\s+/g, '')}`}
              onClick={() => trackContactClick('phone', settings.contact_phone)}
              className="transition-colors hover:text-white"
            >
              {settings.contact_phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2626] rounded"
          aria-label={`${BRAND_NAME} Home`}
        >
          {settings.logo_url ? (
            <img
              src={settings.logo_url}
              alt={`${BRAND_NAME} Logo`}
              className="h-11 w-11 object-contain shrink-0"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B2626] text-sm font-bold text-white shrink-0">
              W
            </div>
          )}
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-stone-900 sm:text-lg">
              WALLE
            </span>
            <span className="block text-[11px] font-medium tracking-wider text-stone-500 uppercase">
              Smart Furniture
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`)

            if (item.hasDropdown && categories.length > 0) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setCatOpen(true)}
                  onMouseLeave={() => setCatOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'text-[#8B2626] bg-red-50/70'
                        : 'text-stone-700 hover:text-[#8B2626] hover:bg-stone-50'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                  </Link>
                  {catOpen && (
                    <div className="absolute left-0 top-full pt-1.5 w-68">
                      <div className="rounded-xl border border-stone-200 bg-white p-2 shadow-xl shadow-stone-900/10">
                        <Link
                          href="/products"
                          onClick={() => setCatOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm font-semibold text-stone-900 hover:bg-stone-50 hover:text-[#8B2626]"
                        >
                          All Products
                        </Link>
                        <div className="my-1 border-t border-stone-100" />
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/products?category=${encodeURIComponent(cat.slug)}`}
                            onClick={() => setCatOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-stone-700 hover:bg-stone-50 hover:text-[#8B2626]"
                          >
                            {cat.name_en}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#8B2626] bg-red-50/70'
                    : 'text-stone-700 hover:text-[#8B2626] hover:bg-stone-50'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop CTA & Mobile menu button */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#8B2626] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#6D1B1B]"
          >
            Request Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-stone-200 p-2 text-stone-700 hover:bg-stone-50 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-base font-medium ${
                  pathname === item.href
                    ? 'bg-red-50 text-[#8B2626]'
                    : 'text-stone-800 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
            {categories.length > 0 && (
              <div className="mt-2 border-t border-stone-100 pt-2 pl-3">
                <p className="px-2 pb-1 text-xs font-semibold tracking-wider text-stone-400 uppercase">
                  Product Categories
                </p>
                <div className="grid grid-cols-1 gap-1">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/products?category=${encodeURIComponent(cat.slug)}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md px-2 py-1.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-[#8B2626]"
                    >
                      {cat.name_en}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#8B2626] px-4 py-3 text-sm font-semibold text-white"
            >
              Request OEM/ODM Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
