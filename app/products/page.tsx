import type { Metadata } from 'next'
import Link from 'next/link'
import { Search, ArrowRight } from 'lucide-react'
import { getCategories, getProducts } from '@/lib/site-data'
import { BRAND_NAME, SITE_URL } from '@/lib/supabase'
import { JsonLd } from '@/components/JsonLd'

export const revalidate = 60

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
    <div className="bg-[#FAF8F5] min-h-screen">
      <JsonLd data={breadcrumbLd} />

      <section className="relative overflow-hidden border-b border-stone-200 bg-stone-950 text-white">
        <div className="absolute inset-0">
          <img
            src="https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d/orig-bg-174314330.webp"
            alt="Walle Smart Furniture Product Catalog"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-18">
          <nav aria-label="Breadcrumb" className="text-xs text-stone-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-stone-200">Products</span>
            {activeCategory && (
              <>
                <span className="mx-2">/</span>
                <span className="text-red-300">{activeCategory.name_en}</span>
              </>
            )}
          </nav>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {activeCategory ? activeCategory.name_en : 'Steel-Wood & Smart Furniture Catalog'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-stone-300 sm:text-base">
            {activeCategory?.description ||
              `Explore export-ready OEM/ODM furniture models manufactured by ${BRAND_NAME}. Every listed category contains active, factory-producible models with MOQ, lead time, and flat-pack export packaging support.`}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        {/* Filter bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/products"
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                !activeCategorySlug
                  ? 'bg-[#8B2626] text-white'
                  : 'border border-stone-300 bg-white text-stone-700 hover:border-[#8B2626] hover:text-[#8B2626]'
              }`}
            >
              All ({allProducts.length})
            </Link>
            {categories.map((cat) => {
              const count = allProducts.filter((p) => p.category_slug === cat.slug).length
              if (count === 0) return null
              const isSelected = activeCategorySlug === cat.slug
              return (
                <Link
                  key={cat.id}
                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#8B2626] text-white'
                      : 'border border-stone-300 bg-white text-stone-700 hover:border-[#8B2626] hover:text-[#8B2626]'
                  }`}
                >
                  {cat.name_en} ({count})
                </Link>
              )
            })}
          </div>

          <form action="/products" method="get" className="relative w-full lg:w-72">
            {activeCategorySlug && (
              <input type="hidden" name="category" value={activeCategorySlug} />
            )}
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              name="q"
              defaultValue={params.q || ''}
              placeholder="Search SKU or product name..."
              className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B2626] focus:outline-none"
            />
          </form>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-stone-200 bg-white p-12 text-center">
            <p className="text-base font-semibold text-stone-900">
              No matching products found for &ldquo;{params.q}&rdquo;.
            </p>
            <p className="mt-2 text-sm text-stone-600">
              Try clearing the search filter or contact us for custom OEM/ODM development.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex items-center rounded-lg bg-[#8B2626] px-4 py-2 text-sm font-semibold text-white"
            >
              Reset Filters
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all hover:-translate-y-0.5 hover:border-[#8B2626]/40 hover:shadow-md"
              >
                <div className="aspect-square w-full overflow-hidden bg-stone-50">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name_en}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-medium text-[#8B2626]">
                      {product.category || 'Steel-Wood Furniture'}
                    </span>
                    {product.model && (
                      <span className="shrink-0 rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[11px] text-stone-700">
                        {product.model}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 line-clamp-2 font-display text-base font-bold text-stone-900 group-hover:text-[#8B2626]">
                    {product.name_en}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-600">
                    {product.overview_en || product.description_en}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-stone-100 text-xs font-semibold text-stone-700">
                    <span>OEM/ODM Ready</span>
                    <span className="inline-flex items-center gap-1 text-[#8B2626]">
                      Details <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
