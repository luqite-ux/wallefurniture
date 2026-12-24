import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Globe2, MapPin, Users, Factory } from 'lucide-react'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { Reveal } from '@/components/Reveal'

export const revalidate = 60

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export const metadata: Metadata = {
  title: 'About Changzhou Walle Smart Furniture Co., Ltd.',
  description:
    'Learn about Changzhou Walle Smart Furniture Co., Ltd., an ISO9001 & BSCI certified manufacturer of steel-wood office desks, standing desks, and modern furniture in Changzhou, China.',
  alternates: { canonical: `${SITE_URL}/about` },
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174326597.webp`}
            alt="About Changzhou Walle Smart Furniture Co., Ltd."
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase">Company Profile</p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            About {COMPANY_NAME}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-base">
            A dedicated OEM/ODM source manufacturer of steel-wood office furniture and smart ergonomic desks serving international brands and cross-border retailers across North America, Europe, and Japan.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-5 text-sm leading-relaxed text-stone-700 sm:text-base">
                <h2 className="font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                  Strategic Changzhou Manufacturing Base for Global Export
                </h2>
                <p>
                  {COMPANY_NAME} is located in Changzhou Economic Development Zone, Jiangsu Province—one of China&rsquo;s premier hubs for compact export furniture manufacturing. Situated just 110 km from both Shanghai and Nanjing, our facility provides fast, cost-efficient container consolidation and export logistics.
                </p>
                <p>
                  Spanning over 6,000 square meters with more than 100 skilled employees, an in-house R&amp;D design team, and a dedicated pre-shipment inspection team, we focus on steel-wood computer desks, electric height-adjustable standing desks, dining and coffee tables, hall trees, storage racks, and modern apartment furniture.
                </p>
                <p>
                  Guided by ISO9001 quality management and BSCI social compliance, we help global wholesalers, furniture importers, and e-commerce brands launch competitive, space-efficient furniture lines with consistent build quality.
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <img
                  src={`${R2_BASE}/factory-exterior.webp`}
                  alt="Changzhou Walle Smart Furniture factory exterior"
                  className="col-span-2 aspect-[16/9] w-full rounded-2xl border border-stone-200 object-cover"
                />
                <img
                  src={`${R2_BASE}/factory-showroom.webp`}
                  alt="Walle Smart Furniture sample showroom"
                  className="aspect-[4/3] w-full rounded-2xl border border-stone-200 object-cover"
                />
                <img
                  src={`${R2_BASE}/factory-packing-2.webp`}
                  alt="Export warehouse ready for container loading"
                  className="aspect-[4/3] w-full rounded-2xl border border-stone-200 object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-[#FAF8F5] border-y border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Factory,
                  title: 'Source Manufacturer',
                  desc: 'Direct factory pricing with 3 automated production lines and 2 custom OEM/ODM lines.',
                },
                {
                  icon: Users,
                  title: '100+ Skilled Team',
                  desc: 'In-house product engineers, CNC operators, powder-coating specialists, and QC inspectors.',
                },
                {
                  icon: Globe2,
                  title: 'Global Export Focus',
                  desc: 'Proven export experience serving buyers in the USA, Canada, Europe, and Japan.',
                },
                {
                  icon: MapPin,
                  title: '110 km to Shanghai',
                  desc: 'Convenient access to Shanghai and Changzhou ports for 20GP/40HQ container shipments.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-stone-200 bg-white p-6"
                >
                  <card.icon className="h-6 w-6 text-[#8B2626]" />
                  <h3 className="mt-4 font-display text-base font-bold text-stone-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600">{card.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="rounded-2xl bg-stone-950 p-8 text-white sm:p-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  Looking for a Reliable Steel-Wood Furniture OEM/ODM Partner?
                </h2>
                <p className="text-sm text-stone-300">
                  Review our full factory equipment gallery or contact our sales team for catalog sheets and sample arrangements.
                </p>
                <div className="flex flex-wrap gap-4 pt-2 text-xs text-stone-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-red-400" /> MOQ 50–100 pcs
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-red-400" /> 7-Day Standard Samples
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-red-400" /> 30-Day Bulk Lead Time
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/factory"
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-600 px-5 py-3 text-sm font-semibold text-white hover:bg-stone-800"
                >
                  Factory &amp; QC
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8B2626] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6D1B1B]"
                >
                  Contact Sales <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
