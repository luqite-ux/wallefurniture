'use client'

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export function trackLeadEvent(payload: {
  source: string
  productName?: string
  model?: string
  quantity?: string
}) {
  if (typeof window === 'undefined') return

  const eventData = {
    event: 'generate_lead',
    lead_source: payload.source,
    product_name: payload.productName || 'General Inquiry',
    product_model: payload.model || '',
    estimated_quantity: payload.quantity || '',
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(eventData)

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'B2B Inquiry',
      event_label: payload.productName || payload.source,
      lead_source: payload.source,
    })
  }

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {
      content_name: payload.productName || payload.source,
      content_category: 'B2B Furniture Inquiry',
    })
  }
}

export function trackContactClick(channel: 'email' | 'phone' | 'whatsapp' | 'social', label: string) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'contact_click',
    contact_channel: channel,
    contact_label: label,
  })
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'contact_click', {
      event_category: 'Engagement',
      event_label: `${channel}:${label}`,
    })
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: `${channel}:${label}` })
  }
}
