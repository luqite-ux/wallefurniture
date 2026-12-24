import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { getTenantSettings } from '@/lib/site-data'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { InquiryForm } from '@/components/InquiryForm'
import { SocialBrandIcon, getSocialMeta } from '@/components/SocialIcons'

export const revalidate = 60

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export const metadata: Metadata = {
  title: 'Contact Changzhou Walle Smart Furniture Co., Ltd.',
  description: `Request factory-direct B2B quotations, OEM/ODM samples, and container loading estimates from ${COMPANY_NAME}.`,
  alternates: { canonical: `${SITE_URL}/contact` },
}

export default async function ContactPage() {
  const settings = await getTenantSettings()
  const socialEntries = Object.entries(settings.social_links || {}).filter(
    ([, url]) => typeof url === 'string' && /^https?:\/\//i.test(url.trim())
  )

  return (
    <div className="bg-white min-h-screen">
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174314084.webp`}
            alt={`Contact ${COMPANY_NAME}`}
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
            <span className="text-white">CONTACT</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            CONTACT
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-stone-200">
            Connect directly with {COMPANY_NAME} for wholesale price lists, OEM/ODM drawings, sample requests, and 20GP/40HQ container loading plans.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-stone-200 bg-[#FAFAFA] p-7 space-y-5">
              <h2 className="font-display text-lg font-bold text-stone-900">{COMPANY_NAME}</h2>
              <div className="space-y-4 text-sm text-stone-600">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-xs font-semibold uppercase text-stone-500">Email</span>
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="font-medium text-stone-900 hover:text-[#8B2626]"
                    >
                      {settings.contact_email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-xs font-semibold uppercase text-stone-500">Phone</span>
                    <a
                      href={`tel:${settings.contact_phone.replace(/\s+/g, '')}`}
                      className="font-medium text-stone-900 hover:text-[#8B2626]"
                    >
                      {settings.contact_phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-xs font-semibold uppercase text-stone-500">Address</span>
                    <p className="leading-relaxed text-stone-800">{settings.contact_address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-xs font-semibold uppercase text-stone-500">Response Time</span>
                    <p className="text-stone-800">Within 24 business hours (Mon – Sat, GMT+8)</p>
                  </div>
                </div>
              </div>

              {socialEntries.length > 0 && (
                <div className="border-t border-stone-200 pt-4">
                  <span className="block text-xs font-semibold uppercase text-stone-500">
                    Official Social Channels
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {socialEntries.map(([platform, url]) => {
                      const meta = getSocialMeta(platform)
                      return (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 hover:border-[#8B2626] hover:text-[#8B2626]"
                        >
                          <SocialBrandIcon platform={platform} className="h-3.5 w-3.5 text-[#8B2626]" />
                          {meta.label}
                        </a>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="font-display text-xl font-bold text-stone-900">Quick Message</h2>
            <p className="mt-1.5 text-sm text-stone-600">
              Please include your target models, estimated order volume, and destination port for the fastest quotation.
            </p>
            <div className="mt-6">
              <InquiryForm captchaScope="contact-page" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
