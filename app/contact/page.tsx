import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { getTenantSettings } from '@/lib/site-data'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { InquiryForm } from '@/components/InquiryForm'
import { SocialBrandIcon, getSocialMeta } from '@/components/SocialIcons'

export const revalidate = 60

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
    <div className="bg-[#FAF8F5] min-h-screen">
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0">
          <img
            src="https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d/orig-bg-174314084.webp"
            alt="Contact Changzhou Walle Smart Furniture Co., Ltd."
            className="h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase">
            Direct Factory Sales
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Contact Us for B2B Quotations
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-stone-300 sm:text-base">
            Connect directly with {COMPANY_NAME} for wholesale price lists, OEM/ODM drawings, sample requests, and 20GP/40HQ container loading plans.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-stone-900">{COMPANY_NAME}</h2>
              <div className="space-y-4 text-sm text-stone-600">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-xs font-semibold uppercase text-stone-500">
                      Export Sales Email
                    </span>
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
                    <span className="block text-xs font-semibold uppercase text-stone-500">
                      Telephone / Mobile
                    </span>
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
                    <span className="block text-xs font-semibold uppercase text-stone-500">
                      Factory Address
                    </span>
                    <p className="leading-relaxed text-stone-800">{settings.contact_address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2626]" />
                  <div>
                    <span className="block text-xs font-semibold uppercase text-stone-500">
                      Response Time
                    </span>
                    <p className="text-stone-800">Within 24 business hours (Mon – Sat, GMT+8)</p>
                  </div>
                </div>
              </div>

              {socialEntries.length > 0 && (
                <div className="border-t border-stone-100 pt-4">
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
                          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-800 hover:border-[#8B2626] hover:text-[#8B2626]"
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

          {/* Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-xl font-bold text-stone-900">
              Send Your B2B Inquiry
            </h2>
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
