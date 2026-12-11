'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import type { CertificationDocument } from '@/lib/site-data'
import { cn } from '@/lib/utils'

interface CertificateDocumentStripProps {
  documents: CertificationDocument[]
  compact?: boolean
}

export function CertificateDocumentStrip({ documents, compact = false }: CertificateDocumentStripProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? null : (prev + 1) % documents.length))
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev === null ? null : (prev - 1 + documents.length) % documents.length))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, documents.length])

  if (!documents.length) return null

  const currentDoc = activeIndex !== null ? documents[activeIndex] : null

  return (
    <>
      <div className={cn('grid grid-cols-2 gap-3', compact ? 'w-full sm:w-52 shrink-0' : 'w-full sm:w-80 shrink-0')}>
        {documents.map((doc, idx) => (
          <button
            key={doc.image}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left shadow-xs transition-all hover:border-emerald-500/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            aria-label={`View ${doc.label}`}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={doc.image}
                alt={doc.alt}
                loading="lazy"
                className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute right-1.5 bottom-1.5 inline-flex items-center gap-1 rounded bg-slate-900/75 px-1.5 py-0.5 text-[10px] font-medium text-white opacity-90 transition-opacity group-hover:opacity-100">
                <ZoomIn className="size-3" aria-hidden="true" />
                View
              </span>
            </div>
            <span className="truncate border-t border-slate-100 px-2 py-1.5 font-mono text-[10px] font-medium text-slate-600 group-hover:text-emerald-700">
              {doc.label}
            </span>
          </button>
        ))}
      </div>

      {currentDoc &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={currentDoc.label}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <div>
                  <p className="font-mono text-xs font-semibold text-emerald-700">UL Certificate E490306</p>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {currentDoc.label} ({(activeIndex ?? 0) + 1} / {documents.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="inline-flex size-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  aria-label="Close certificate preview"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-slate-100 p-3 sm:p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentDoc.image}
                  alt={currentDoc.alt}
                  className="max-h-[78vh] w-auto rounded border border-slate-200 bg-white object-contain shadow-sm"
                />
                {documents.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(((activeIndex ?? 0) - 1 + documents.length) % documents.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-md hover:bg-emerald-600 hover:text-white"
                      aria-label="Previous certificate page"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(((activeIndex ?? 0) + 1) % documents.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-md hover:bg-emerald-600 hover:text-white"
                      aria-label="Next certificate page"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
