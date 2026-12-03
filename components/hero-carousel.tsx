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
      className="relative border-b border-white/10 bg-[#070a0f]"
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
              {/* Full-bleed 2.4:1 artwork with zero distortion + optical dark edge blending */}
              <div className="relative aspect-[2.4/1] w-full overflow-hidden bg-[#070a0f]">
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
                {/* Optical Flow Layer 1: Breathing ambient LED luminance aura */}
                <div
                  aria-hidden="true"
                  className={cn(
                    'hero-aura-breathe pointer-events-none absolute inset-0 mix-blend-screen',
                    i === 0
                      ? 'bg-[radial-gradient(ellipse_48%_56%_at_76%_62%,rgba(16,185,129,0.34)_0%,rgba(56,189,248,0.14)_45%,transparent_75%)]'
                      : i === 1
                        ? 'bg-[radial-gradient(ellipse_50%_58%_at_34%_56%,rgba(56,189,248,0.28)_0%,rgba(16,185,129,0.2)_38%,rgba(192,132,252,0.16)_62%,transparent_80%)]'
                        : 'bg-[radial-gradient(ellipse_50%_58%_at_70%_54%,rgba(16,185,129,0.28)_0%,rgba(245,158,11,0.18)_42%,rgba(232,121,249,0.18)_66%,transparent_82%)]',
                  )}
                />
                {/* Optical Flow Layer 2: Diagonal optical prism sheen sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
                >
                  <div
                    className={cn(
                      'hero-optical-sweep absolute -inset-y-12 left-0 w-[44%]',
                      i === 0
                        ? 'bg-[linear-gradient(108deg,transparent_18%,rgba(16,185,129,0.16)_42%,rgba(226,252,244,0.28)_50%,rgba(56,189,248,0.16)_58%,transparent_82%)]'
                        : 'bg-[linear-gradient(108deg,transparent_16%,rgba(245,158,11,0.16)_36%,rgba(16,185,129,0.24)_48%,rgba(255,255,255,0.26)_52%,rgba(192,132,252,0.2)_64%,transparent_84%)]',
                    )}
                  />
                </div>
                {onDark ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#050910]/90 via-[#061816]/52 to-transparent lg:block"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden bg-gradient-to-l from-[#070a0f] via-[#070a0f]/92 to-transparent lg:block"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070a0f] to-transparent"
                />
                {/* Optical Flow Layer 3: Linear LED light-trace gliding along the bottom border */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
                  <div className="hero-edge-beam h-full w-[42%] bg-[linear-gradient(90deg,transparent_0%,rgba(16,185,129,0.35)_25%,rgba(167,243,208,0.95)_50%,rgba(56,189,248,0.75)_72%,transparent_100%)] shadow-[0_0_14px_rgba(16,185,129,0.9)]" />
                </div>
              </div>

              {/* Desktop safe-zone overlay / Mobile clean below-image dark card */}
              <div
                className={cn(
                  !active && 'hidden',
                  active && 'bg-[#070a0f] px-4 pb-6 pt-5 md:px-8',
                  active && 'lg:absolute lg:inset-y-0 lg:flex lg:items-center lg:bg-transparent lg:p-0',
                  s.safeZone === 'left' ? 'lg:left-[5%] lg:w-[44%]' : 'lg:left-[55%] lg:right-[5%]',
                )}
              >
                <div className="max-w-xl">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">
                    {eyebrow}
                  </p>
                  <Heading
                    style={i === 0 ? headlineStyle : undefined}
                    className={cn(
                      'hq-typography mt-2 text-balance font-semibold leading-[1.12] tracking-tight text-white',
                      'text-2xl md:text-3xl lg:text-[44px]',
                    )}
                  >
                    {headline}
                  </Heading>
                  <p
                    style={i === 0 ? supportingStyle : undefined}
                    className={cn(
                      'hq-typography mt-3 text-pretty leading-relaxed text-slate-300',
                      'text-sm md:text-base lg:text-[18px]',
                    )}
                  >
                    {supporting}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={s.ctaHref}
                      tabIndex={active ? 0 : -1}
                      className="relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.34)] transition-all hover:bg-emerald-400"
                    >
                      <span
                        aria-hidden="true"
                        className="hero-cta-glint pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                      />
                      <span className="relative z-10">{ctaLabel}</span>
                      <ArrowRight className="relative z-10 size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Physical barriered slide controls */}
      <div className="border-t border-white/10 bg-[#070a0f] px-4 py-2.5 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-4 lg:z-20 lg:border-0 lg:bg-transparent lg:p-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between lg:justify-center">
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0d131f]/88 px-2.5 py-1 backdrop-blur-md">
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
