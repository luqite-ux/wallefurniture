import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { WALLE_FAQS } from '@/lib/faq-data'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { JsonLd } from '@/components/JsonLd'
import { InnerPageBanner } from '@/components/InnerPageBanner'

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

      <InnerPageBanner title="FAQ" breadcrumbLabel="FAQ" />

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
