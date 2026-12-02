'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HERO_SLIDES } from '@/lib/site-data'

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
      className="relative border-b border-neutral-200 bg-white"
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
              {/* Full-bleed 2.4:1 artwork with zero distortion */}
              <div className="relative aspect-[2.4/1] w-full overflow-hidden bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  width={3840}
                  height={1600}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className="h-full w-full object-cover"
                />
                {onDark ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#042f2e]/78 via-[#064e3b]/36 to-transparent lg:block"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden bg-gradient-to-l from-white/95 via-white/75 to-transparent lg:block"
                  />
                )}
              </div>

              {/* Desktop safe-zone overlay / Mobile clean below-image white card — never show inactive overlay text */}
              <div
                className={cn(
                  !active && 'hidden',
                  active && 'bg-white px-4 pb-6 pt-5 md:px-8',
                  active && 'lg:absolute lg:inset-y-0 lg:flex lg:items-center lg:bg-transparent lg:p-0',
                  s.safeZone === 'left' ? 'lg:left-[5%] lg:w-[44%]' : 'lg:left-[55%] lg:right-[5%]',
                )}
              >
                <div className="max-w-xl">
                  <p
                    className={cn(
                      'font-mono text-[11px] uppercase tracking-[0.18em]',
                      onDark ? 'text-primary lg:text-emerald-200' : 'text-primary',
                    )}
                  >
                    {eyebrow}
                  </p>
                  <Heading
                    style={i === 0 ? headlineStyle : undefined}
                    className={cn(
                      'hq-typography mt-2 text-balance font-semibold leading-[1.12] tracking-tight text-foreground',
                      'text-2xl md:text-3xl lg:text-[clamp(1.75rem,2.7vw,3.1rem)]',
                      onDark && 'lg:text-white',
                    )}
                  >
                    {headline}
                  </Heading>
                  <p
                    style={i === 0 ? supportingStyle : undefined}
                    className={cn(
                      'hq-typography mt-3 text-pretty leading-relaxed text-muted-foreground',
                      'text-sm md:text-base lg:text-[clamp(0.9rem,1.05vw,1.125rem)]',
                      onDark ? 'lg:text-white/92' : 'lg:text-foreground',
                    )}
                  >
                    {supporting}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={s.ctaHref}
                      tabIndex={active ? 0 : -1}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap',
                        onDark
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90 lg:bg-white lg:text-primary lg:hover:bg-white/90'
                          : 'bg-primary text-primary-foreground hover:bg-primary/90',
                      )}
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

      {/* Physical barriered slide controls — cleanly separated from slide text on mobile and anchored at lower strip on desktop */}
      <div className="border-t border-neutral-200 bg-white px-4 py-2.5 lg:border-0 lg:bg-transparent lg:p-0 lg:pointer-events-none lg:absolute lg:bottom-4 lg:inset-x-0 lg:z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between lg:justify-center">
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-2.5 py-1">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="inline-flex size-8 items-center justify-center rounded-full text-foreground transition-colors hover:text-primary"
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
                    i === index ? 'w-7 bg-primary' : 'w-3.5 bg-neutral-300 hover:bg-neutral-400',
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="inline-flex size-8 items-center justify-center rounded-full text-foreground transition-colors hover:text-primary"
            >
              <ChevronRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
              className="inline-flex size-8 items-center justify-center rounded-full text-foreground transition-colors hover:text-primary"
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            </button>
          </div>
          <span className="font-mono text-xs text-muted-foreground lg:hidden">
            {index + 1} / {HERO_SLIDES.length}
          </span>
        </div>
      </div>
    </section>
  )
}
