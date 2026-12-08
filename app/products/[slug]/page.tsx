import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ProductDetailClient } from '@/components/product-detail-client'
import { getBackendProductBySlug, getBackendProducts, getTenantSiteData } from '@/lib/data-backend'
import { adapterConfig, hasAdapterConfig, isPreviewSession } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'
import { buildBreadcrumbSchema, buildProductSchema, serializeJsonLd } from '@/lib/seo-schema'

export const revalidate = 600

export async function generateStaticParams() {
  const products = await getBackendProducts('en')
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const [product, preview] = await Promise.all([getBackendProductBySlug(slug, 'en'), isPreviewSession()])
  if (!product) {
    return { title: 'Product Not Found' }
  }
  const baseName = (product.seoTitle || product.name).replace(/^LinkedLED\s+/i, '').replace(/\s*\|\s*LinkedLED$/i, '').trim()
  const compactName = baseName.length > 50 ? baseName.slice(0, 50).replace(/\s+\S*$/, '') : baseName
  return {
    title: compactName,
    description: (product.seoDescription || product.summary).slice(0, 155),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.seoTitle || product.name,
      description: product.seoDescription || product.summary,
      images: [{ url: product.image }],
    },
    robots: preview
      ? { index: false, follow: false }
      : { index: true, follow: true, 'max-image-preview': 'large' },
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [product, tenant] = await Promise.all([getBackendProductBySlug(slug, 'en'), getTenantSiteData('en')])

  if (!product) {
    if (hasAdapterConfig()) {
      try {
        const redirectSlug = await loadEntryRedirect(adapterConfig(), 'product', slug)
        if (redirectSlug && redirectSlug !== slug) {
          permanentRedirect(`/products/${redirectSlug}`)
        }
      } catch {
        // Ignore transient redirect lookup failures cleanly before 404
      }
    }
    notFound()
  }

  const baseUrl = `https://${tenant.domain}`
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${baseUrl}/` },
    { name: 'Products', url: `${baseUrl}/products` },
    { name: product.categoryName, url: `${baseUrl}/products?category=${encodeURIComponent(product.categorySlug)}` },
    { name: product.name, url: `${baseUrl}/products/${product.slug}` },
  ])
  const productSchema = buildProductSchema({
    name: product.name,
    sku: product.sku,
    url: `${baseUrl}/products/${product.slug}`,
    image: product.gallery,
    brandName: tenant.brandName,
    manufacturerName: tenant.legalName,
    description: product.summary,
    category: product.categoryName,
    additionalProperty: Object.entries(product.specs).map(([name, value]) => ({ name, value: String(value) })),
  })

  return (
    <div className="bg-[#0d131f] py-10 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }} />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-foreground">
            Products
          </Link>
          <span>/</span>
          <Link href={`/products?category=${encodeURIComponent(product.categorySlug)}`} className="hover:text-foreground">
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="font-mono font-semibold text-foreground">{product.sku}</span>
        </nav>

        <ProductDetailClient
          product={product}
          contact={{
            legalName: tenant.legalName,
            phone: tenant.contactPhone,
            email: tenant.contactEmail,
            address: tenant.address,
          }}
        />
      </div>
    </div>
  )
}
