import type { MetadataRoute } from 'next'
import { getBackendProducts, getPublishedArticles, getTenantSiteData } from '@/lib/data-backend'

export const revalidate = 600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tenant, products, articles] = await Promise.all([
    getTenantSiteData('en'),
    getBackendProducts('en'),
    getPublishedArticles('en'),
  ])

  const host = (tenant.domain || 'linkedled.vercel.app').replace(/^https?:\/\//, '').replace(/\/$/, '')
  const base = `https://${host}`
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/products`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/cases`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/news`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ]

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }))

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/news/${a.slug}`,
    lastModified: a.publishedAt ? new Date(a.publishedAt) : now,
    changeFrequency: 'monthly',
    priority: 0.65,
  }))

  return [...staticRoutes, ...productRoutes, ...articleRoutes]
}
