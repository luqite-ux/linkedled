import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { getTenantSiteData } from '@/lib/data-backend'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const hdrs = await headers()
  const rawHost = (hdrs.get('x-forwarded-host') || hdrs.get('host') || '').toLowerCase().split(':')[0].trim()

  // Prevent *.vercel.app preview/platform aliases from ever being indexed
  if (!rawHost || rawHost.endsWith('.vercel.app') || rawHost === 'localhost' || rawHost === '127.0.0.1') {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    }
  }

  const tenant = await getTenantSiteData('en')
  const host = (tenant.domain || 'linkedled.com').replace(/^https?:\/\//, '').replace(/\/$/, '')
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/service-expired', '/thank-you'],
      },
    ],
    sitemap: `https://${host}/sitemap.xml`,
  }
}
