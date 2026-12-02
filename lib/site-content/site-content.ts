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

function clampTitle(raw: string, maxLen: number): string {
  const clean = raw.replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLen) return clean
  const cut = clean.slice(0, maxLen)
  const sp = cut.lastIndexOf(' ')
  return sp > Math.floor(maxLen * 0.6) ? cut.slice(0, sp) : cut
}

export async function siteContentMetadata(path: string, locale: string) {
  const snapshot = await getSiteContent(locale)
  const page = snapshot?.pages.find((p) => p.path === path)
  const seo = page?.modules.find((module) => module.type === 'seo')?.values
  const preview = await isPreviewSession()
  const rawTitle = typeof seo?.title === 'string' && seo.title ? seo.title : ''
  const titleVal = rawTitle
    ? path === '/'
      ? { absolute: clampTitle(rawTitle, 64) }
      : clampTitle(rawTitle.replace(/\s*\|\s*LinkedLED$/i, ''), 50)
    : undefined
  return {
    ...(titleVal ? { title: titleVal } : {}),
    ...(typeof seo?.description === 'string' && seo.description ? { description: seo.description } : {}),
    robots: preview
      ? { index: false, follow: false }
      : { index: true, follow: true, 'max-image-preview': 'large' as const },
  }
}
