'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { prefillQuote } from '@/lib/quote-bus'
import type { CategoryRecord, ProductRecord } from '@/lib/data-backend'

interface HomeProductPreviewProps {
  categories: CategoryRecord[]
  products: ProductRecord[]
}

export function HomeProductPreview({ categories, products }: HomeProductPreviewProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>('all')

  const displayed = useMemo(() => {
    if (selectedSlug === 'all') {
      const featured = products.filter((p) => p.isFeatured)
      if (featured.length >= 8) return featured.slice(0, 8)
      // Representative spread across categories
      const seen = new Set<string>()
      const picked: ProductRecord[] = []
      for (const p of products) {
        if (!seen.has(p.categorySlug)) {
          seen.add(p.categorySlug)
          picked.push(p)
        }
        if (picked.length >= 8) break
      }
      if (picked.length < 8) {
        for (const p of products) {
          if (!picked.some((x) => x.slug === p.slug)) picked.push(p)
          if (picked.length >= 8) break
        }
      }
      return picked
    }
    return products.filter((p) => p.categorySlug === selectedSlug).slice(0, 8)
  }, [products, selectedSlug])

  return (
    <div className="mt-10">
      {/* Category filter bar */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter featured products by series">
        <button
          type="button"
          role="tab"
          aria-selected={selectedSlug === 'all'}
          onClick={() => setSelectedSlug('all')}
          className={cn(
            'rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap',
            selectedSlug === 'all'
              ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
              : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-500/50 hover:text-slate-900',
          )}
        >
          Featured Highlights ({products.length})
        </button>
        {categories.map((cat) => {
          const count = products.filter((p) => p.categorySlug === cat.slug).length
          const active = selectedSlug === cat.slug
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedSlug(cat.slug)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap',
                active
                  ? 'border-emerald-600 bg-emerald-600 text-white font-semibold shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-500/50 hover:text-slate-900',
              )}
            >
              {cat.name} ({count})
            </button>
          )
        })}
      </div>

      {/* Equal-height 1:1 product card grid */}
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {displayed.map((product) => {
          const quickDims =
            product.specs['Cross-Section / Width'] ||
            product.specs['Dimensions'] ||
            product.specs['Pixel Pitch'] ||
            ''
          const quickIp =
            product.specs['Ingress Protection'] ||
            product.specs['Transmittance'] ||
            ''
          const isContainPdf = product.image.includes('/pdf-products/') && !product.image.includes('-v2.')
          return (
            <li key={product.slug} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-md">
                <Link
                  href={`/products/${product.slug}`}
                  className={cn(
                    'block aspect-square w-full overflow-hidden',
                    isContainPdf ? 'bg-white p-3' : 'bg-[#f6f8fb] p-0',
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={`${product.name} product view`}
                    loading="lazy"
                    className={cn(
                      'block h-full w-full transition-transform duration-300 hover:scale-[1.03]',
                      isContainPdf ? 'object-contain' : 'object-cover',
                    )}
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-700">
                      {product.sku}
                    </span>
                    {quickIp ? (
                      <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600">
                        {quickIp}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-slate-900">
                    <Link href={`/products/${product.slug}`} className="hover:text-emerald-700">
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">{product.summary}</p>

                  {quickDims ? (
                    <p className="mt-3 font-mono text-[11px] text-slate-700">{quickDims}</p>
                  ) : null}

                  <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 hover:text-emerald-700"
                    >
                      Specifications
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => prefillQuote(`${product.sku} — ${product.name}`)}
                      className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      Quick RFQ
                    </button>
                  </div>
                </div>
              </article>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
        <p className="text-sm text-slate-600">
          Showing {displayed.length} of {products.length} engineering models across {categories.length} product series.
        </p>
        <Link
          href={selectedSlug === 'all' ? '/products' : `/products?category=${encodeURIComponent(selectedSlug)}`}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-emerald-600 hover:text-emerald-700"
        >
          View Full Catalog
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
