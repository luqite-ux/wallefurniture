import { NextResponse } from 'next/server'
import {
  consumeCaptchaChallenge,
  createSupabaseCaptchaContextFromEnv,
  verifyCaptcha,
} from '@/lib/inquiry-captcha'
import { getAdminSupabase, TENANT_ID } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }

    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim()
    const company = String(body.company || '').trim()
    const phone = String(body.phone || '').trim()
    const productName = String(body.product_name || '').trim()
    const message = String(body.message || '').trim()
    const captchaScope = String(body.captchaScope || '').trim()
    const captchaToken = String(body.captchaToken || '').trim()
    const captchaAnswer = String(body.captchaAnswer || body.captchaCode || '').trim()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please complete your name, email address, and message.' },
        { status: 400 }
      )
    }

    const secret = (process.env.CAPTCHA_SECRET || '').trim()
    if (!secret) {
      return NextResponse.json(
        { error: 'Verification service is not configured.' },
        { status: 503 }
      )
    }

    const context = createSupabaseCaptchaContextFromEnv(process.env, fetch)
    const verification = verifyCaptcha({
      secret,
      token: captchaToken,
      scope: captchaScope,
      answer: captchaAnswer,
      tenantId: context.tenantId,
      siteScope: context.siteScope,
    })

    if (!verification.ok) {
      const msg =
        verification.code === 'expired'
          ? 'Verification code expired. Please refresh and try again.'
          : 'Incorrect verification code. Please check the characters and try again.'
      return NextResponse.json({ error: msg }, { status: 400 })
    }

    const consumed = await consumeCaptchaChallenge({
      secret,
      token: captchaToken,
      scope: captchaScope,
      tenantId: context.tenantId,
      siteScope: context.siteScope,
      store: context.store,
    })

    if (!consumed) {
      return NextResponse.json(
        { error: 'Verification code has already been used or expired. Please refresh.' },
        { status: 400 }
      )
    }

    const supabase = getAdminSupabase()
    if (!supabase) {
      return NextResponse.json({ error: 'Database service unavailable.' }, { status: 503 })
    }

    const subject = productName
      ? `B2B Product Inquiry: ${productName}`
      : 'B2B Wholesale Inquiry — Walle Smart Furniture'

    const { data, error } = await supabase
      .from('inquiries')
      .insert({
        tenant_id: TENANT_ID,
        name,
        email,
        phone: phone || null,
        company: company || null,
        subject,
        message,
        status: 'new',
      })
      .select('id')
      .single()

    if (error) {
      return NextResponse.json(
        { error: 'Failed to save inquiry. Please email info@wallefurniture.com directly.' },
        { status: 500 }
      )
    }

    // Trigger shared admin inquiry email notification asynchronously (non-blocking)
    const adminOrigin = (process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com')
      .trim()
      .replace(/\/+$/, '')
    if (/^https?:\/\//i.test(adminOrigin)) {
      fetch(`${adminOrigin}/api/inquiries/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryId: data.id,
          tenantId: TENANT_ID,
        }),
      }).catch(() => {})
    }

    return NextResponse.json({ ok: true, id: data.id }, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: 'Unexpected server error. Please try again.' },
      { status: 500 }
    )
  }
}
