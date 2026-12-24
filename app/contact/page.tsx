import type { Metadata } from 'next'
import { getTenantSettings } from '@/lib/site-data'
import { BRAND_NAME, COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { InquiryForm } from '@/components/InquiryForm'
import { InnerPageBanner } from '@/components/InnerPageBanner'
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
      <InnerPageBanner title="CONTACT" breadcrumbLabel="CONTACT" />

      {/* 1:1 matching original CONTACT page: left circular logo + phone/email/add, right Quick Message form */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left: Big circular red logo + direct contact info (matching original) */}
          <div className="lg:col-span-6 flex flex-col gap-6 sm:flex-row sm:items-start">
            <img
              src={`${R2_BASE}/orig-logo-red-trim.webp`}
              alt={`${BRAND_NAME} Logo`}
              className="h-28 w-28 shrink-0 object-contain"
            />
            <div className="space-y-3 text-sm text-stone-700">
              <p className="font-display text-2xl font-bold text-stone-900">
                <a
                  href={`tel:${settings.contact_phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#8B2626]"
                >
                  {settings.contact_phone}
                </a>
              </p>
              <p>
                <span className="font-bold text-stone-900 mr-2">Email:</span>
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="font-semibold text-stone-800 hover:text-[#8B2626]"
                >
                  {settings.contact_email}
                </a>
              </p>
              <p className="leading-relaxed">
                <span className="font-bold text-stone-900 mr-2">Add:</span>
                <span className="font-medium text-stone-800">{settings.contact_address}</span>
              </p>

              {socialEntries.length > 0 && (
                <div className="pt-3">
                  <div className="flex flex-wrap gap-2">
                    {socialEntries.map(([platform, url]) => {
                      const meta = getSocialMeta(platform)
                      return (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-800 hover:border-[#8B2626] hover:bg-[#8B2626] hover:text-white transition-colors"
                        >
                          <SocialBrandIcon platform={platform} className="h-3.5 w-3.5" />
                          {meta.label}
                        </a>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Quick Message B2B Inquiry Form */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-lg font-bold text-stone-900 mb-4">Quick Message</h2>
            <InquiryForm captchaScope="contact-page" compact />
          </div>
        </div>
      </section>
    </div>
  )
}
