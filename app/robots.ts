import type { MetadataRoute } from 'next'
import { getTenantSiteData } from '@/lib/data-backend'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const tenant = await getTenantSiteData('en')
  const host = (tenant.domain || 'linkedled.vercel.app').replace(/^https?:\/\//, '').replace(/\/$/, '')
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/service-expired'],
      },
    ],
    sitemap: `https://${host}/sitemap.xml`,
  }
}
