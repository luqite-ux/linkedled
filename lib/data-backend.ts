import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { unstable_cache } from 'next/cache'
import { COMPANY, HERO_SLIDES, R2 } from '@/lib/site-data'

export type CategoryRecord = {
  slug: string
  name: string
  description: string
  image: string | null
  sortOrder: number
}

export type ProductRecord = {
  id: string
  slug: string
  sku: string
  categorySlug: string
  categoryName: string
  name: string
  summary: string
  overview: string
  features: string[]
  applications: string[]
  advantages: string[]
  specs: Record<string, string>
  standard: string
  image: string
  gallery: string[]
  moq: string
  isFeatured: boolean
  sortOrder: number
  seoTitle: string | null
  seoDescription: string | null
}

export type ArticleRecord = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featuredImage: string | null
  seoTitle: string | null
  seoDescription: string | null
  seoKeywords: string[] | null
  publishedAt: string | null
  createdAt: string
  sortOrder: number
}

export type TenantPublicData = {
  id: string
  name: string
  domain: string
  defaultLanguage: string
  supportedLanguages: string[]
  brandColor: string
  logoUrl: string
  faviconUrl: string
  contactEmail: string
  contactPhone: string
  address: string
  legalName: string
  brandName: string
  siteTitle: string
  siteTagline: string
  siteDescription: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string[]
  bannerUrls: string[]
}

function getTenantId(): string {
  return process.env.NEXT_PUBLIC_TENANT_ID?.trim() || ''
}

function createServerDb() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim()
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

export function pickI18nText(
  i18nMap: Record<string, unknown> | null | undefined,
  locale: string,
  defaultLocale = 'en',
  fallback = '',
): string {
  if (i18nMap && typeof i18nMap === 'object') {
    for (const candidate of [locale, defaultLocale, ...Object.keys(i18nMap)]) {
      const val = i18nMap[candidate]
      if (typeof val === 'string' && val.trim()) return val.trim()
    }
  }
  return fallback
}

export function pickI18nArray(
  i18nMap: Record<string, unknown> | null | undefined,
  locale: string,
  defaultLocale = 'en',
  fallback: string[] = [],
): string[] {
  if (i18nMap && typeof i18nMap === 'object') {
    for (const candidate of [locale, defaultLocale, ...Object.keys(i18nMap)]) {
      const val = i18nMap[candidate]
      if (Array.isArray(val) && val.length > 0) {
        return val.map(String).filter(Boolean)
      }
    }
  }
  return fallback
}

export const getTenantSiteData = unstable_cache(
  async (locale = 'en'): Promise<TenantPublicData> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    const defaultDomain = process.env.SITE_CONTENT_DOMAIN?.trim() || 'linkedled.vercel.app'
    const fallback: TenantPublicData = {
      id: tenantId,
      name: 'linkedled',
      domain: defaultDomain,
      defaultLanguage: 'en',
      supportedLanguages: ['en'],
      brandColor: '#059669',
      logoUrl: R2.logo,
      faviconUrl: R2.faviconIco,
      contactEmail: COMPANY.email,
      contactPhone: COMPANY.phone,
      address: COMPANY.address,
      legalName: COMPANY.legalName,
      brandName: COMPANY.brandName,
      siteTitle: 'LinkedLED | Architectural Linear LED & Smart Optoelectronic Glass',
      siteTagline: 'Dual Extruded IP67 Silicone Neon & Laminated Optoelectronic Glass Since 2015',
      siteDescription:
        'KunShan LinkedLED Optoelectronics Co.,Ltd manufactures architectural LED silicone neon, transparent LED strips, outdoor luminaires, and laminated optoelectronic glass in Kunshan, China.',
      seoTitle: 'LinkedLED | LED Silicone Neon & Smart Optoelectronic Glass OEM Manufacturer',
      seoDescription:
        'Source IP67 dual-color extruded silicone neon, high-density COB strips, architectural luminaires, and P4-P60 optoelectronic glass from KunShan LinkedLED.',
      seoKeywords: [
        'LED silicone neon flex manufacturer',
        'optoelectronic glass facade supplier',
        'IP67 linear LED extrusion OEM',
        'flexible LED wall washer China',
        'KunShan LinkedLED Optoelectronics',
      ],
      bannerUrls: HERO_SLIDES.map((s) => s.src),
    }

    if (!tenantId || !db) return fallback

    const { data, error } = await db
      .from('tenants')
      .select(
        'id,name,domain,default_language,supported_languages,brand_color,logo_url,favicon_url,contact_email,contact_phone,contact_address_i18n,site_title_i18n,site_tagline_i18n,site_description_i18n,seo_title_i18n,seo_description_i18n,seo_keywords_i18n,extra_settings',
      )
      .eq('id', tenantId)
      .maybeSingle()

    if (error || !data) return fallback
    const defLang = String(data.default_language || 'en')
    const extra = (data.extra_settings && typeof data.extra_settings === 'object' ? data.extra_settings : {}) as Record<
      string,
      unknown
    >
    const legalI18n = (extra.legal_name_i18n && typeof extra.legal_name_i18n === 'object' ? extra.legal_name_i18n : null) as Record<
      string,
      unknown
    > | null
    const brandI18n = (extra.brand_name_i18n && typeof extra.brand_name_i18n === 'object' ? extra.brand_name_i18n : null) as Record<
      string,
      unknown
    > | null

    const rawKeywords = data.seo_keywords_i18n as Record<string, unknown> | null
    const kwVal = rawKeywords?.[locale] ?? rawKeywords?.[defLang]
    const parsedKeywords = Array.isArray(kwVal)
      ? kwVal.map(String).filter(Boolean)
      : typeof kwVal === 'string'
        ? kwVal.split(',').map((s) => s.trim()).filter(Boolean)
        : fallback.seoKeywords

    return {
      id: String(data.id),
      name: String(data.name || 'linkedled'),
      domain: String(data.domain || defaultDomain),
      defaultLanguage: defLang,
      supportedLanguages: Array.isArray(data.supported_languages) ? data.supported_languages.map(String) : ['en'],
      brandColor: String(data.brand_color || '#059669'),
      logoUrl: typeof data.logo_url === 'string' && data.logo_url.trim() ? data.logo_url.trim() : fallback.logoUrl,
      faviconUrl: typeof data.favicon_url === 'string' && data.favicon_url.trim() ? data.favicon_url.trim() : fallback.faviconUrl,
      contactEmail: String(data.contact_email || fallback.contactEmail),
      contactPhone: String(data.contact_phone || fallback.contactPhone),
      address: pickI18nText(data.contact_address_i18n as Record<string, unknown>, locale, defLang, fallback.address),
      legalName: pickI18nText(legalI18n, locale, defLang, fallback.legalName),
      brandName: pickI18nText(brandI18n, locale, defLang, fallback.brandName),
      siteTitle: pickI18nText(data.site_title_i18n as Record<string, unknown>, locale, defLang, fallback.siteTitle),
      siteTagline: pickI18nText(data.site_tagline_i18n as Record<string, unknown>, locale, defLang, fallback.siteTagline),
      siteDescription: pickI18nText(data.site_description_i18n as Record<string, unknown>, locale, defLang, fallback.siteDescription),
      seoTitle: pickI18nText(data.seo_title_i18n as Record<string, unknown>, locale, defLang, fallback.seoTitle),
      seoDescription: pickI18nText(data.seo_description_i18n as Record<string, unknown>, locale, defLang, fallback.seoDescription),
      seoKeywords: parsedKeywords,
      bannerUrls: Array.isArray(extra.banner_urls) && extra.banner_urls.length > 0 ? extra.banner_urls.map(String) : fallback.bannerUrls,
    }
  },
  ['linkedled-tenant-v1'],
  { revalidate: 600, tags: ['site-content', 'products', 'categories'] },
)

export const getBackendCategories = unstable_cache(
  async (locale = 'en'): Promise<CategoryRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return []

    const { data, error } = await db
      .from('product_categories')
      .select('slug,name,name_en,name_i18n,description,description_en,description_i18n,extra_data,sort_order')
      .eq('tenant_id', tenantId)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })

    if (error || !data) return []

    return data.map((row) => {
      const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
      return {
        slug: String(row.slug),
        name: pickI18nText(row.name_i18n as Record<string, unknown>, locale, 'en', String(row.name_en || row.name)),
        description: pickI18nText(
          row.description_i18n as Record<string, unknown>,
          locale,
          'en',
          String(row.description_en || row.description || ''),
        ),
        image: typeof extra.image_url === 'string' && extra.image_url ? extra.image_url : null,
        sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
      }
    })
  },
  ['linkedled-categories-v1'],
  { revalidate: 600, tags: ['categories'] },
)

export const getBackendProducts = unstable_cache(
  async (locale = 'en'): Promise<ProductRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return []

    const { data, error } = await db
      .from('products')
      .select(
        'id,slug,model,category,category_slug,name,name_en,name_i18n,description,description_en,description_i18n,overview,overview_en,overview_i18n,features,features_i18n,applications,applications_i18n,advantages,advantages_i18n,specs,standard,image_url,extra_data,sort_order',
      )
      .eq('tenant_id', tenantId)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })

    if (error || !data) return []

    return data.map((row) => {
      const slug = String(row.slug)
      const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
      const specsMap = (row.specs && typeof row.specs === 'object' ? row.specs : {}) as Record<string, string>
      const extraImages = Array.isArray(extra.images) ? extra.images.map(String).filter(Boolean) : []
      const mainImage = (typeof row.image_url === 'string' && row.image_url.trim()) || R2.logo
      const gallery = extraImages.length > 0 ? extraImages : [mainImage]
      const name = pickI18nText(row.name_i18n as Record<string, unknown>, locale, 'en', String(row.name_en || row.name))
      const summary = pickI18nText(
        row.description_i18n as Record<string, unknown>,
        locale,
        'en',
        String(row.description_en || row.description || ''),
      )
      const overview = pickI18nText(
        row.overview_i18n as Record<string, unknown>,
        locale,
        'en',
        String(row.overview_en || row.overview || summary),
      )
      const seoTitleMap = (extra.seo_title_i18n && typeof extra.seo_title_i18n === 'object' ? extra.seo_title_i18n : null) as Record<
        string,
        unknown
      > | null
      const seoDescMap = (extra.seo_description_i18n && typeof extra.seo_description_i18n === 'object'
        ? extra.seo_description_i18n
        : null) as Record<string, unknown> | null

      return {
        id: String(row.id),
        slug,
        sku: String(row.model || slug.toUpperCase()),
        categorySlug: String(row.category_slug || 'silicone-neon-flex'),
        categoryName: String(row.category || 'Architectural Lighting'),
        name,
        summary,
        overview,
        features: pickI18nArray(row.features_i18n as Record<string, unknown>, locale, 'en', Array.isArray(row.features) ? row.features.map(String) : []),
        applications: pickI18nArray(
          row.applications_i18n as Record<string, unknown>,
          locale,
          'en',
          Array.isArray(row.applications) ? row.applications.map(String) : [],
        ),
        advantages: pickI18nArray(
          row.advantages_i18n as Record<string, unknown>,
          locale,
          'en',
          Array.isArray(row.advantages) ? row.advantages.map(String) : [],
        ),
        specs: specsMap,
        standard: String(row.standard || 'ISO 9001:2015 · IATF 16949 · CE · RoHS'),
        image: mainImage,
        gallery,
        moq: String(extra.moq || specsMap.MOQ || '100 m / per project'),
        isFeatured: Boolean(extra.is_featured),
        sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
        seoTitle: pickI18nText(seoTitleMap, locale, 'en', '') || null,
        seoDescription: pickI18nText(seoDescMap, locale, 'en', '') || null,
      }
    })
  },
  ['linkedled-products-v1'],
  { revalidate: 600, tags: ['products'] },
)

export async function getBackendProductBySlug(slug: string, locale = 'en'): Promise<ProductRecord | null> {
  const products = await getBackendProducts(locale)
  return products.find((p) => p.slug === slug) ?? null
}

export const getPublishedArticles = unstable_cache(
  async (locale = 'en'): Promise<ArticleRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return []

    const { data, error } = await db
      .from('articles')
      .select(
        'id,slug,title,title_en,title_i18n,excerpt,excerpt_en,excerpt_i18n,content,content_en,content_i18n,featured_image,seo_title,seo_description,seo_keywords,published_at,created_at,sort_order',
      )
      .eq('tenant_id', tenantId)
      .eq('is_published', true)
      .is('archived_at', null)
      .order('sort_order', { ascending: true })
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('id', { ascending: true })

    if (error || !data) return []

    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      title: pickI18nText(row.title_i18n as Record<string, unknown>, locale, 'en', String(row.title_en || row.title)),
      excerpt: pickI18nText(row.excerpt_i18n as Record<string, unknown>, locale, 'en', String(row.excerpt_en || row.excerpt || '')),
      content: pickI18nText(row.content_i18n as Record<string, unknown>, locale, 'en', String(row.content_en || row.content || '')),
      featuredImage: typeof row.featured_image === 'string' && row.featured_image ? row.featured_image : null,
      seoTitle: typeof row.seo_title === 'string' && row.seo_title ? row.seo_title : null,
      seoDescription: typeof row.seo_description === 'string' && row.seo_description ? row.seo_description : null,
      seoKeywords: Array.isArray(row.seo_keywords) ? row.seo_keywords.map(String) : null,
      publishedAt: row.published_at ? String(row.published_at) : null,
      createdAt: String(row.created_at),
      sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
    }))
  },
  ['linkedled-articles-v1'],
  { revalidate: 600, tags: ['articles'] },
)

export async function getArticleBySlug(slug: string, locale = 'en'): Promise<ArticleRecord | null> {
  const articles = await getPublishedArticles(locale)
  return articles.find((a) => a.slug === slug) ?? null
}
