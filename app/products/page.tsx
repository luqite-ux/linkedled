import type { Metadata } from 'next'
import { ProductCatalogClient } from '@/components/product-catalog-client'
import { getBackendCategories, getBackendProducts } from '@/lib/data-backend'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const custom = await siteContentMetadata('/products', 'en')
  const rawDesc =
    custom.description ||
    'Browse 92 verified SKUs across LED silicone neon flex, transparent strips, COB strips, rigid linear bars, outdoor luminaires, and smart glass.'
  const description = rawDesc.length > 155 ? rawDesc.slice(0, 152).replace(/\s+\S*$/, '') + '...' : rawDesc
  return {
    title: custom.title || 'Linear LED, Luminaires & Optoelectronic Glass',
    description,
    alternates: { canonical: '/products' },
    ...(custom.robots ? { robots: custom.robots } : {}),
  }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const params = await searchParams
  const [categories, products, snapshot] = await Promise.all([
    getBackendCategories('en'),
    getBackendProducts('en'),
    getSiteContent('en'),
  ])

  const initialCategory =
    typeof params.category === 'string' && categories.some((c) => c.slug === params.category) ? params.category : 'all'

  return (
    <div data-hq-content-version={snapshot?.version ?? undefined} className="bg-slate-50 py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Kunshan Engineering Catalog</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Architectural Linear LED, Outdoor Luminaires &amp; Optoelectronic Glass
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Filter all {products.length} verified SKUs across {categories.length} manufacturing series. Click any model for full cross-section dimensions, electrical specifications, and direct factory RFQ.
          </p>
        </div>

        <ProductCatalogClient categories={categories} products={products} initialCategory={initialCategory} />
      </div>
    </div>
  )
}
