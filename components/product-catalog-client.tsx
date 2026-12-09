'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CategoryRecord, ProductRecord } from '@/lib/data-backend'

interface ProductCatalogClientProps {
  categories: CategoryRecord[]
  products: ProductRecord[]
  initialCategory?: string
}

export function ProductCatalogClient({ categories, products, initialCategory = 'all' }: ProductCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false
      if (!q) return true
      const hay = `${p.sku} ${p.name} ${p.categoryName} ${p.summary} ${Object.values(p.specs).join(' ')}`.toLowerCase()
      return hay.includes(q)
    })
  }, [products, selectedCategory, query])

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory)

  return (
    <div>
      {/* Search & Category Filter Toolbar */}
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SKU, cross-section, pitch, or IP rating..."
              aria-label="Search product catalog"
              className="h-11 w-full rounded-md border border-slate-300 bg-white pl-9 pr-9 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>
          <p className="font-mono text-xs text-slate-500">
            Displaying <span className="font-semibold text-slate-900">{filtered.length}</span> / {products.length} Models
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap',
              selectedCategory === 'all'
                ? 'border-emerald-600 bg-emerald-600 font-semibold text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-500/50 hover:text-slate-900',
            )}
          >
            All Series ({products.length})
          </button>
          {categories.map((cat) => {
            const count = products.filter((p) => p.categorySlug === cat.slug).length
            const active = selectedCategory === cat.slug
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.slug)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap',
                  active
                    ? 'border-emerald-600 bg-emerald-600 font-semibold text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-500/50 hover:text-slate-900',
                )}
              >
                {cat.name} ({count})
              </button>
            )
          })}
        </div>

        {activeCategoryObj ? (
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">{activeCategoryObj.name}</h2>
            <p className="mt-1 text-sm text-slate-600">{activeCategoryObj.description}</p>
          </div>
        ) : null}
      </div>

      {/* Product Grid — always rendered opacity:1 without any observer-hiding lock */}
      {filtered.length === 0 ? (
        <div className="my-14 rounded-lg border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-base font-semibold text-slate-900">No matching models found</p>
          <p className="mt-2 text-sm text-slate-600">Try clearing filters or submit a custom OEM drawing via Contact.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all')
              setQuery('')
            }}
            className="mt-4 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:border-emerald-600 hover:text-emerald-700"
          >
            Reset Catalog Filter
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => {
            const specEntries = Object.entries(product.specs).slice(0, 3)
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
                      alt={`${product.name} studio photo`}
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
                      <span className="truncate text-[11px] text-slate-500">{product.categoryName}</span>
                    </div>
                    <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-slate-900">
                      <Link href={`/products/${product.slug}`} className="hover:text-emerald-700">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">{product.summary}</p>

                    {specEntries.length > 0 ? (
                      <dl className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-[11px]">
                        {specEntries.map(([k, v]) => (
                          <div key={k} className="flex justify-between gap-2">
                            <dt className="truncate text-slate-500">{k}</dt>
                            <dd className="shrink-0 font-mono font-medium text-slate-800">{String(v).slice(0, 26)}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    <div className="mt-auto pt-4">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex w-full items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
                      >
                        View Datasheet & Quote
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
