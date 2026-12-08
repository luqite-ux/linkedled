import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Building2 } from 'lucide-react'
import { CASES, INDUSTRIES, PARTNERS, R2 } from '@/lib/site-data'
import { RevealSection } from '@/components/reveal-section'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const custom = await siteContentMetadata('/cases', 'en')
  return {
    title: custom.title || 'Installed Facades & OEM Illumination Cases',
    description:
      custom.description ||
      'Architectural optoelectronic media facades, illuminated canopies, waterfront glazing, and OEM lighting programs for elevator and appliance brands.',
    alternates: { canonical: '/cases' },
    ...(custom.robots ? { robots: custom.robots } : {}),
  }
}

const ARCH_GALLERY = [
  { label: 'P4 Fine-Pitch Indoor Partition', pitch: '85% Clarity', src: R2.glassP04 },
  { label: 'P6 Commercial Display Glazing', pitch: '89% Clarity', src: R2.glassP06 },
  { label: 'P8 Flagship Interior Media Wall', pitch: '90% Clarity', src: R2.glassP08 },
  { label: 'P10 Atrium Media Curtain Glass', pitch: '93% Clarity', src: R2.glassP10 },
  { label: 'P16 Architectural Pavilion Day View', pitch: '95% Clarity', src: R2.glassP16Day },
  { label: 'P25 Large-Span Building Facade', pitch: '98% Clarity', src: R2.glassP25 },
  { label: 'P30 Transparent Skybridge Span', pitch: '98%+ Clarity', src: R2.glassP30 },
  { label: 'P50 Architectural Exterior Envelope', pitch: '99% Clarity', src: R2.glassP50 },
  { label: 'Static Sculptural Patterned Glass', pitch: 'Custom Etch', src: R2.glassSculptural },
  { label: 'Static Laminated Interior Panels', pitch: 'Custom Etch', src: R2.glassEtched },
]

export default async function CasesPage() {
  const snapshot = await getSiteContent('en')

  return (
    <div data-hq-content-version={snapshot?.version ?? undefined} className="bg-transparent">
      <section className="border-b border-white/10 bg-[#080d16]/80 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Architectural Cases &amp; OEM Sectors</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Installed Facades, Transit &amp; OEM Illumination Programs
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            From P4–P60 laminated optoelectronic curtain glass to precision-extruded silicone strips integrated inside elevators, white appliances, and automotive interiors.
          </p>
        </div>
      </section>

      <RevealSection immediate className="border-b border-white/10 bg-[#080d16]/80 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Featured Optoelectronic Glass Projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASES.map((item) => (
              <article key={item.slug} className="flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0d131f]/90">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0d131f]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-primary">
                    <span>{item.category}</span>
                    <span>{item.pitchSpec}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.summary}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-foreground">
                    {item.engineeringNotes.map((note) => (
                      <li key={note}>· {note}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between pt-4 font-mono text-[11px] text-muted-foreground">
                    <span>{item.transmittance}</span>
                    <Link href="/#quote" className="font-semibold text-primary hover:underline">
                      Request Similar Spec
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="border-b border-white/10 bg-[#080d16]/80 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Full Glazing Pixel &amp; Static Pitch Library</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Side-by-side reference photography spanning P4 indoor display glass through P60 bridge &amp; static laminated curtain systems.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ARCH_GALLERY.map((g) => (
              <div key={g.label} className="overflow-hidden rounded-lg border border-white/10 bg-[#0d131f]/90">
                <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt={g.label} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-3">
                  <p className="font-mono text-[10px] font-semibold text-primary">{g.pitch}</p>
                  <p className="mt-0.5 text-xs font-medium text-foreground">{g.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-[#0d131f] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Industrial Sectors &amp; Verified Partners</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((sec) => (
              <div key={sec.code} className="rounded-lg border border-white/10 bg-[#0d131f]/90 p-5">
                <span className="font-mono text-[11px] font-semibold text-primary">{sec.code}</span>
                <h3 className="mt-2 text-base font-semibold text-foreground">{sec.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{sec.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-white/10 bg-[#0d131f]/90 p-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <Building2 className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Verified OEM / Terminal Partners</h3>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PARTNERS.map((p) => (
                <div key={p.name}>
                  <div className="text-sm font-semibold text-foreground">{p.name}</div>
                  <div className="font-mono text-[11px] text-primary">{p.region}</div>
                  <p className="mt-1 text-xs text-muted-foreground">{p.scope}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex justify-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Discuss Your Project Drawing
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </RevealSection>
    </div>
  )
}
