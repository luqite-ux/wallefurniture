import { createClient } from '@supabase/supabase-js'

export const TENANT_ID =
  process.env.NEXT_PUBLIC_TENANT_ID || '951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://wallefurniture.com'
).replace(/\/+$/, '')

export const COMPANY_NAME = 'Changzhou Walle Smart Furniture Co., Ltd.'
export const BRAND_NAME = 'Walle Smart Furniture'

export function getPublicSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false } })
}

export function getAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false } })
}
