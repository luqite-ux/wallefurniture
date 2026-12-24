import type { Metadata } from 'next'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { getCategories, getProducts } from '@/lib/site-data'
import { BRAND_NAME, SITE_URL } from '@/lib/supabase'
import { JsonLd } from '@/components/JsonLd'

export const revalidate = 60

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export const metadata: Metadata = {
  title: 'Steel-Wood & Smart Furniture Product Catalog',
  description:
    'Browse factory-direct steel-wood computer desks, electric height-adjustable standing desks, hall trees, storage shelves, coffee tables, and vanity tables from Changzhou Walle Smart Furniture Co., Ltd.',
  alternates: { canonical: `${SITE_URL}/products` },
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>
}) {
  const params = await searchParams
  const activeCategorySlug = (params.category || '').trim()
  const query = (params.q || '').trim().toLowerCase()

  const [categories, allProducts] = await Promise.all([getCategories(), getProducts()])

  const activeCategory = categories.find((c) => c.slug === activeCategorySlug) || null
  const filtered = allProducts.filter((p) => {
    if (activeCategorySlug && p.category_slug !== activeCategorySlug) return false
    if (query) {
      const hay = `${p.name_en} ${p.model || ''} ${p.category || ''} ${p.description_en || ''}`.toLowerCase()
      return hay.includes(query)
    }
    return true
  })

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
    ],
  }

  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={breadcrumbLd} />

      {/* Top Banner matching original inner page */}
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174314330.webp`}
            alt="Walle Smart Furniture Product Catalog"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-22">
          <nav aria-label="Breadcrumb" className="text-xs font-medium tracking-wider text-stone-300 uppercase">
            <Link href="/" className="hover:text-white">
              HOME
            </Link>
            <span className="mx-2">&gt;</span>
            <span className="text-white">PRODUCT</span>
            {activeCategory && (
              <>
                <span className="mx-2">&gt;</span>
                <span className="text-red-300">{activeCategory.name_en}</span>
              </>
            )}
          </nav>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {activeCategory ? activeCategory.name_en : 'PRODUCT'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-200">
            We specialize in the design, manufacture, and sale of steel-and-wood office furniture. Every category listed below contains active, factory-direct models from {BRAND_NAME}.
          </p>
        </div>
      </section>

      {/* Main Content: 1:1 matching original white background + left black-header PRODUCT CENTER sidebar + right 3-col centered cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Heading & Search Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-stone-400">Product</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              {activeCategory ? activeCategory.name_en : 'Main Product Category'}
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-stone-600">
              Our core product line includes steel-and-wood computer desks, electric height-adjustable desks, hall trees, storage shelves, coffee tables, and modern vanity tables.
            </p>
          </div>
          <form action="/products" method="get" className="relative w-full lg:w-72 shrink-0">
            {activeCategorySlug && (
              <input type="hidden" name="category" value={activeCategorySlug} />
            )}
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              name="q"
              defaultValue={params.q || ''}
              placeholder="Search SKU or product..."
              className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B2626] focus:outline-none"
            />
          </form>
        </div>

        {/* Left Sidebar + Right 3-Column Product Grid */}
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* Left PRODUCT CENTER Sidebar (1:1 matching original black header + white list) */}
          <aside className="w-full lg:w-64 shrink-0 overflow-hidden rounded-lg border border-stone-200 bg-white shadow-xs">
            <div className="bg-black px-5 py-4 text-sm font-bold tracking-wider text-white uppercase">
              PRODUCT CENTER
            </div>
            <nav aria-label="Product Categories" className="divide-y divide-stone-100">
              <Link
                href="/products"
                className={`flex items-center justify-between px-5 py-3.5 text-sm transition-colors ${
                  !activeCategorySlug
                    ? 'bg-red-50/70 font-bold text-[#8B2626]'
                    : 'text-stone-700 hover:bg-stone-50 hover:text-[#8B2626]'
                }`}
              >
                <span>All Products</span>
                <span className="text-xs text-stone-400">{allProducts.length}</span>
              </Link>
              {categories.map((cat) => {
                const count = allProducts.filter((p) => p.category_slug === cat.slug).length
                if (count === 0) return null
                const isSelected = activeCategorySlug === cat.slug
                return (
                  <Link
                    key={cat.id}
                    href={`/products?category=${encodeURIComponent(cat.slug)}`}
                    className={`flex items-center justify-between gap-2 px-5 py-3.5 text-sm transition-colors ${
                      isSelected
                        ? 'bg-red-50/70 font-bold text-[#8B2626]'
                        : 'text-stone-700 hover:bg-stone-50 hover:text-[#8B2626]'
                    }`}
                  >
                    <span className="truncate">{cat.name_en}</span>
                    <span className="shrink-0 text-xs text-stone-400">{count}</span>
                  </Link>
                )
              })}
            </nav>
          </aside>

          {/* Right 3-Column Centered Product Cards (1:1 matching original) */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-12 text-center">
                <p className="text-base font-semibold text-stone-900">
                  No matching products found for &ldquo;{params.q}&rdquo;.
                </p>
                <Link
                  href="/products"
                  className="mt-4 inline-flex items-center rounded bg-[#8B2626] px-5 py-2 text-xs font-semibold text-white uppercase"
                >
                  Reset Filters
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone-100 bg-[#FAFAFA] transition-all hover:border-stone-300 hover:shadow-md"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-t-xl bg-white">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name_en}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col items-center p-4 text-center">
                      <h3 className="line-clamp-2 font-display text-sm font-bold text-stone-900 group-hover:text-[#8B2626]">
                        {product.name_en}
                      </h3>
                      {product.model && (
                        <p className="mt-1 font-mono text-xs text-stone-400">{product.model}</p>
                      )}
                      <p className="mt-1.5 line-clamp-1 text-xs text-stone-500">
                        MOQ: 50–100 pcs &middot; Lead Time: 30 Days
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
