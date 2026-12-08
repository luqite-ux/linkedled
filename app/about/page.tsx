import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { CERTIFICATIONS, COMPANY, FACILITY_ITEMS, KPI_METRICS } from '@/lib/site-data'
import { RevealSection } from '@/components/reveal-section'
import { CountUpMetric } from '@/components/CountUpMetric'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const custom = await siteContentMetadata('/about', 'en')
  const rawDesc =
    custom.description ||
    'Founded in 2015 in Kunshan, LinkedLED runs a 2,000 m² facility with automated silicone extrusion, EVERFINE photometry, ISO 9001, and IATF 16949.'
  const description = rawDesc.length > 155 ? rawDesc.slice(0, 152).replace(/\s+\S*$/, '') + '...' : rawDesc
  return {
    title: custom.title || 'Kunshan Factory, Optical Lab & Certifications',
    description,
    alternates: { canonical: '/about' },
    ...(custom.robots ? { robots: custom.robots } : {}),
  }
}

export default async function AboutPage() {
  const snapshot = await getSiteContent('en')

  return (
    <div data-hq-content-version={snapshot?.version ?? undefined} className="bg-transparent">
      <section className="border-b border-white/10 bg-[#080d16]/80 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">About {COMPANY.brandName}</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            {COMPANY.legalName}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Established in February 2015 at No. 38 Weijing Road, Shipu, Qiandeng Town, Kunshan, we specialize in R&amp;D, precision extrusion, and OEM/ODM production of architectural LED silicone lighting, outdoor luminaires, and laminated optoelectronic glass.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
            {KPI_METRICS.map((m) => (
              <div key={m.key}>
                <div className="font-mono text-2xl font-semibold text-foreground md:text-3xl">
                  <CountUpMetric to={m.target} from={m.from} separator={m.separator} prefix={m.prefix} suffix={m.suffix} />
                </div>
                <div className="mt-1 text-xs font-semibold text-foreground">{m.label}</div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RevealSection immediate className="border-b border-white/10 bg-[#080d16]/80 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Kunshan Workshops &amp; Photometric Laboratory</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Two automated silicone co-extrusion lines, two customization lines, clean SMT mounting, thermal curing, and EVERFINE optical verification.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITY_ITEMS.map((fac) => (
              <article key={fac.step} className="overflow-hidden rounded-lg border border-white/10 bg-[#0d131f]/90">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0d131f]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fac.image} alt={fac.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-primary">
                    <span>{fac.step}</span>
                    <span>{fac.metric}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-foreground">{fac.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{fac.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-[#0d131f] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Individual System Standards &amp; Product Compliance Registry
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Each certification and standard is documented cleanly by scope and applicable customer program. Formal certificate documents are furnished upon OEM buyer verification.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.code} className="flex h-full flex-col rounded-lg border border-white/10 bg-[#0d131f]/90 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                    {cert.code}
                  </span>
                  <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {cert.category}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-semibold text-foreground">{cert.name}</h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">{cert.scope}</p>
                <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-muted-foreground">
                  {cert.referenceBasis}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Browse Product Catalog
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#070c14] px-6 py-3 text-sm font-semibold text-foreground hover:border-primary"
            >
              Schedule Factory Audit / Inspection
            </Link>
          </div>
        </div>
      </RevealSection>
    </div>
  )
}
