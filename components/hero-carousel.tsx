'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HERO_SLIDES } from '@/lib/site-data'
import { HeroOpticalOverlay } from '@/components/hero-optical-overlay'

interface HeroCarouselProps {
  overrideEyebrow?: string
  overrideHeadline?: string
  overrideSupporting?: string
  overridePrimaryLabel?: string
  headlineStyle?: CSSProperties
  supportingStyle?: CSSProperties
}

export function HeroCarousel({
  overrideEyebrow,
  overrideHeadline,
  overrideSupporting,
  overridePrimaryLabel,
  headlineStyle,
  supportingStyle,
}: HeroCarouselProps) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const go = useCallback((n: number) => setIndex((n + HERO_SLIDES.length) % HERO_SLIDES.length), [])

  useEffect(() => {
    if (!playing || hovered || reduced) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), 7000)
    return () => window.clearInterval(id)
  }, [playing, hovered, reduced])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured capabilities"
      className="relative border-b border-slate-200 bg-slate-900"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      <div className="grid">
        {HERO_SLIDES.map((s, i) => {
          const active = i === index
          const onDark = s.safeZone === 'left'
          const Heading = i === 0 ? 'h1' : 'h2'
          const eyebrow = i === 0 && overrideEyebrow ? overrideEyebrow : s.eyebrow
          const headline = i === 0 && overrideHeadline ? overrideHeadline : s.headline
          const supporting = i === 0 && overrideSupporting ? overrideSupporting : s.supporting
          const ctaLabel = i === 0 && overridePrimaryLabel ? overridePrimaryLabel : s.ctaLabel

          return (
            <article
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${HERO_SLIDES.length}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                'relative col-start-1 row-start-1 transition-opacity duration-700 motion-reduce:transition-none',
                active ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0',
              )}
            >
              {/* Full-bleed 2.4:1 artwork with bright clarity + subtle localized text scrim */}
              <div className="relative aspect-[2.4/1] w-full overflow-hidden bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  width={3840}
                  height={1600}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className="block h-full w-full object-cover brightness-[1.14] contrast-[1.03] saturate-[1.06]"
                />
                {/* Photo-aligned architectural DMX512 LED light-packet & neon trace overlay */}
                {active && !reduced ? <HeroOpticalOverlay slideIndex={i} /> : null}
                {onDark ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 hidden w-[56%] bg-gradient-to-r from-slate-950/65 via-slate-950/32 to-transparent lg:block"
                  />
                ) : null}
                {onDark ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950/25 to-transparent"
                  />
                ) : null}
                {/* Subtle 1px bottom hairline LED trace */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden">
                  <div className="hero-edge-beam h-full w-[36%] bg-[linear-gradient(90deg,transparent_0%,rgba(16,185,129,0.4)_30%,rgba(167,243,208,0.95)_52%,rgba(56,189,248,0.65)_75%,transparent_100%)]" />
                </div>
              </div>

              {/* Desktop safe-zone overlay / Mobile clean below-image card */}
              <div
                className={cn(
                  !active && 'hidden',
                  active && (onDark ? 'bg-slate-900' : 'bg-white'),
                  active && 'px-4 pb-6 pt-5 md:px-8',
                  active && 'lg:absolute lg:inset-y-0 lg:flex lg:items-center lg:bg-transparent lg:p-0',
                  s.safeZone === 'left' ? 'lg:left-[9%] lg:w-[42%]' : 'lg:left-[57%] lg:right-[4%]',
                )}
              >
                <div className="max-w-xl">
                  <p
                    className={cn(
                      'font-mono text-[11px] font-semibold uppercase tracking-[0.18em]',
                      onDark
                        ? 'text-emerald-200 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]'
                        : 'text-emerald-700',
                    )}
                  >
                    {eyebrow}
                  </p>
                  <Heading
                    style={i === 0 ? headlineStyle : undefined}
                    className={cn(
                      'hq-typography mt-2 text-balance font-semibold leading-[1.12] tracking-tight',
                      onDark
                        ? 'text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]'
                        : 'text-slate-900',
                      'text-2xl md:text-3xl lg:text-[44px]',
                    )}
                  >
                    {headline}
                  </Heading>
                  <p
                    style={i === 0 ? supportingStyle : undefined}
                    className={cn(
                      'hq-typography mt-3 text-pretty leading-relaxed',
                      onDark
                        ? 'text-slate-100 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]'
                        : 'text-slate-700',
                      'text-sm md:text-base lg:text-[18px]',
                    )}
                  >
                    {supporting}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={s.ctaHref}
                      tabIndex={active ? 0 : -1}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg transition-all hover:bg-emerald-400"
                    >
                      {ctaLabel}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Physical barriered slide controls */}
      <div className="border-t border-white/10 bg-slate-900 px-4 py-2.5 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-4 lg:z-20 lg:border-0 lg:bg-transparent lg:p-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between lg:justify-center">
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-900/75 px-2.5 py-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="inline-flex size-8 items-center justify-center rounded-full text-slate-200 transition-colors hover:text-emerald-400"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose slide">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show slide ${i + 1}`}
                  onClick={() => go(i)}
                  className={cn(
                    'h-1.5 rounded-full transition-all',
                    i === index ? 'w-7 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.65)]' : 'w-3.5 bg-slate-600 hover:bg-slate-400',
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="inline-flex size-8 items-center justify-center rounded-full text-slate-200 transition-colors hover:text-emerald-400"
            >
              <ChevronRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
              className="inline-flex size-8 items-center justify-center rounded-full text-slate-200 transition-colors hover:text-emerald-400"
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            </button>
          </div>
          <span className="font-mono text-xs text-slate-400 lg:hidden">
            {index + 1} / {HERO_SLIDES.length}
          </span>
        </div>
      </div>
    </section>
  )
}
