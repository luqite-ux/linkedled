'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Expand, Printer, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { RfqQuoteForm } from '@/components/rfq-quote-form'
import type { ProductRecord } from '@/lib/data-backend'

export function ProductDetailClient({ product }: { product: ProductRecord }) {
  const images = (product.gallery.length > 0 ? product.gallery : [product.image]).slice(0, 3)
  const extraImages = product.gallery.slice(3)
  const [activeImg, setActiveImg] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const allLightboxImages = product.gallery.length > 0 ? product.gallery : [product.image]
  const [lightboxIndex, setLightboxIndex] = useState(0)

  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i + 1) % allLightboxImages.length)
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i - 1 + allLightboxImages.length) % allLightboxImages.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen, allLightboxImages.length])

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx)
    setLightboxOpen(true)
  }

  return (
    <div className="bg-transparent">
      {/* Main Fold */}
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Primary Studio Square Stage (<=3 hero views) */}
        <div className="lg:col-span-6">
          <div
            className={cn(
              'relative aspect-square w-full overflow-hidden rounded-lg border border-white/10 bg-white',
              images[activeImg].includes('/pdf-products/') ? 'p-6' : 'p-0',
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[activeImg]}
              alt={`${product.name} primary product image`}
              loading="eager"
              fetchPriority="high"
              className={cn(
                'h-full w-full cursor-zoom-in',
                images[activeImg].includes('/pdf-products/') ? 'object-contain' : 'object-cover',
              )}
              onClick={() => openLightbox(activeImg)}
            />
            <button
              type="button"
              onClick={() => openLightbox(activeImg)}
              aria-label="Open full-size image lightbox"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#0d131f]/90 px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary"
            >
              <Expand className="size-3.5" />
              Zoom
            </button>
          </div>

          {images.length > 1 ? (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {images.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={cn(
                    'aspect-square overflow-hidden rounded-md border bg-white p-2',
                    activeImg === i ? 'border-primary ring-1 ring-primary' : 'border-white/10 hover:border-white/15',
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`${product.name} thumbnail ${i + 1}`} loading="lazy" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Engineering Overview & Actions */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded border border-primary/40 px-2.5 py-0.5 font-semibold text-primary">
              SKU: {product.sku}
            </span>
            <Link
              href={`/products?category=${encodeURIComponent(product.categorySlug)}`}
              className="text-muted-foreground hover:text-foreground"
            >
              {product.categoryName}
            </Link>
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{product.name}</h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{product.overview}</p>

          {product.features.length > 0 ? (
            <ul className="mt-6 space-y-2.5 border-y border-white/10 py-5">
              {product.features.map((f, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-lg border border-white/10 bg-[#0d131f]/90 p-4 text-xs">
            <div>
              <dt className="font-mono uppercase tracking-[0.12em] text-muted-foreground">Minimum Order</dt>
              <dd className="mt-1 font-semibold text-foreground">{product.moq}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-[0.12em] text-muted-foreground">Quality Standards</dt>
              <dd className="mt-1 font-semibold text-foreground">{product.standard}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3 print:hidden">
            <a
              href="#pdp-rfq"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Request Quotation for {product.sku}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-white/15 bg-[#070c14] px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Printer className="size-4" aria-hidden="true" />
              Print / Save Spec Sheet
            </button>
          </div>
        </div>
      </div>

      {/* Technical Specifications Table */}
      <div className="mt-14 border-t border-white/10 pt-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">Engineering Specifications</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Verified optical, mechanical, and electrical parameters mapped directly from KunShan LinkedLED engineering documentation.
            </p>
            <div className="mt-5 overflow-hidden rounded-lg border border-white/10 bg-[#0d131f]/90">
              <table className="w-full text-left text-sm">
                <tbody>
                  {Object.entries(product.specs).map(([k, v]) => (
                    <tr key={k} className="border-b border-white/10 last:border-b-0">
                      <th className="w-2/5 bg-[#0d131f] px-4 py-3 font-medium text-muted-foreground">{k}</th>
                      <td className="px-4 py-3 font-mono text-xs font-medium text-foreground">{String(v)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {product.applications.length > 0 ? (
              <div className="rounded-lg border border-white/10 bg-[#0d131f]/90 p-6">
                <h2 className="text-base font-semibold text-foreground">Target Applications</h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-muted-foreground">
                  {product.applications.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {product.advantages.length > 0 ? (
              <div className="rounded-lg border border-white/10 bg-[#0d131f]/90 p-6">
                <h2 className="text-base font-semibold text-foreground">OEM Production Advantages</h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-muted-foreground">
                  {product.advantages.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Additional Product Visual Details below main specs if >3 photos */}
      {extraImages.length > 0 ? (
        <div className="mt-14 border-t border-white/10 pt-12">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Product Visual Details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {extraImages.map((src, idx) => (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => openLightbox(idx + 3)}
                className="aspect-square overflow-hidden rounded-lg border border-white/10 bg-white p-4 text-left hover:border-primary"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${product.name} detail ${idx + 1}`} className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Direct Product RFQ Form */}
      <div id="pdp-rfq" className="mt-16 border-t border-white/10 pt-12 print:hidden">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Direct Factory Inquiry</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              Request Sample or OEM Quote for {product.sku}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Share your required run length, input voltage, target wavelength, or mounting CAD drawing. Standard samples ship within 7 days; bulk OEM schedules ship within 15 days.
            </p>
          </div>
          <div className="lg:col-span-7">
            <RfqQuoteForm
              formId={`pdp-${product.slug}`}
              defaultFamily={product.categoryName}
              sourcePage={`/products/${product.slug}`}
            />
          </div>
        </div>
      </div>

      {/* Lightbox Dialog */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded product image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col items-center rounded-lg border border-white/10 bg-[#0d131f]/90 p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close expanded preview"
              className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-[#0d131f]/90 text-foreground hover:border-primary"
            >
              <X className="size-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={allLightboxImages[lightboxIndex]}
              alt={`${product.name} zoom view`}
              className="max-h-[75vh] w-full object-contain p-4"
            />
            {allLightboxImages.length > 1 ? (
              <div className="mt-2 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setLightboxIndex((i) => (i - 1 + allLightboxImages.length) % allLightboxImages.length)}
                  aria-label="Previous image"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-[#0d131f]/90 text-foreground hover:border-primary"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <span className="font-mono text-xs text-muted-foreground">
                  {lightboxIndex + 1} / {allLightboxImages.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((i) => (i + 1) % allLightboxImages.length)}
                  aria-label="Next image"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-[#0d131f]/90 text-foreground hover:border-primary"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
