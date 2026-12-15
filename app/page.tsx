import Link from 'next/link'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  Globe2,
  Layers,
  Package,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { getArticles, getCategories, getProducts, getTenantSettings } from '@/lib/site-data'
import { WALLE_FAQS } from '@/lib/faq-data'
import { Reveal } from '@/components/Reveal'
import { InquiryForm } from '@/components/InquiryForm'

export const revalidate = 60

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export default async function HomePage() {
  const [settings, categories, products, articles] = await Promise.all([
    getTenantSettings(),
    getCategories(),
    getProducts(),
    getArticles(),
  ])

  const featuredProducts = products.slice(0, 8)
  const latestArticles = articles.slice(0, 3)
  const previewFaqs = WALLE_FAQS.slice(0, 6)

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/factory-showroom.webp`}
            alt="Changzhou Walle Smart Furniture Co., Ltd. Showroom and Steel-Wood Furniture"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/90 to-stone-950/60" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-950/50 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-red-200 uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-red-400" />
              ISO9001 &amp; BSCI Certified OEM/ODM Factory
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Factory-Direct Steel-Wood &amp; Smart Furniture Manufacturer
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg">
              Changzhou Walle Smart Furniture Co., Ltd. designs and manufactures export-grade electric standing desks, steel-wood computer desks, hall trees, shelves, and flat-pack home furniture for global importers, wholesalers, and e-commerce brands.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#8B2626] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-950/40 transition-colors hover:bg-[#6D1B1B]"
              >
                Explore Product Catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-stone-600 bg-stone-900/70 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-stone-400 hover:bg-stone-800"
              >
                Request B2B Quotation
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-800/80 sm:grid-cols-4">
              <div>
                <p className="font-display text-2xl font-bold text-white">6,000+ m&sup2;</p>
                <p className="text-xs text-stone-400">Manufacturing Facility</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">5 Lines</p>
                <p className="text-xs text-stone-400">3 Auto + 2 Flexible</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">50–100 pcs</p>
                <p className="text-xs text-stone-400">Standard SKU MOQ</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">30 Days</p>
                <p className="text-xs text-stone-400">Bulk Order Lead Time</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/80 shadow-2xl">
              <img
                src={`${R2_BASE}/prod-wl-cd-001.webp`}
                alt="Smart Electric Height-Adjustable Desk manufactured by Walle Smart Furniture"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="grid grid-cols-3 divide-x divide-stone-800 border-t border-stone-800 bg-stone-900/95 text-center text-xs">
                <div className="p-3">
                  <span className="block font-semibold text-white">110 km</span>
                  <span className="text-stone-400">to Shanghai Port</span>
                </div>
                <div className="p-3">
                  <span className="block font-semibold text-white">100+ Staff</span>
                  <span className="text-stone-400">R&amp;D &amp; QC Team</span>
                </div>
                <div className="p-3">
                  <span className="block font-semibold text-white">US/EU/JP</span>
                  <span className="text-stone-400">Export Markets</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Categories (Zero Empty Categories) */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
                  Active Product Lines
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  Explore Our Steel-Wood Furniture Categories
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B2626] hover:text-[#6D1B1B]"
              >
                View All {products.length} Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all hover:-translate-y-0.5 hover:border-[#8B2626]/40 hover:shadow-lg"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
                    {cat.image_url ? (
                      <img
                        src={cat.image_url}
                        alt={cat.name_en}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-stone-900 group-hover:text-[#8B2626]">
                      {cat.name_en}
                    </h3>
                    {cat.description && (
                      <p className="mt-1.5 line-clamp-2 text-sm text-stone-600">
                        {cat.description}
                      </p>
                    )}
                    <span className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-semibold tracking-wide text-[#8B2626] uppercase">
                      Browse Category <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
                  Export Best Sellers
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  Featured OEM / ODM Furniture Models
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B2626] hover:text-[#6D1B1B]"
              >
                Full Catalog <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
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
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                      <span className="truncate font-medium text-[#8B2626]">
                        {product.category || 'Steel-Wood Furniture'}
                      </span>
                      {product.model && (
                        <span className="shrink-0 rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[11px] text-stone-700">
                          {product.model}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 line-clamp-2 font-display text-base font-bold text-stone-900 group-hover:text-[#8B2626]">
                      {product.name_en}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-600">
                      {product.overview_en || product.description_en}
                    </p>
                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-stone-100 text-xs font-semibold text-stone-800">
                      <span>MOQ: 50–100 pcs</span>
                      <span className="text-[#8B2626] group-hover:translate-x-0.5 transition-transform">
                        Specs &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Factory Manufacturing Strength (Replacing Legacy Empty Video Slot) */}
      <section className="py-16 sm:py-20 bg-stone-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-bold tracking-widest text-red-400 uppercase">
                  Changzhou Manufacturing Base
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Automated Production &amp; Strict Three-Stage Quality Control
                </h2>
                <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
                  Located in Changzhou Economic Development Zone—just 110 km from Shanghai and Nanjing—our 6,000+ sqm factory integrates CNC laser cutting, intelligent bending, automated powder coating, and precision edge banding with 70% PLC-controlled automation.
                </p>
                <ul className="space-y-3 text-sm text-stone-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <span>3 workshops, 3 automated production lines &amp; 2 flexible OEM/ODM lines</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <span>ISO9001 quality management system &amp; BSCI social compliance</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <span>IQC raw material check, IPQC line audit &amp; 100% pre-shipment inspection</span>
                  </li>
                </ul>
                <div className="pt-2">
                  <Link
                    href="/factory"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#8B2626] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6D1B1B]"
                  >
                    Tour Our Factory &amp; Certifications
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-xl border border-stone-800">
                  <img
                    src={`${R2_BASE}/factory-cnc.webp`}
                    alt="CNC panel cutting workshop at Changzhou Walle Smart Furniture"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-stone-800">
                  <img
                    src={`${R2_BASE}/factory-edgebanding.webp`}
                    alt="Automated edge banding production line"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-stone-800">
                  <img
                    src={`${R2_BASE}/factory-parts-warehouse.webp`}
                    alt="Hardware and steel frame components warehouse"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-stone-800">
                  <img
                    src={`${R2_BASE}/factory-packing-1.webp`}
                    alt="Flat-pack export cartons ready for container loading"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. B2B Procurement Decision Standards */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
                Built for B2B Buyers
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                Transparent Procurement Terms for Importers &amp; Wholesalers
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Package,
                  title: 'Flexible MOQ',
                  metric: '50–100 pcs / SKU',
                  desc: 'Accessible minimum order quantities for standard models, with mixed-container support for trial shipments.',
                },
                {
                  icon: Truck,
                  title: 'Reliable Lead Time',
                  metric: '30 Days Bulk / 7 Days Sample',
                  desc: 'Over 95% on-time delivery rate with weekly photo updates from cutting to container loading.',
                },
                {
                  icon: Layers,
                  title: 'Flat-Pack Export KD',
                  metric: '20GP & 40HQ Optimized',
                  desc: 'Engineered knock-down packaging with drop-test options tailored for e-commerce and retail distribution.',
                },
                {
                  icon: ClipboardCheck,
                  title: 'Sample & QC Ready',
                  metric: 'Refundable Sample Fee',
                  desc: 'Paid pre-production samples credited toward bulk orders; SGS / BV / Intertek inspection welcomed.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B2626]/10 text-[#8B2626]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#8B2626]">{item.metric}</p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Buyer FAQ Preview */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
                  Procurement FAQ
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  Common Questions from Overseas Buyers
                </h2>
              </div>
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B2626] hover:text-[#6D1B1B]"
              >
                View All {WALLE_FAQS.length} Questions <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {previewFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-stone-200 bg-white p-6"
                >
                  <span className="text-[11px] font-semibold tracking-wider text-[#8B2626] uppercase">
                    {faq.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-stone-900">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Latest Industry News (Equal-height cards) */}
      {latestArticles.length > 0 && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
                    Knowledge &amp; Insights
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                    Latest Steel-Wood Furniture Insights
                  </h2>
                </div>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B2626] hover:text-[#6D1B1B]"
                >
                  All Articles <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {latestArticles.map((article) => (
                  <article
                    key={article.id}
                    className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-shadow hover:shadow-md"
                  >
                    <Link href={`/news/${article.slug}`} className="aspect-[16/10] w-full overflow-hidden bg-stone-100 block">
                      {article.featured_image ? (
                        <img
                          src={article.featured_image}
                          alt={article.title}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <time className="text-xs text-stone-500">
                        {(article.published_at || article.created_at || '').slice(0, 10)}
                      </time>
                      <h3 className="mt-2 line-clamp-2 font-display text-base font-bold text-stone-900">
                        <Link href={`/news/${article.slug}`} className="hover:text-[#8B2626]">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm text-stone-600">
                        {article.summary}
                      </p>
                      <Link
                        href={`/news/${article.slug}`}
                        className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#8B2626] uppercase"
                      >
                        Read Article <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 8. Direct B2B Inquiry Section */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5] border-t border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
                  Start Your Order
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  Request Factory Pricing, Catalog &amp; Container Loading Plan
                </h2>
                <p className="text-sm leading-relaxed text-stone-600">
                  Share your target product models, order quantity, or OEM/ODM specifications. Our export sales engineers respond within 24 business hours.
                </p>
                <div className="space-y-3 rounded-2xl border border-stone-200 bg-white p-5 text-sm">
                  <div className="flex items-center gap-3">
                    <Building2 className="h-4 w-4 text-[#8B2626] shrink-0" />
                    <span className="font-medium text-stone-900">{settings.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Factory className="h-4 w-4 text-[#8B2626] shrink-0" />
                    <span className="text-stone-600">{settings.contact_address_short}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe2 className="h-4 w-4 text-[#8B2626] shrink-0" />
                    <span className="text-stone-600">{settings.contact_email}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm">
                <InquiryForm captchaScope="home-inquiry" compact />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
