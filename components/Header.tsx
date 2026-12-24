'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import type { CategoryRecord, TenantSettings } from '@/lib/site-data'
import { BRAND_NAME } from '@/lib/supabase'

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

const NAV_LINKS = [
  { href: '/', label: 'HOME' },
  { href: '/about', label: 'ABOUT US' },
  { href: '/products', label: 'PRODUCT', hasDropdown: true },
  { href: '/factory', label: 'FACTORY & QC' },
  { href: '/news', label: 'NEWS' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'CONTACT' },
]

export function Header({
  settings,
  categories,
}: {
  settings: TenantSettings
  categories: CategoryRecord[]
}) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const transparentMode = isHome && !scrolled && !mobileOpen

  return (
    <header
      className={`${
        isHome ? 'fixed' : 'sticky'
      } top-0 left-0 right-0 z-50 transition-all duration-300 ${
        transparentMode
          ? 'bg-gradient-to-b from-black/55 to-transparent text-white'
          : 'border-b border-stone-200 bg-white/95 text-stone-900 shadow-xs backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo matching original site */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2626]"
          aria-label={`${BRAND_NAME} Home`}
        >
          <img
            src={
              transparentMode
                ? `${R2_BASE}/orig-174314124.webp`
                : settings.logo_url || `${R2_BASE}/orig-174314122.webp`
            }
            alt={`${BRAND_NAME} Logo`}
            className="h-11 w-11 object-contain shrink-0"
          />
          <span
            className={`hidden text-sm font-bold tracking-wider uppercase sm:inline ${
              transparentMode ? 'text-white' : 'text-stone-900'
            }`}
          >
            WALLE
          </span>
        </Link>

        {/* Centered Desktop Navigation (1:1 matching original uppercase nav bar) */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`)

            const linkClass = transparentMode
              ? active
                ? 'text-white border-b-2 border-[#8B2626]'
                : 'text-white/90 hover:text-white'
              : active
                ? 'text-[#8B2626] border-b-2 border-[#8B2626]'
                : 'text-stone-700 hover:text-[#8B2626]'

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
                    className={`inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold tracking-wider transition-colors ${linkClass}`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                  </Link>
                  {catOpen && (
                    <div className="absolute left-0 top-full pt-2 w-64">
                      <div className="rounded-lg border border-stone-200 bg-white p-2 text-stone-800 shadow-xl">
                        <Link
                          href="/products"
                          onClick={() => setCatOpen(false)}
                          className="block rounded px-3 py-2 text-xs font-bold uppercase tracking-wide text-stone-900 hover:bg-stone-50 hover:text-[#8B2626]"
                        >
                          All Products
                        </Link>
                        <div className="my-1 border-t border-stone-100" />
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/products?category=${encodeURIComponent(cat.slug)}`}
                            onClick={() => setCatOpen(false)}
                            className="block rounded px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 hover:text-[#8B2626]"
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
                className={`px-4 py-2 text-xs font-semibold tracking-wider transition-colors ${linkClass}`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Right Quote CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center rounded bg-[#8B2626] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#6D1B1B]"
          >
            Inquiry
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`inline-flex items-center justify-center rounded border p-2 lg:hidden ${
              transparentMode
                ? 'border-white/40 text-white hover:bg-white/10'
                : 'border-stone-300 text-stone-800 hover:bg-stone-50'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 text-stone-900 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded px-3 py-2.5 text-sm font-semibold tracking-wide ${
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
                <p className="px-2 pb-1 text-[11px] font-semibold tracking-wider text-stone-400 uppercase">
                  Categories
                </p>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${encodeURIComponent(cat.slug)}`}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded px-2 py-1.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-[#8B2626]"
                  >
                    {cat.name_en}
                  </Link>
                ))}
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
