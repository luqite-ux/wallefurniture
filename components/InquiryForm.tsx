'use client'

import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2, RefreshCw, Send, AlertCircle } from 'lucide-react'
import { trackLeadEvent } from '@/lib/analytics'
import { createInquiryCaptchaScope } from '@/lib/inquiry-captcha-scope'

interface InquiryFormProps {
  captchaScope: string
  defaultProduct?: string
  defaultModel?: string
  compact?: boolean
}

export function InquiryForm({
  captchaScope,
  defaultProduct = '',
  defaultModel = '',
  compact = false,
}: InquiryFormProps) {
  const [instanceScope] = useState(() => createInquiryCaptchaScope())
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('')
  const [quantity, setQuantity] = useState('')
  const [productInterest, setProductInterest] = useState(
    defaultModel ? `${defaultProduct} (${defaultModel})` : defaultProduct
  )
  const [message, setMessage] = useState('')
  const [captchaCode, setCaptchaCode] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaImage, setCaptchaImage] = useState('')
  const [loadingCaptcha, setLoadingCaptcha] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const loadCaptcha = useCallback(async () => {
    setLoadingCaptcha(true)
    try {
      const res = await fetch(
        `/api/captcha?scope=${encodeURIComponent(instanceScope)}&t=${Date.now()}`,
        { cache: 'no-store' }
      )
      if (!res.ok) throw new Error('Failed to load verification code')
      const data = await res.json()
      setCaptchaToken(data.token || '')
      setCaptchaImage(
        data.svg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(data.svg)}` : ''
      )
      setCaptchaCode('')
    } catch {
      setError('Unable to load verification code. Please click refresh.')
    } finally {
      setLoadingCaptcha(false)
    }
  }, [instanceScope])

  useEffect(() => {
    loadCaptcha()
  }, [loadCaptcha])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, business email, and inquiry details.')
      return
    }
    if (!captchaCode.trim()) {
      setError('Please enter the 4-character verification code.')
      return
    }

    setSubmitting(true)
    try {
      const composedMessage = [
        productInterest ? `Target Product: ${productInterest}` : '',
        quantity ? `Estimated Order Quantity: ${quantity}` : '',
        country ? `Destination Country/Region: ${country}` : '',
        `Requirements:\n${message.trim()}`,
      ]
        .filter(Boolean)
        .join('\n')

      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          country: country.trim(),
          product_name: productInterest.trim(),
          quantity: quantity.trim(),
          message: composedMessage,
          source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
          captchaScope: instanceScope,
          captchaToken,
          captchaAnswer: captchaCode.trim(),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || 'Submission failed. Please check the verification code and try again.')
        loadCaptcha()
        return
      }

      trackLeadEvent({
        source: captchaScope,
        productName: productInterest || 'General B2B Inquiry',
        model: defaultModel,
        quantity,
      })

      setSubmitted(true)
      setName('')
      setCompany('')
      setEmail('')
      setCountry('')
      setQuantity('')
      setMessage('')
      setCaptchaCode('')
    } catch {
      setError('Network error. Please try again or email info@wallefurniture.com directly.')
      loadCaptcha()
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h3 className="mt-3 font-display text-lg font-bold text-stone-900">
          Inquiry Received
        </h3>
        <p className="mt-2 text-sm text-stone-600">
          Thank you for contacting Changzhou Walle Smart Furniture Co., Ltd. Our B2B export team will reply with pricing, MOQ, and container loading details within 24 business hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false)
            loadCaptcha()
          }}
          className="mt-4 inline-flex items-center rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
        >
          Send Another Inquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className={compact ? 'grid grid-cols-1 gap-3.5 sm:grid-cols-2' : 'grid grid-cols-1 gap-4 sm:grid-cols-2'}>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Michael Carter"
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B2626] focus:outline-none focus:ring-2 focus:ring-[#8B2626]/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600">
            Business Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="buyer@company.com"
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B2626] focus:outline-none focus:ring-2 focus:ring-[#8B2626]/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600">
            Company Name
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company / Brand / Importer"
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B2626] focus:outline-none focus:ring-2 focus:ring-[#8B2626]/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600">
            Country / Destination Port
          </label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. United States, Germany, Japan"
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B2626] focus:outline-none focus:ring-2 focus:ring-[#8B2626]/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600">
            Target Product / SKU
          </label>
          <input
            type="text"
            value={productInterest}
            onChange={(e) => setProductInterest(e.target.value)}
            placeholder="e.g. WL-CD-001 Standing Desk"
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B2626] focus:outline-none focus:ring-2 focus:ring-[#8B2626]/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600">
            Estimated Quantity / Container
          </label>
          <input
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 100 pcs / 1x40HQ"
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B2626] focus:outline-none focus:ring-2 focus:ring-[#8B2626]/20"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600">
          Project Requirements *
        </label>
        <textarea
          required
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your target dimensions, finish, OEM/ODM customization, packaging requirements, or target delivery schedule..."
          className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8B2626] focus:outline-none focus:ring-2 focus:ring-[#8B2626]/20"
        />
      </div>

      {/* Verification Code (Mandatory 4-char Image Captcha) */}
      <div>
        <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600">
          Verification Code *
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            required
            maxLength={6}
            value={captchaCode}
            onChange={(e) => setCaptchaCode(e.target.value)}
            placeholder="Enter 4 characters"
            autoComplete="off"
            className="w-40 rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm font-mono uppercase tracking-widest text-stone-900 focus:border-[#8B2626] focus:outline-none focus:ring-2 focus:ring-[#8B2626]/20"
          />
          <div className="flex items-center gap-2">
            {captchaImage ? (
              <img
                src={captchaImage}
                alt="Verification code"
                className="h-11 w-32 rounded-lg border border-stone-200 bg-stone-50 object-contain"
              />
            ) : (
              <div className="flex h-11 w-32 items-center justify-center rounded-lg border border-stone-200 bg-stone-100 text-xs text-stone-500">
                Loading...
              </div>
            )}
            <button
              type="button"
              onClick={loadCaptcha}
              disabled={loadingCaptcha}
              title="Refresh verification code"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 hover:bg-stone-50 disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${loadingCaptcha ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B2626] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#6D1B1B] disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? 'Submitting Inquiry...' : 'Submit B2B Inquiry'}
      </button>
    </form>
  )
}
