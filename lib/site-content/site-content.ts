import 'server-only'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { loadSiteSnapshot, type AdapterConfig, type SiteSnapshot } from './transport'

export const PREVIEW_COOKIE = '__Host-hq-site-preview'

export function hasAdapterConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_TENANT_ID?.trim() &&
      process.env.SITE_CONTENT_DOMAIN?.trim() &&
      process.env.SITE_CONTENT_INTEGRATION_KEY?.trim(),
  )
}

export function adapterConfig(): AdapterConfig {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim()
  const integrationKey = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !domain || !integrationKey) throw new Error('Site content adapter is not configured')
  return { adminUrl, tenantId, domain, integrationKey }
}

export const getSiteContent = cache(async (locale: string): Promise<SiteSnapshot | null> => {
  if (!hasAdapterConfig()) return null
  let session: string | null = null
  try {
    session = (await cookies()).get(PREVIEW_COOKIE)?.value ?? null
  } catch {
    session = null
  }
  try {
    return await loadSiteSnapshot(adapterConfig(), locale, session)
  } catch (err) {
    if (session) throw err
    return null
  }
})

export async function isPreviewSession(): Promise<boolean> {
  try {
    return Boolean((await cookies()).get(PREVIEW_COOKIE)?.value)
  } catch {
    return false
  }
}

export async function siteContentMetadata(path: string, locale: string) {
  const snapshot = await getSiteContent(locale)
  const page = snapshot?.pages.find((p) => p.path === path)
  const seo = page?.modules.find((module) => module.type === 'seo')?.values
  const preview = await isPreviewSession()
  return {
    ...(typeof seo?.title === 'string' && seo.title ? { title: seo.title } : {}),
    ...(typeof seo?.description === 'string' && seo.description ? { description: seo.description } : {}),
    robots: preview
      ? { index: false, follow: false }
      : { index: true, follow: true, 'max-image-preview': 'large' as const },
  }
}
