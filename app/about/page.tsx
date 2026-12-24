import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { Reveal } from '@/components/Reveal'

export const revalidate = 60

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

const EQUIPMENT_ROW_1 = [
  { value: '3', label: 'Specialized Production Workshops' },
  { value: '3', label: 'Fully Automated Production Lines' },
  { value: '2', label: 'Customizable Flexible Production Lines' },
  { value: '70%', label: 'Automation Rate' },
]

const EQUIPMENT_ROW_2 = [
  { value: '1000', label: 'Monthly Production Capacity (units)' },
  { value: '400', label: 'Daily Production Capacity (units)' },
  { value: '2,000,000', label: 'Maximum Order Size (RMB)' },
  { value: '30', label: 'Standard Production Cycle (days)' },
]

export const metadata: Metadata = {
  title: 'About Changzhou Walle Smart Furniture Co., Ltd.',
  description:
    'Learn about Changzhou Walle Smart Furniture Co., Ltd., an ISO9001 & BSCI certified manufacturer of steel-wood office desks, standing desks, and modern furniture in Changzhou, China.',
  alternates: { canonical: `${SITE_URL}/about` },
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Top Banner */}
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174326597.webp`}
            alt={`About ${COMPANY_NAME}`}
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
            <span className="text-white">ABOUT US</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            ABOUT US
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-200">
            {COMPANY_NAME} — OEM/ODM source manufacturer of steel-and-wood office furniture and smart height-adjustable desks in Changzhou, China.
          </p>
        </div>
      </section>

      {/* Company Overview matching original ABOUT US page */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <img
                  src={`${R2_BASE}/orig-174314265.webp`}
                  alt={`${COMPANY_NAME} factory exterior`}
                  className="aspect-[16/10] w-full rounded-lg object-cover shadow-sm"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold tracking-wider text-[#8B2626] uppercase">
                  About Us
                </p>
                <h2 className="font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                  {COMPANY_NAME}
                </h2>
                <p className="text-sm leading-relaxed text-stone-600">
                  {COMPANY_NAME} was established in 2018 and is located in Changzhou, Jiangsu Province. The factory covers an area of over 6,000 square meters and is equipped with advanced production lines and large-scale manufacturing capabilities. The company currently employs more than 100 people and boasts an experienced design and R&amp;D team.
                </p>
                <p className="text-sm leading-relaxed text-stone-600">
                  As a professional manufacturer of steel-and-wood office furniture, our core products include steel-and-wood computer desks, dining tables, coffee tables, storage cabinets, display racks, and pneumatic/electric smart height-adjustable desks. Our primary markets include the United States, Canada, Europe, and Japan.
                </p>
                <div className="flex flex-wrap gap-10 pt-3">
                  <div>
                    <p className="font-display text-3xl font-bold text-stone-900">2018</p>
                    <p className="text-xs text-stone-500">The company was established in</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-stone-900">6000+</p>
                    <p className="text-xs text-stone-500">Factory Floor Area (m&sup2;)</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-stone-900">100+</p>
                    <p className="text-xs text-stone-500">Experienced Professional Staff</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SPECIALIZED PRODUCTION EQUIPMENT 8-Card Matrix (matching original ABOUT US page) */}
      <section className="py-16 sm:py-20 bg-[#F6F6F6]">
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
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
              {EQUIPMENT_ROW_1.map((stat) => (
                <div key={stat.label} className="rounded bg-white p-5 border border-stone-200/70">
                  <p className="font-display text-2xl font-bold text-stone-900">{stat.value}</p>
                  <p className="mt-2 text-xs text-stone-600">{stat.label}</p>
                </div>
              ))}
              <div className="hidden lg:block" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-5">
              <div className="hidden lg:block" />
              {EQUIPMENT_ROW_2.map((stat) => (
                <div key={stat.label} className="rounded bg-white p-5 border border-stone-200/70">
                  <p className="font-display text-2xl font-bold text-stone-900">{stat.value}</p>
                  <p className="mt-2 text-xs text-stone-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Factory Photos Preview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-stone-900">
              Manufacturing &amp; Export Facilities
            </h2>
            <Link
              href="/factory"
              className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-[#8B2626] uppercase hover:underline"
            >
              Full Factory &amp; QC Tour <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { src: `${R2_BASE}/factory-cnc.webp`, label: 'CNC Cutting Workshop' },
              { src: `${R2_BASE}/factory-edgebanding.webp`, label: 'Edge Banding Line' },
              { src: `${R2_BASE}/factory-parts-warehouse.webp`, label: 'Components Warehouse' },
              { src: `${R2_BASE}/factory-packing-1.webp`, label: 'Export Packing & Loading' },
            ].map((item) => (
              <div key={item.label} className="overflow-hidden rounded-lg border border-stone-200">
                <img src={item.src} alt={item.label} className="aspect-[4/3] w-full object-cover" />
                <p className="p-3 text-center text-xs font-semibold text-stone-800">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
