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
      <div className="flex flex-col gap-5 border-b border-white/10 pb-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SKU, cross-section, pitch, or IP rating..."
              aria-label="Search product catalog"
              className="h-11 w-full rounded-md border border-white/15 bg-[#070c14] pl-9 pr-9 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            Displaying <span className="font-semibold text-foreground">{filtered.length}</span> / {products.length} Models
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
                ? 'border-primary bg-primary font-semibold text-primary-foreground'
                : 'border-white/10 bg-[#0d131f]/90 text-muted-foreground hover:border-white/15 hover:text-foreground',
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
                    ? 'border-primary bg-primary font-semibold text-primary-foreground'
                    : 'border-white/10 bg-[#0d131f]/90 text-muted-foreground hover:border-white/15 hover:text-foreground',
                )}
              >
                {cat.name} ({count})
              </button>
            )
          })}
        </div>

        {activeCategoryObj ? (
          <div className="rounded-md border border-white/10 bg-[#0d131f]/90 p-4">
            <h2 className="text-base font-semibold text-foreground">{activeCategoryObj.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{activeCategoryObj.description}</p>
          </div>
        ) : null}
      </div>

      {/* Product Grid — always rendered opacity:1 without any observer-hiding lock */}
      {filtered.length === 0 ? (
        <div className="my-14 rounded-lg border border-white/10 bg-[#0d131f]/90 p-10 text-center">
          <p className="text-base font-semibold text-foreground">No matching models found</p>
          <p className="mt-2 text-sm text-muted-foreground">Try clearing filters or submit a custom OEM drawing via Contact.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all')
              setQuery('')
            }}
            className="mt-4 rounded-md border border-white/15 bg-[#070c14] px-4 py-2 text-sm font-medium text-foreground hover:border-primary"
          >
            Reset Catalog Filter
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => {
            const specEntries = Object.entries(product.specs).slice(0, 3)
            return (
              <li key={product.slug} className="h-full">
                <article className="flex h-full flex-col rounded-lg border border-white/10 bg-[#0d131f]/90 transition-all hover:-translate-y-1 hover:border-primary/50">
                  <Link
                    href={`/products/${product.slug}`}
                    className={cn(
                      'block aspect-square w-full overflow-hidden rounded-t-lg border-b border-white/10 bg-white',
                      product.image.includes('/pdf-products/') ? 'p-4' : 'p-0',
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={`${product.name} studio photo`}
                      loading="lazy"
                      className={cn(
                        'h-full w-full transition-transform duration-300 hover:scale-[1.03]',
                        product.image.includes('/pdf-products/') ? 'object-contain' : 'object-cover',
                      )}
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                        {product.sku}
                      </span>
                      <span className="truncate text-[11px] text-muted-foreground">{product.categoryName}</span>
                    </div>
                    <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-foreground">
                      <Link href={`/products/${product.slug}`} className="hover:text-primary">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{product.summary}</p>

                    {specEntries.length > 0 ? (
                      <dl className="mt-3 space-y-1 border-t border-white/10 pt-3 text-[11px]">
                        {specEntries.map(([k, v]) => (
                          <div key={k} className="flex justify-between gap-2">
                            <dt className="truncate text-muted-foreground">{k}</dt>
                            <dd className="shrink-0 font-mono font-medium text-foreground">{String(v).slice(0, 26)}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    <div className="mt-auto pt-4">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex w-full items-center justify-between rounded-md border border-white/10 bg-[#0d131f]/90 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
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
