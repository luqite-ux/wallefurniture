import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  CheckCircle2,
  ClipboardCheck,
  Container,
  Package,
  ShieldCheck,
  Truck,
  ArrowLeft,
} from 'lucide-react'
import { getProductBySlug, getProducts } from '@/lib/site-data'
import { BRAND_NAME, COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { JsonLd } from '@/components/JsonLd'
import { InquiryForm } from '@/components/InquiryForm'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Product Not Found' }

  const desc =
    (product.overview_en || product.description_en || '').slice(0, 155) ||
    `${product.name_en} (${product.model || 'OEM/ODM'}) manufactured by ${COMPANY_NAME}.`

  const baseTitle = `${product.name_en}${product.model ? ` (${product.model})` : ''}`
  const safeTitle = baseTitle.length <= 54 ? baseTitle : product.name_en.slice(0, 54).trim()

  return {
    title: safeTitle,
    description: desc,
    alternates: { canonical: `${SITE_URL}/products/${product.slug}` },
    openGraph: {
      title: `${safeTitle} | Walle`,
      description: desc,
      url: `${SITE_URL}/products/${product.slug}`,
      images: product.image_url ? [{ url: product.image_url, alt: product.name_en }] : [],
    },
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const allProducts = await getProducts()
  const related = allProducts
    .filter((p) => p.id !== product.id && p.category_slug === product.category_slug)
    .slice(0, 4)

  const extra = product.extra_data || {}
  const moq = String(extra.moq || '50–100 pcs (negotiable for mixed containers)')
  const leadTime = String(extra.lead_time || '30 days bulk / 7 days standard sample')
  const containerLoading = String(
    extra.container_loading || 'Flat-pack KD export carton — exact 20GP/40HQ loading confirmed on quote'
  )
  const samplePolicy = String(
    extra.sample_policy || 'Paid sample available (fee credited toward confirmed bulk order)'
  )
  const certification = String(
    product.standard || extra.certifications || 'ISO9001 Factory QC, BSCI Compliant, E0/E1 Panel Options'
  )

  const rawSpecs = (extra.specifications && typeof extra.specifications === 'object'
    ? (extra.specifications as Record<string, unknown>)
    : {})
  const specProperties = Object.entries(rawSpecs)
    .filter(([, val]) => val !== null && val !== undefined && String(val).trim() !== '')
    .map(([name, val]) => ({
      '@type': 'PropertyValue',
      name,
      value: String(val),
    }))

  const additionalProperty = [
    ...specProperties,
    { '@type': 'PropertyValue', name: 'MOQ', value: moq },
    { '@type': 'PropertyValue', name: 'Lead Time', value: leadTime },
    { '@type': 'PropertyValue', name: 'Certifications', value: certification },
    { '@type': 'PropertyValue', name: 'Container Loading', value: containerLoading },
  ]

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name_en,
    sku: product.model || product.slug,
    mpn: product.model || product.slug,
    image: product.image_url ? [product.image_url] : undefined,
    description: product.description_en || product.overview_en || product.name_en,
    category: product.category || 'Steel-Wood Furniture',
    brand: {
      '@type': 'Brand',
      name: BRAND_NAME,
    },
    manufacturer: {
      '@type': 'Organization',
      name: COMPANY_NAME,
    },
    additionalProperty,
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name_en,
        item: `${SITE_URL}/products/${product.slug}`,
      },
    ],
  }

  return (
    <div className="bg-white">
      <JsonLd data={productLd} />
      <JsonLd data={breadcrumbLd} />

      {/* Breadcrumb bar */}
      <div className="border-b border-stone-200 bg-[#FAF8F5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 text-xs text-stone-600 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5">
            <Link href="/" className="hover:text-[#8B2626]">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#8B2626]">
              Products
            </Link>
            {product.category_slug && (
              <>
                <span>/</span>
                <Link
                  href={`/products?category=${encodeURIComponent(product.category_slug)}`}
                  className="hover:text-[#8B2626]"
                >
                  {product.category}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="font-medium text-stone-900">{product.model || product.name_en}</span>
          </nav>
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center gap-1 font-medium text-[#8B2626] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Catalog
          </Link>
        </div>
      </div>

      {/* Main product overview */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Product image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-6">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name_en}
                  className="aspect-square w-full object-contain"
                />
              ) : null}
            </div>
          </div>

          {/* Product B2B decision block */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-red-50 px-3 py-1 font-semibold text-[#8B2626]">
                  {product.category || 'Steel-Wood Furniture'}
                </span>
                {product.model && (
                  <span className="rounded-full bg-stone-100 px-3 py-1 font-mono font-semibold text-stone-700">
                    SKU: {product.model}
                  </span>
                )}
              </div>
              <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                {product.name_en}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                {product.description_en || product.overview_en}
              </p>
            </div>

            {/* Dedicated B2B Procurement Parameters Card */}
            <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5 space-y-3.5">
              <h2 className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
                B2B Procurement Information
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-xl bg-white p-3 border border-stone-200/70">
                  <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase text-stone-500">
                      MOQ
                    </span>
                    <span className="text-xs font-medium text-stone-900">{moq}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-white p-3 border border-stone-200/70">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase text-stone-500">
                      Production Lead Time
                    </span>
                    <span className="text-xs font-medium text-stone-900">{leadTime}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-white p-3 border border-stone-200/70">
                  <Container className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase text-stone-500">
                      Container Loading (20GP / 40HQ)
                    </span>
                    <span className="text-xs font-medium text-stone-900">{containerLoading}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-white p-3 border border-stone-200/70">
                  <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase text-stone-500">
                      Sample Policy
                    </span>
                    <span className="text-xs font-medium text-stone-900">{samplePolicy}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-white p-3 border border-stone-200/70">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase text-stone-500">
                    Quality &amp; Compliance
                  </span>
                  <span className="text-xs font-medium text-stone-900">{certification}</span>
                </div>
              </div>
            </div>

            {product.features.length > 0 && (
              <div>
                <h2 className="font-display text-base font-bold text-stone-900">Key Features</h2>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-stone-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#product-inquiry"
                className="inline-flex items-center justify-center rounded-lg bg-[#8B2626] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#6D1B1B]"
              >
                Request Quote for This Model
              </a>
              <Link
                href="/factory"
                className="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 hover:bg-stone-50"
              >
                View Factory &amp; QC Standards
              </Link>
            </div>
          </div>
        </div>

        {/* Technical Specifications Table */}
        {product.specs.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-xl font-bold text-stone-900">
              Technical Specifications
            </h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-stone-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-stone-200">
                  {product.specs.map((row) => (
                    <tr key={row.label} className="odd:bg-[#FAF8F5] even:bg-white">
                      <th className="w-1/3 px-5 py-3.5 font-semibold text-stone-800">
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 text-stone-700">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Product-specific Inquiry Section */}
        <div
          id="product-inquiry"
          className="mt-14 rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 sm:p-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
              Direct Factory Quote
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900">
              Inquire About {product.name_en}
            </h2>
            <p className="mt-1.5 text-sm text-stone-600">
              Get tiered FOB/CIF pricing, exact 20GP/40HQ loading numbers, and OEM customization options.
            </p>
          </div>
          <div className="mt-6 rounded-xl border border-stone-200 bg-white p-6">
            <InquiryForm
              captchaScope="product-detail"
              defaultProduct={product.name_en}
              defaultModel={product.model || ''}
            />
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-xl font-bold text-stone-900">
              Related Products in {product.category}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white hover:border-[#8B2626]/40 hover:shadow-md"
                >
                  <div className="aspect-square w-full overflow-hidden bg-stone-50">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.name_en}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[11px] text-stone-500">{item.model}</span>
                    <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold text-stone-900 group-hover:text-[#8B2626]">
                      {item.name_en}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
