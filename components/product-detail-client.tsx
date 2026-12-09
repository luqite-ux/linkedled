'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Expand, Mail, MapPin, Phone, Printer, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { RfqQuoteForm } from '@/components/rfq-quote-form'
import type { ProductRecord } from '@/lib/data-backend'

interface ProductContactInfo {
  legalName: string
  phone: string
  email: string
  address: string
}

export function ProductDetailClient({
  product,
  contact,
}: {
  product: ProductRecord
  contact?: ProductContactInfo
}) {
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
              'relative aspect-square w-full overflow-hidden rounded-xl border border-slate-200 shadow-sm',
              images[activeImg].includes('/pdf-products/') && !images[activeImg].includes('-v2.') ? 'bg-white p-6' : 'bg-[#f6f8fb] p-0',
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[activeImg]}
              alt={`${product.name} primary product image`}
              loading="eager"
              fetchPriority="high"
              className={cn(
                'block h-full w-full cursor-zoom-in',
                images[activeImg].includes('/pdf-products/') && !images[activeImg].includes('-v2.') ? 'object-contain' : 'object-cover',
              )}
              onClick={() => openLightbox(activeImg)}
            />
            <button
              type="button"
              onClick={() => openLightbox(activeImg)}
              aria-label="Open full-size image lightbox"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-800 shadow-sm hover:border-emerald-600 hover:text-emerald-700"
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
                    'aspect-square overflow-hidden rounded-lg border bg-white p-2',
                    activeImg === i ? 'border-emerald-600 ring-1 ring-emerald-600' : 'border-slate-200 hover:border-slate-400',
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
            <span className="rounded border border-emerald-600/30 bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
              SKU: {product.sku}
            </span>
            <Link
              href={`/products?category=${encodeURIComponent(product.categorySlug)}`}
              className="text-slate-600 hover:text-slate-900"
            >
              {product.categoryName}
            </Link>
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">{product.name}</h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{product.overview}</p>

          {product.features.length > 0 ? (
            <ul className="mt-6 space-y-2.5 border-y border-slate-200 py-5">
              {product.features.map((f, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-4 text-xs shadow-sm">
            <div>
              <dt className="font-mono uppercase tracking-[0.12em] text-slate-500">Minimum Order</dt>
              <dd className="mt-1 font-semibold text-slate-900">{product.moq}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-[0.12em] text-slate-500">Quality Standards</dt>
              <dd className="mt-1 font-semibold text-slate-900">{product.standard}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3 print:hidden">
            <a
              href="#pdp-rfq"
              className="inline-flex h-11 items-center justify-center rounded-md bg-emerald-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              Request Quotation for {product.sku}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-emerald-600 hover:text-emerald-700"
            >
              <Printer className="size-4" aria-hidden="true" />
              Print / Save Spec Sheet
            </button>
          </div>
        </div>
      </div>

      {/* Technical Specifications Table */}
      <div className="mt-14 border-t border-slate-200 pt-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">Engineering Specifications</h2>
            <p className="mt-1 text-sm text-slate-600">
              Verified optical, mechanical, and electrical parameters mapped directly from KunShan LinkedLED engineering documentation.
            </p>
            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <tbody>
                  {Object.entries(product.specs).map(([k, v]) => (
                    <tr key={k} className="border-b border-slate-100 last:border-b-0">
                      <th className="w-2/5 bg-slate-50 px-4 py-3 font-medium text-slate-600">{k}</th>
                      <td className="px-4 py-3 font-mono text-xs font-medium text-slate-900">{String(v)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {product.applications.length > 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-base font-semibold text-slate-900">Target Applications</h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-slate-600">
                  {product.applications.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {product.advantages.length > 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-base font-semibold text-slate-900">OEM Production Advantages</h2>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-slate-600">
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
        <div className="mt-14 border-t border-slate-200 pt-12">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">Product Visual Details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {extraImages.map((src, idx) => (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => openLightbox(idx + 3)}
                className="aspect-square overflow-hidden rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm hover:border-emerald-600"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${product.name} detail ${idx + 1}`} className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Direct Product RFQ Form */}
      <div id="pdp-rfq" className="mt-16 border-t border-slate-200 pt-12 print:hidden">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Direct Factory Inquiry</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                Request Sample or OEM Quote for {product.sku}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Share your required run length, input voltage, target wavelength, or mounting CAD drawing. Standard samples ship within 7 days; bulk OEM schedules ship within 15 days.
              </p>
            </div>

            {/* Selected Model Quick-Summary Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                <div className="size-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-[#f6f8fb]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className={cn(
                      'block h-full w-full',
                      product.image.includes('/pdf-products/') && !product.image.includes('-v2.') ? 'object-contain p-1.5 bg-white' : 'object-cover',
                    )}
                  />
                </div>
                <div className="min-w-0">
                  <span className="inline-flex rounded border border-emerald-600/30 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                    SKU · {product.sku}
                  </span>
                  <p className="mt-1 truncate text-sm font-semibold text-slate-900">{product.name}</p>
                  <p className="truncate text-xs text-slate-500">{product.categoryName}</p>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">Standard MOQ</dt>
                  <dd className="mt-1 font-semibold text-slate-900">100 m / spec</dd>
                </div>
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">Sample Dispatch</dt>
                  <dd className="mt-1 font-semibold text-emerald-700">7 Days</dd>
                </div>
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">Bulk OEM Lead</dt>
                  <dd className="mt-1 font-semibold text-slate-900">15 Days</dd>
                </div>
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">Optical QC</dt>
                  <dd className="mt-1 font-semibold text-slate-900">EVERFINE &lt; 5 SDCM</dd>
                </div>
              </dl>

              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                  <span>Custom cut lengths, lead-wire specs &amp; molded IP67 end-cap assembly</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                  <span>IES photometric data &amp; pre-production sample validation before mass run</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                  <span>CE, RoHS, cUL/UL, ISO 9001:2015 &amp; IATF 16949 factory documentation</span>
                </li>
              </ul>
            </div>

            {contact ? (
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs shadow-sm">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                  Kunshan Engineering Sales Desk
                </p>
                <div className="mt-3 space-y-2 text-slate-600">
                  <div className="flex items-center gap-2.5">
                    <Phone className="size-3.5 shrink-0 text-emerald-600" />
                    <span className="font-mono font-medium text-slate-900">{contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="size-3.5 shrink-0 text-emerald-600" />
                    <span className="font-medium text-slate-900">{contact.email}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                    <span className="leading-relaxed text-slate-600">{contact.address}</span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
          <div className="min-w-0 lg:col-span-7">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col items-center rounded-xl border border-slate-200 bg-white p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close expanded preview"
              className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 hover:border-emerald-600"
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
                  className="inline-flex size-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 hover:border-emerald-600"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <span className="font-mono text-xs text-slate-500">
                  {lightboxIndex + 1} / {allLightboxImages.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((i) => (i + 1) % allLightboxImages.length)}
                  aria-label="Next image"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 hover:border-emerald-600"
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
