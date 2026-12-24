import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { WALLE_FAQS } from '@/lib/faq-data'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { JsonLd } from '@/components/JsonLd'

export const revalidate = 60

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export const metadata: Metadata = {
  title: 'Buyer FAQ — MOQ, OEM/ODM, Samples, Lead Time & Export QC',
  description: `Frequently asked questions for B2B furniture buyers sourcing steel-wood desks, standing desks, and shelves from ${COMPANY_NAME}.`,
  alternates: { canonical: `${SITE_URL}/faq` },
}

export default function FaqPage() {
  const categories = [...new Set(WALLE_FAQS.map((item) => item.category))]

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: WALLE_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={faqLd} />

      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174314084.webp`}
            alt="Frequently Asked Questions"
            className="h-full w-full object-cover object-left"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-22">
          <nav aria-label="Breadcrumb" className="text-xs font-medium tracking-wider text-stone-300 uppercase">
            <Link href="/" className="hover:text-white">
              HOME
            </Link>
            <span className="mx-2">&gt;</span>
            <span className="text-white">FAQ</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-stone-200">
            Clear answers on MOQ, OEM/ODM customization, samples, container loading, production lead times, and pre-shipment QC.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        {categories.map((cat) => (
          <div key={cat}>
            <h2 className="font-display text-xl font-bold text-stone-900 border-b border-stone-200 pb-3">
              {cat}
            </h2>
            <div className="mt-5 space-y-3">
              {WALLE_FAQS.filter((f) => f.category === cat).map((item) => (
                <details
                  key={item.question}
                  open
                  className="group rounded bg-[#F5F5F5] px-6 py-4 transition-colors"
                >
                  <summary className="cursor-pointer list-none font-display text-sm font-bold text-stone-900 sm:text-base flex items-center justify-between gap-4">
                    <span>{item.question}</span>
                    <span className="text-[#8B2626] text-lg font-normal shrink-0 group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}

        <div className="rounded-xl bg-stone-950 p-8 text-white flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold">Still have a specific project question?</h2>
            <p className="mt-1 text-sm text-stone-300">
              Send us your target SKU or drawing and our engineers will respond within 24 business hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded bg-[#8B2626] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#6D1B1B] shrink-0"
          >
            Ask Our Team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
