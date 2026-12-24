import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { WALLE_FAQS } from '@/lib/faq-data'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { JsonLd } from '@/components/JsonLd'
import { Reveal } from '@/components/Reveal'

export const revalidate = 60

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
    <div className="bg-[#FAF8F5] min-h-screen">
      <JsonLd data={faqLd} />

      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0">
          <img
            src="https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d/orig-bg-174314084.webp"
            alt="Frequently Asked Questions"
            className="h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase">
            B2B Sourcing Guide
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-stone-300 sm:text-base">
            Clear answers on MOQ, OEM/ODM customization, sample evaluation, container loading, production lead times, and pre-shipment quality inspection.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16 space-y-12">
        {categories.map((cat) => (
          <Reveal key={cat}>
            <div>
              <h2 className="font-display text-xl font-bold text-stone-900 border-b border-stone-200 pb-3">
                {cat}
              </h2>
              <div className="mt-5 space-y-4">
                {WALLE_FAQS.filter((f) => f.category === cat).map((item) => (
                  <details
                    key={item.question}
                    open
                    className="group rounded-2xl border border-stone-200 bg-white p-5 open:shadow-sm"
                  >
                    <summary className="cursor-pointer list-none font-display text-base font-bold text-stone-900 flex items-center justify-between gap-4">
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
          </Reveal>
        ))}

        <div className="rounded-2xl bg-stone-950 p-8 text-white flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold">Still have a specific project question?</h2>
            <p className="mt-1 text-sm text-stone-300">
              Send us your target SKU or drawing and our engineers will respond within 24 business hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#8B2626] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6D1B1B] shrink-0"
          >
            Ask Our Team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
