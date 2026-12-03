'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FACILITY_ITEMS, FAQ_GROUPS } from '@/lib/site-data'

const GROUP_HIGHLIGHTS = [
  { metric: '89 Models · 9 Series', note: 'Custom extrusion cross-sections, CCT, voltage & cut lengths', facIndex: 1 },
  { metric: '100 m Standard MOQ', note: '50,000 m/mo automated capacity with volume pricing tiers', facIndex: 2 },
  { metric: '7-Day Sample Dispatch', note: 'Complimentary standard evaluation kits & pre-production proof', facIndex: 4 },
  { metric: 'EVERFINE 2m Sphere', note: 'Batch Ra > 80 / > 90, SDCM < 5 & pre-shipment inspection', facIndex: 0 },
  { metric: '15-Day Mass Lead Time', note: 'Export-grade packaging & OEM/ODM private labeling support', facIndex: 3 },
]

export function FaqSectionClient() {
  const [activeGroupIdx, setActiveGroupIdx] = useState(0)
  const activeGroup = FAQ_GROUPS[activeGroupIdx] ?? FAQ_GROUPS[0]
  const highlight = GROUP_HIGHLIGHTS[activeGroupIdx] ?? GROUP_HIGHLIGHTS[0]
  const featuredFac = FACILITY_ITEMS[highlight.facIndex] ?? FACILITY_ITEMS[0]

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left: Sticky Kunshan Plant & Live Proof Showcase */}
      <div className="lg:sticky lg:top-24 lg:col-span-5">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">
          Kunshan Plant &amp; Procurement FAQ
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
          Inside No. 38 Weijing Road
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          Two continuous silicone co-extrusion lines, SMT mounting, thermal curing, and finished staging for 15-day order turnarounds.
        </p>

        {/* Active Spotlight Facility Card synchronized with active FAQ tab */}
        <div className="mt-6 overflow-hidden rounded-xl border border-emerald-500/30 bg-[#0d131f] shadow-[0_0_32px_rgba(16,185,129,0.08)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06090f]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={featuredFac.image}
              src={featuredFac.image}
              alt={featuredFac.title}
              loading="lazy"
              className="h-full w-full object-cover transition-opacity duration-300"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d131f] via-[#0d131f]/60 to-transparent" />
            <span className="absolute left-3 top-3 rounded-full border border-emerald-400/30 bg-[#070a0f]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-300 backdrop-blur-md">
              {featuredFac.step}
            </span>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white">{featuredFac.title}</p>
              <span className="font-mono text-[11px] font-semibold text-emerald-400">{highlight.metric}</span>
            </div>
            <p className="mt-1.5 flex items-start gap-2 text-xs leading-relaxed text-slate-300">
              <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{highlight.note}</span>
            </p>
          </div>
        </div>

        {/* Interactive 4-Thumbnail Facility Strip */}
        <div className="mt-3 grid grid-cols-4 gap-2">
          {FACILITY_ITEMS.slice(0, 4).map((fac, idx) => {
            const isSelected = fac.image === featuredFac.image
            return (
              <button
                key={fac.step}
                type="button"
                onClick={() => {
                  const matchIdx = GROUP_HIGHLIGHTS.findIndex((h) => h.facIndex === idx)
                  if (matchIdx >= 0) setActiveGroupIdx(matchIdx)
                }}
                className={cn(
                  'group overflow-hidden rounded-lg border text-left transition-all',
                  isSelected
                    ? 'border-emerald-400 ring-1 ring-emerald-400/40'
                    : 'border-white/10 opacity-75 hover:border-white/30 hover:opacity-100',
                )}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#06090f]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fac.image} alt={fac.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
              </button>
            )
          })}
        </div>

        <Link
          href="/about"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
        >
          Full Factory &amp; Equipment Tour
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Right: 5 Category Tabs + Clean Accordion for All 25 Verified FAQs */}
      <div className="lg:col-span-7">
        <div
          className="flex flex-wrap gap-2 pb-4"
          role="tablist"
          aria-label="Procurement FAQ categories"
        >
          {FAQ_GROUPS.map((grp, idx) => {
            const active = idx === activeGroupIdx
            return (
              <button
                key={grp.group}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGroupIdx(idx)}
                className={cn(
                  'rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all',
                  active
                    ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.16)]'
                    : 'border-white/10 bg-[#0b111c] text-slate-400 hover:border-white/25 hover:text-white',
                )}
              >
                {grp.group} ({grp.items.length})
              </button>
            )
          })}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0b111c]/95">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
              {activeGroup.group}
            </h3>
            <span className="font-mono text-[11px] text-slate-400">
              {activeGroup.items.length} Questions · 25 Total Across 5 Topics
            </span>
          </div>
          <div className="divide-y divide-white/10">
            {activeGroup.items.map((item, idx) => (
              <details
                key={`${activeGroup.group}-${item.q}`}
                className="group px-5 py-4"
                open={idx < 2}
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold text-white transition-colors hover:text-emerald-300">
                  <span>{item.q}</span>
                  <span className="font-mono text-sm text-slate-400 group-open:hidden">+</span>
                  <span className="hidden font-mono text-sm text-emerald-400 group-open:inline">−</span>
                </summary>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
