import { cache } from 'react'
import { COMPANY_NAME, BRAND_NAME, TENANT_ID, getAdminSupabase, getPublicSupabase } from './supabase'

export interface TenantSettings {
  id: string
  name: string
  display_name: string
  domain: string
  logo_url: string | null
  favicon_url: string | null
  brand_color: string | null
  contact_email: string
  contact_phone: string
  contact_whatsapp: string | null
  contact_address: string
  contact_address_short: string
  social_links: Record<string, string>
  google_analytics_id: string | null
  google_tag_manager_id: string | null
  secondary_gtm_id: string | null
  meta_pixel_id: string | null
  site_title: string
  site_description: string
  seo_title: string
  seo_description: string
  seo_keywords: string
}

export interface CategoryRecord {
  id: string
  name: string
  name_en: string
  slug: string
  description: string | null
  image_url: string | null
  sort_order: number
}

export interface ProductRecord {
  id: string
  name: string
  name_en: string
  slug: string
  model: string | null
  category: string | null
  category_slug: string | null
  description: string | null
  description_en: string | null
  overview: string | null
  overview_en: string | null
  image_url: string | null
  features: string[]
  applications: string[]
  advantages: string[]
  specs: Array<{ label: string; value: string }>
  standard: string | null
  certification_no: string | null
  extra_data: Record<string, unknown>
  sort_order: number
}

export interface ArticleRecord {
  id: string
  title: string
  slug: string
  summary: string | null
  content: string | null
  featured_image: string | null
  published_at: string | null
  created_at: string
}

const DEFAULT_SETTINGS: TenantSettings = {
  id: TENANT_ID,
  name: COMPANY_NAME,
  display_name: '常州瓦锂智能家居有限公司',
  domain: 'wallefurniture.com',
  logo_url: null,
  favicon_url: null,
  brand_color: '#8B2626',
  contact_email: 'info@wallefurniture.com',
  contact_phone: '+86 13337898915',
  contact_whatsapp: null,
  contact_address:
    'No. 188-2, Yanzhuang Bridge, Xinnan Village Committee, Yaoguan Town, Wujin District, Changzhou, Jiangsu, China',
  contact_address_short: 'Changzhou, Jiangsu, China',
  social_links: {},
  google_analytics_id: null,
  google_tag_manager_id: null,
  secondary_gtm_id: null,
  meta_pixel_id: null,
  site_title: `${BRAND_NAME} | OEM/ODM Steel-Wood & Smart Furniture Manufacturer`,
  site_description:
    'Changzhou Walle Smart Furniture Co., Ltd. manufactures steel-wood computer desks, electric standing desks, hall trees, shelves, and modern home furniture. ISO9001 & BSCI certified.',
  seo_title: `${BRAND_NAME} | OEM/ODM Steel-Wood & Standing Desk Manufacturer`,
  seo_description:
    'Factory-direct steel-wood office desks, smart electric standing desks, hall trees, storage shelves, and home furniture from Changzhou Walle Smart Furniture Co., Ltd.',
  seo_keywords:
    'steel-wood furniture manufacturer, electric height adjustable desk OEM, computer desk factory China, industrial storage shelf wholesale, Walle Smart Furniture',
}

function readI18n(obj: unknown, fallback: string): string {
  if (!obj || typeof obj !== 'object') return fallback
  const rec = obj as Record<string, unknown>
  const en = typeof rec.en === 'string' ? rec.en.trim() : ''
  return en || fallback
}

function normalizeSpecs(raw: unknown): Array<{ label: string; value: string }> {
  if (!raw) return []
  if (Array.isArray(raw)) {
    return raw
      .map((item) => {
        if (item && typeof item === 'object') {
          const r = item as Record<string, unknown>
          const label = String(r.label || r.name || r.key || '').trim()
          const value = String(r.value || '').trim()
          if (label && value) return { label, value }
        }
        return null
      })
      .filter((x): x is { label: string; value: string } => Boolean(x))
  }
  if (typeof raw === 'object') {
    return Object.entries(raw as Record<string, unknown>)
      .map(([k, v]) => ({ label: k.trim(), value: String(v ?? '').trim() }))
      .filter((x) => x.label && x.value)
  }
  return []
}

function normalizeStringArray(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((v) => String(v ?? '').trim()).filter(Boolean)
  }
  return []
}

export const getTenantSettings = cache(async (): Promise<TenantSettings> => {
  const sb = getAdminSupabase() || getPublicSupabase()
  if (!sb) return DEFAULT_SETTINGS

  const { data } = await sb
    .from('tenants')
    .select(
      'id,name,display_name,domain,logo_url,favicon_url,brand_color,contact_email,public_contact_email,contact_phone,contact_whatsapp,contact_address_i18n,contact_address_short,social_links,google_analytics_id,google_tag_manager_id,site_title_i18n,site_description_i18n,seo_title_i18n,seo_description_i18n,seo_keywords_i18n,extra_settings'
    )
    .eq('id', TENANT_ID)
    .maybeSingle()

  if (!data) return DEFAULT_SETTINGS

  const extra = (data.extra_settings && typeof data.extra_settings === 'object'
    ? data.extra_settings
    : {}) as Record<string, unknown>
  const social = (data.social_links && typeof data.social_links === 'object'
    ? data.social_links
    : {}) as Record<string, string>

  return {
    id: data.id,
    name: COMPANY_NAME,
    display_name: data.display_name || DEFAULT_SETTINGS.display_name,
    domain: data.domain || DEFAULT_SETTINGS.domain,
    logo_url: data.logo_url || null,
    favicon_url: data.favicon_url || data.logo_url || null,
    brand_color: data.brand_color || DEFAULT_SETTINGS.brand_color,
    contact_email: data.public_contact_email || data.contact_email || DEFAULT_SETTINGS.contact_email,
    contact_phone: data.contact_phone || DEFAULT_SETTINGS.contact_phone,
    contact_whatsapp: data.contact_whatsapp || null,
    contact_address: readI18n(data.contact_address_i18n, DEFAULT_SETTINGS.contact_address),
    contact_address_short: data.contact_address_short || DEFAULT_SETTINGS.contact_address_short,
    social_links: social,
    google_analytics_id: data.google_analytics_id || null,
    google_tag_manager_id: data.google_tag_manager_id || null,
    secondary_gtm_id: typeof extra.secondary_gtm_id === 'string' ? extra.secondary_gtm_id : null,
    meta_pixel_id: typeof extra.meta_pixel_id === 'string' ? extra.meta_pixel_id : null,
    site_title: readI18n(data.site_title_i18n, DEFAULT_SETTINGS.site_title),
    site_description: readI18n(data.site_description_i18n, DEFAULT_SETTINGS.site_description),
    seo_title: readI18n(data.seo_title_i18n, DEFAULT_SETTINGS.seo_title),
    seo_description: readI18n(data.seo_description_i18n, DEFAULT_SETTINGS.seo_description),
    seo_keywords: readI18n(data.seo_keywords_i18n, DEFAULT_SETTINGS.seo_keywords),
  }
})

export const getCategories = cache(async (): Promise<CategoryRecord[]> => {
  const sb = getPublicSupabase()
  if (!sb) return []
  const { data } = await sb
    .from('product_categories')
    .select('id,name,name_en,slug,description,description_en,extra_data,sort_order')
    .eq('tenant_id', TENANT_ID)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
  return (data || []).map((c) => {
    const extra = (c.extra_data && typeof c.extra_data === 'object'
      ? c.extra_data
      : {}) as Record<string, unknown>
    return {
      id: c.id,
      name: c.name_en || c.name,
      name_en: c.name_en || c.name,
      slug: c.slug,
      description: c.description_en || c.description || null,
      image_url: typeof extra.image_url === 'string' ? extra.image_url : null,
      sort_order: c.sort_order ?? 0,
    }
  })
})

export const getProducts = cache(async (categorySlug?: string): Promise<ProductRecord[]> => {
  const sb = getPublicSupabase()
  if (!sb) return []
  let q = sb
    .from('products')
    .select(
      'id,name,name_en,slug,model,category,category_slug,description,description_en,overview,overview_en,image_url,features,applications,advantages,specs,standard,certification_no,extra_data,sort_order'
    )
    .eq('tenant_id', TENANT_ID)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  if (categorySlug) {
    q = q.eq('category_slug', categorySlug)
  }

  const { data } = await q
  return (data || []).map((p) => ({
    id: p.id,
    name: p.name_en || p.name,
    name_en: p.name_en || p.name,
    slug: p.slug || p.id,
    model: p.model || null,
    category: p.category || null,
    category_slug: p.category_slug || null,
    description: p.description_en || p.description || null,
    description_en: p.description_en || p.description || null,
    overview: p.overview_en || p.overview || null,
    overview_en: p.overview_en || p.overview || null,
    image_url: p.image_url || null,
    features: normalizeStringArray(p.features),
    applications: normalizeStringArray(p.applications),
    advantages: normalizeStringArray(p.advantages),
    specs: normalizeSpecs(p.specs),
    standard: p.standard || null,
    certification_no: p.certification_no || null,
    extra_data:
      p.extra_data && typeof p.extra_data === 'object'
        ? (p.extra_data as Record<string, unknown>)
        : {},
    sort_order: p.sort_order ?? 0,
  }))
})

export const getProductBySlug = cache(async (slug: string): Promise<ProductRecord | null> => {
  const products = await getProducts()
  return products.find((p) => p.slug === slug || p.id === slug) || null
})

export const getArticles = cache(async (): Promise<ArticleRecord[]> => {
  const sb = getPublicSupabase()
  if (!sb) return []
  const { data } = await sb
    .from('articles')
    .select('id,title,title_en,slug,excerpt,excerpt_en,content,content_en,featured_image,published_at,created_at')
    .eq('tenant_id', TENANT_ID)
    .eq('is_published', true)
    .is('archived_at', null)
    .order('published_at', { ascending: false, nullsFirst: false })
  return (data || []).map((a) => ({
    id: a.id,
    title: a.title_en || a.title,
    slug: a.slug,
    summary: a.excerpt_en || a.excerpt || null,
    content: a.content_en || a.content || null,
    featured_image: a.featured_image || null,
    published_at: a.published_at || null,
    created_at: a.created_at,
  }))
})

export const getArticleBySlug = cache(async (slug: string): Promise<ArticleRecord | null> => {
  const articles = await getArticles()
  return articles.find((a) => a.slug === slug || a.id === slug) || null
})
