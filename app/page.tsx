import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getArticles, getCategories, getProducts } from '@/lib/site-data'
import { WALLE_FAQS } from '@/lib/faq-data'
import { COMPANY_NAME } from '@/lib/supabase'
import { HeroSlider } from '@/components/HeroSlider'
import { Reveal } from '@/components/Reveal'
import { InquiryForm } from '@/components/InquiryForm'

export const revalidate = 60

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

const SERVICE_STEPS = [
  { icon: `${R2_BASE}/orig-174314197.webp`, label: 'Customer Service Consultation' },
  { icon: `${R2_BASE}/orig-174314198.webp`, label: 'Provide Customer Needs' },
  { icon: `${R2_BASE}/orig-174314199.webp`, label: 'Actual Investigation' },
  { icon: `${R2_BASE}/orig-174314200.webp`, label: 'Sign A Cooperation Agreement' },
  { icon: `${R2_BASE}/orig-174314201.webp`, label: 'Manufacturing' },
  { icon: `${R2_BASE}/orig-174314202.webp`, label: 'Delivery Acceptance' },
  { icon: `${R2_BASE}/orig-174314203.webp`, label: 'After-Sales Service' },
]

const EQUIPMENT_STATS_ROW_1 = [
  { value: '3', label: 'Specialized Production Workshops' },
  { value: '3', label: 'Fully Automated Production Lines' },
  { value: '2', label: 'Customizable Flexible Production Lines' },
  { value: '70%', label: 'Automation Rate' },
]

const EQUIPMENT_STATS_ROW_2 = [
  { value: '1000', label: 'Monthly Production Capacity (units)' },
  { value: '400', label: 'Daily Production Capacity (units)' },
  { value: '2,000,000', label: 'Maximum Order Size (RMB)' },
  { value: '30', label: 'Standard Production Cycle (days)' },
]

const WHY_CHOOSE_US = [
  {
    num: '01',
    title: 'Adequate Production Capacity',
    desc: 'With a 6,000-square-meter factory, 3 fully automated production lines and 2 flexible production lines, an automation rate of 70%, a monthly production capacity of approximately 1,000 units, and the ability to handle single orders of up to 2 million RMB.',
  },
  {
    num: '02',
    title: 'Comprehensive Selection',
    desc: 'With a team of professional designers, we specialize in steel-and-wood computer desks, dining tables, coffee tables, storage cabinets, display racks, and pneumatic/electric smart height-adjustable desks, supporting OEM/ODM development.',
  },
  {
    num: '03',
    title: 'Strict Quality Control',
    desc: 'Certified under ISO 9001 International Quality Management System and BSCI, our dedicated pre-shipment inspection team executes three-stage QC to maintain consistent, reliable build quality across every container.',
  },
  {
    num: '04',
    title: 'Ready for Export',
    desc: 'Located in Changzhou Economic Development Zone just 110 km from Shanghai, we export to the United States, Canada, Europe, and Japan with deep expertise in international quality, safety, and environmental standards.',
  },
]

export default async function HomePage() {
  const [categories, products, articles] = await Promise.all([
    getCategories(),
    getProducts(),
    getArticles(),
  ])

  // 5 flagship products matching original Product Display
  const flagshipSlugs = [
    'wl-ct-001-steel-wood-computer-desk',
    'wl-cd-001-smart-electric-height-adjustable-desk',
    'wl-ht-001-hotel-guest-room-multi-function-desk',
    'wl-kd-001-kids-smart-study-desk',
    'wl-ec-001-smart-electric-adjustable-elderly-care-bed',
  ]
  const flagshipProducts = flagshipSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  const latestArticles = articles.slice(0, 5)
  const homeFaqs = WALLE_FAQS.slice(0, 5)

  return (
    <div className="bg-white text-stone-900">
      {/* 1. Full-bleed Hero Slider (1:1 original visual baseline) */}
      <HeroSlider />

      {/* 2. About Us Section (1:1 matching original left-photo right-copy + 2018 / 6000+ / 100+) */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-md shadow-sm">
                  <img
                    src={`${R2_BASE}/orig-174314265.webp`}
                    alt={`${COMPANY_NAME} Changzhou manufacturing facility`}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold tracking-wider text-[#8B2626] uppercase">
                  About Us
                </p>
                <h2 className="font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                  {COMPANY_NAME}
                </h2>
                <p className="text-sm leading-relaxed text-stone-600">
                  {COMPANY_NAME} was established in 2018 and is located in Changzhou, Jiangsu Province. Its primary markets include the United States, Canada, Europe, and Japan. We have a deep understanding of overseas buyers&rsquo; requirements for quality, safety, and environmental standards, and focus on the R&amp;D and manufacturing of steel-and-wood office furniture and high-end height-adjustable desks.
                </p>

                <div className="flex flex-wrap items-center gap-8 pt-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded bg-[#8B2626] px-7 py-3.5 text-xs font-semibold tracking-wider text-white uppercase shadow-md shadow-red-950/20 transition-colors hover:bg-[#6D1B1B]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                    VIEW MORE
                  </Link>
                  <div className="flex flex-wrap items-center gap-7 sm:gap-10">
                    <div>
                      <p className="font-display text-2xl font-bold text-stone-900">2018</p>
                      <p className="text-[11px] leading-tight text-stone-500">The company was<br />established in</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-stone-900">6000+</p>
                      <p className="text-[11px] leading-tight text-stone-500">Factory<br />Floor Area (m&sup2;)</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-stone-900">100+</p>
                      <p className="text-[11px] leading-tight text-stone-500">Experienced<br />Professional Staff</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Full-width Dark "Provide One-Stop Service" 7-Step Process Banner (1:1 matching original) */}
      <section className="relative overflow-hidden bg-stone-900 py-16 sm:py-20 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174314206.webp`}
            alt="One-Stop OEM/ODM Furniture Service Process"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/15" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest text-white drop-shadow">
              Service Process
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white drop-shadow sm:text-3xl">
              Provide One-Stop Service
            </h2>

            <div className="mt-10 grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-4 lg:grid-cols-7">
              {SERVICE_STEPS.map((step, idx) => (
                <div key={step.label} className="relative flex flex-col items-center">
                  <div className="flex h-22 w-22 items-center justify-center overflow-hidden rounded-full bg-white shadow-lg">
                    <img
                      src={step.icon}
                      alt={step.label}
                      className="h-20 w-20 object-contain"
                    />
                  </div>
                  {idx < SERVICE_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute -right-4 top-8 text-xl font-bold text-white"
                    >
                      &rarr;
                    </span>
                  )}
                  <p className="mt-4 max-w-[130px] text-xs font-semibold leading-snug text-white drop-shadow-xs">
                    {step.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SPECIALIZED PRODUCTION EQUIPMENT 8-Card Staggered Grid (1:1 matching original) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <h2 className="font-display text-xl font-bold tracking-wide text-stone-900 uppercase sm:text-2xl">
                SPECIALIZED PRODUCTION EQUIPMENT
              </h2>
              <p className="text-xs text-stone-500">
                Certified under the ISO 9001 International Quality Management System and BSCI
              </p>
            </div>

            {/* Row 1 (left-aligned 4 cards matching original staggered layout) */}
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
              {EQUIPMENT_STATS_ROW_1.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded border border-stone-100 bg-[#F5F5F5] p-5"
                >
                  <p className="font-display text-2xl font-bold text-stone-900">{stat.value}</p>
                  <p className="mt-2 text-xs leading-snug text-stone-600">{stat.label}</p>
                </div>
              ))}
              <div className="hidden lg:block" />
            </div>

            {/* Row 2 (right-offset 4 cards matching original staggered layout) */}
            <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-5">
              <div className="hidden lg:block" />
              {EQUIPMENT_STATS_ROW_2.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded border border-stone-100 bg-[#F5F5F5] p-5"
                >
                  <p className="font-display text-2xl font-bold text-stone-900">{stat.value}</p>
                  <p className="mt-2 text-xs leading-snug text-stone-600">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 text-right">
              <Link
                href="/factory"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#8B2626] uppercase hover:underline"
              >
                View Factory Photos &amp; Certifications <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Why Choose Us ? 01–04 Cards (1:1 matching original light-gray section) */}
      <section className="py-16 sm:py-20 bg-[#F6F6F6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold tracking-widest text-[#8B2626] uppercase">
                Corporate Advantages
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                Why Choose Us ?
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-stone-600 sm:text-sm">
                Our factory is equipped with automated production lines and offers a full lineup of steel-and-wood furniture. Certified under ISO 9001 and BSCI with strict quality control and extensive export experience.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_US.map((card) => (
                <div
                  key={card.num}
                  className="flex h-full flex-col rounded bg-white p-6 shadow-xs border border-stone-200/70"
                >
                  <span className="font-display text-3xl font-bold text-[#8B2626]">{card.num}</span>
                  <h3 className="mt-3 font-display text-sm font-bold tracking-wide text-stone-900 uppercase">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-stone-600">{card.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. | Product Display (1:1 matching original full-scale alternating showcase + 6 active non-empty categories) */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-3 border-b border-stone-200 pb-4 sm:flex-row sm:items-end">
              <h2 className="font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                <span className="text-[#8B2626] mr-2">|</span>Product Display
              </h2>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider text-[#8B2626] uppercase hover:underline"
              >
                View All {products.length} Products <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Original 5 flagship full-size borderless alternating rows */}
            <div className="mt-14 space-y-20">
              {flagshipProducts.map((product, idx) => {
                const reversed = idx % 2 === 1
                return (
                  <div
                    key={product.id}
                    className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                  >
                    <div
                      className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        className="block overflow-hidden rounded-xl bg-stone-50 shadow-xs"
                      >
                        <img
                          src={product.image_url || `${R2_BASE}/orig-174314025.webp`}
                          alt={product.name_en}
                          className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-103"
                        />
                      </Link>
                    </div>
                    <div
                      className={`lg:col-span-6 space-y-4 ${
                        reversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <p className="text-sm font-semibold text-stone-400">
                        {product.category || 'Steel-Wood Office Furniture'}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                        <Link
                          href={`/products/${product.slug}`}
                          className="hover:text-[#8B2626] transition-colors"
                        >
                          {product.name_en}
                        </Link>
                      </h3>
                      <div className="h-0.5 w-10 bg-[#8B2626]" />
                      <p className="text-sm leading-relaxed text-stone-600">
                        {product.description_en || product.overview_en}
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs text-stone-500">
                        <span>SKU: {product.model}</span>
                        <span>&middot;</span>
                        <span>MOQ: 50–100 pcs</span>
                        <span>&middot;</span>
                        <span>Lead Time: 30 Days</span>
                      </div>
                      <div className="pt-2">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center rounded bg-[#8B2626] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-md shadow-red-950/20 transition-colors hover:bg-[#6D1B1B]"
                        >
                          VIEW MORE &gt;
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Active 6 Non-Empty Categories Bar (eliminating the legacy 6 empty categories) */}
            <div className="mt-14">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg font-bold text-stone-900">
                  Full Catalog by Category ({categories.length} Active Lines)
                </h3>
                <Link
                  href="/products"
                  className="text-xs font-semibold text-[#8B2626] hover:underline"
                >
                  Browse All &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${encodeURIComponent(cat.slug)}`}
                    className="group flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition-all hover:border-[#8B2626]/50 hover:shadow-sm"
                  >
                    <div className="aspect-square w-full overflow-hidden bg-stone-50 p-2">
                      {cat.image_url ? (
                        <img
                          src={cat.image_url}
                          alt={cat.name_en}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : null}
                    </div>
                    <div className="border-t border-stone-100 p-2.5 text-center">
                      <span className="line-clamp-2 text-xs font-semibold text-stone-800 group-hover:text-[#8B2626]">
                        {cat.name_en}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. News and Information (1:1 matching original) */}
      {latestArticles.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#F6F6F6]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-end justify-between border-b border-stone-200 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#8B2626] uppercase">
                    NEWS
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-stone-900">
                    News and Information
                  </h2>
                </div>
                <Link
                  href="/news"
                  className="text-xs font-semibold tracking-wider text-[#8B2626] uppercase hover:underline"
                >
                  VIEW MORE &gt;
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                {latestArticles.slice(0, 3).map((article) => (
                  <article
                    key={article.id}
                    className="flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition-shadow hover:shadow-sm"
                  >
                    <Link
                      href={`/news/${article.slug}`}
                      className="block aspect-[16/10] w-full overflow-hidden bg-stone-100"
                    >
                      {article.featured_image ? (
                        <img
                          src={article.featured_image}
                          alt={article.title}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <time className="text-xs text-stone-400">
                        {(article.published_at || article.created_at || '').slice(0, 10)}
                      </time>
                      <h3 className="mt-2 line-clamp-2 font-display text-sm font-bold text-stone-900">
                        <Link href={`/news/${article.slug}`} className="hover:text-[#8B2626]">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-600">
                        {article.summary}
                      </p>
                      <Link
                        href={`/news/${article.slug}`}
                        className="mt-auto pt-4 inline-flex items-center text-xs font-semibold text-[#8B2626] hover:underline"
                      >
                        more &gt;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 8. FAQ ? Section (1:1 matching original) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between border-b border-stone-200 pb-4">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#8B2626] uppercase">
                  FAQ ?
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-stone-900">
                  Frequently Asked Questions
                </h2>
              </div>
              <Link
                href="/faq"
                className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider text-[#8B2626] uppercase hover:underline"
              >
                VIEW MORE <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 divide-y divide-stone-200 border-b border-stone-200">
              {homeFaqs.map((faq, idx) => (
                <details key={faq.question} open={idx === 0} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-bold text-stone-900 sm:text-base">
                    <span>{faq.question}</span>
                    <span className="text-lg font-normal text-[#8B2626] group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 pr-8 text-xs leading-relaxed text-stone-600 sm:text-sm">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. PLEASE FEEL FREE TO CONTACT US Banner + Direct B2B Inquiry */}
      <section className="relative overflow-hidden bg-stone-950 py-16 sm:py-20 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174314084.webp`}
            alt="Contact Changzhou Walle Smart Furniture Co., Ltd."
            className="h-full w-full object-cover object-left opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/70 to-black/85" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-bold tracking-widest text-red-400 uppercase">
                PLEASE FEEL FREE TO CONTACT US
              </p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Focusing on the R&amp;D and Manufacturing of Steel-and-Wood Office Furniture
              </h2>
              <p className="text-sm leading-relaxed text-stone-200">
                We&rsquo;re pleased to receive your inquiry and will reply with wholesale pricing, MOQ, and container loading estimates within 24 business hours.
              </p>
              <div className="pt-2">
                <Link
                  href="/factory"
                  className="inline-flex items-center gap-1.5 rounded bg-[#8B2626] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#6D1B1B]"
                >
                  Factory &amp; Certifications &gt;
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 text-stone-900 shadow-xl">
              <InquiryForm captchaScope="home-inquiry" compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
