import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Factory,
  Layers,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { Reveal } from '@/components/Reveal'
import { InquiryForm } from '@/components/InquiryForm'

export const revalidate = 60

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export const metadata: Metadata = {
  title: 'Factory Strength, Production Lines & Quality Certifications',
  description:
    'Explore Changzhou Walle Smart Furniture Co., Ltd. manufacturing facility: 6,000+ sqm plant, 5 production lines, CNC equipment, three-stage QC, ISO9001 & BSCI certifications.',
  alternates: { canonical: `${SITE_URL}/factory` },
}

export default function FactoryPage() {
  const gallery = [
    {
      src: `${R2_BASE}/factory-exterior.webp`,
      title: 'Changzhou Manufacturing Facility',
      desc: '6,000+ sqm factory located in Changzhou Economic Development Zone, 110 km from Shanghai.',
    },
    {
      src: `${R2_BASE}/factory-cnc.webp`,
      title: 'CNC Panel Cutting Workshop',
      desc: 'Precision computer-controlled cutting for E0/E1 MDF and MFC tabletops.',
    },
    {
      src: `${R2_BASE}/factory-edgebanding.webp`,
      title: 'Automated Edge Banding Line',
      desc: 'Clean, moisture-resistant edge finishing built for long-term export durability.',
    },
    {
      src: `${R2_BASE}/factory-parts-warehouse.webp`,
      title: 'Hardware & Components Inventory',
      desc: 'Organized inventory for steel frames, motors, fasteners, and OEM packaging kits.',
    },
    {
      src: `${R2_BASE}/factory-packing-1.webp`,
      title: 'Export Flat-Pack Cartons',
      desc: 'Knock-down packaging engineered to maximize 20GP and 40HQ container utilization.',
    },
    {
      src: `${R2_BASE}/factory-showroom.webp`,
      title: 'Sample & Product Showroom',
      desc: 'Dedicated display area for visiting international buyers and OEM sample reviews.',
    },
  ]

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174326598.webp`}
            alt="Changzhou Walle Smart Furniture Factory & Quality Control"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase">
            Verified OEM/ODM Manufacturer
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Factory Strength, Equipment &amp; Quality Certifications
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-base">
            {COMPANY_NAME} operates a 6,000+ sqm integrated steel-wood furniture plant in Changzhou, Jiangsu, backed by 100+ skilled employees, 5 production lines, and strict ISO9001 &amp; BSCI quality standards.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { value: '6,000+ m²', label: 'Production Area' },
              { value: '3 Auto + 2 Flex', label: 'Production Lines (70% PLC)' },
              { value: '400 pcs/day', label: 'Daily Production Capacity' },
              { value: '95%+', label: 'On-Time Delivery Rate' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-stone-800 bg-stone-900/70 p-4"
              >
                <p className="font-display text-xl font-bold text-white sm:text-2xl">{stat.value}</p>
                <p className="mt-1 text-xs text-stone-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment & Production Lines */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
                Inside Our Workshops
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                Real Factory Photos &amp; Production Infrastructure
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base font-bold text-stone-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-stone-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Three-Stage QC Workflow */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#8B2626] uppercase">
                Quality Assurance
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
                Three-Stage Pre-Shipment Quality Control
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  step: '01',
                  icon: Layers,
                  title: 'Incoming Material Inspection (IQC)',
                  points: [
                    'Cold-rolled steel tube wall thickness & weldability check',
                    'E0/E1 eco-grade board moisture & formaldehyde verification',
                    'Motor noise (<=45dB) & control box voltage testing (110V–240V)',
                  ],
                },
                {
                  step: '02',
                  icon: Cog,
                  title: 'In-Process Line Audit (IPQC)',
                  points: [
                    'CNC laser cutting & bending dimensional tolerance checks',
                    'Electrostatic powder coating adhesion & salt-spray finish inspection',
                    'Trial assembly verification for hole alignment and hardware fit',
                  ],
                },
                {
                  step: '03',
                  icon: ClipboardCheck,
                  title: 'Final Pre-Shipment QC (FQC)',
                  points: [
                    'Load-bearing, stability, and surface finish inspection per batch',
                    'Carton labeling, manual, and hardware pack completeness check',
                    'Full support for SGS, BV, Intertek, or buyer-appointed audits',
                  ],
                },
              ].map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B2626] text-white">
                      <stage.icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-3xl font-extrabold text-stone-200">
                      {stage.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-stone-900">
                    {stage.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-stone-600">
                    {stage.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Certifications & Compliance */}
      <section className="py-16 sm:py-20 bg-stone-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-bold tracking-widest text-red-400 uppercase">
                  Certifications &amp; Compliance
                </p>
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  Built to Meet North American, European &amp; Japanese Market Standards
                </h2>
                <p className="text-sm leading-relaxed text-stone-300">
                  Official certificate copies, factory audit profiles, and product-specific test reports are provided upon buyer verification.
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
                  <ShieldCheck className="h-8 w-8 text-red-400" />
                  <h3 className="mt-3 font-display text-lg font-bold">ISO 9001 Certified</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-400">
                    International Quality Management System governing raw material sourcing, production control, and pre-shipment inspection.
                  </p>
                </div>
                <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
                  <Award className="h-8 w-8 text-red-400" />
                  <h3 className="mt-3 font-display text-lg font-bold">BSCI Social Compliance</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-400">
                    Responsible manufacturing and ethical workplace compliance supporting major European and North American retail supply chains.
                  </p>
                </div>
                <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6 sm:col-span-2">
                  <Factory className="h-7 w-7 text-red-400" />
                  <h3 className="mt-2 font-display text-base font-bold">
                    Material &amp; Structural Test Documentation
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-400">
                    E0/E1 low-formaldehyde panel compliance, static/dynamic load capacity reports, and third-party inspection readiness available on request.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Book Factory Audit / Request Certificate Package */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              Request Factory Audit Profile or Certificate Copies
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Schedule a live video factory tour or request our full ISO9001 / BSCI compliance package.
            </p>
          </div>
          <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm">
            <InquiryForm
              captchaScope="factory-audit"
              defaultProduct="Factory Audit & Certification Package"
              compact
            />
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B2626] hover:underline"
            >
              Browse All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
