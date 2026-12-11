import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { CERTIFICATIONS, COMPANY, FACILITY_ITEMS, KPI_METRICS } from '@/lib/site-data'
import { RevealSection } from '@/components/reveal-section'
import { CountUpMetric } from '@/components/CountUpMetric'
import { CertificateDocumentStrip } from '@/components/certificate-document-strip'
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
      <section className="border-b border-slate-200 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">About {COMPANY.brandName}</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            {COMPANY.legalName}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Established in February 2015 at No. 38 Weijing Road, Shipu, Qiandeng Town, Kunshan, we specialize in R&amp;D, precision extrusion, and OEM/ODM production of architectural LED silicone lighting, outdoor luminaires, and laminated optoelectronic glass.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-4">
            {KPI_METRICS.map((m) => (
              <div key={m.key} className="border-l-2 border-emerald-500/40 pl-4">
                <div className="font-mono text-2xl font-semibold text-slate-900 md:text-3xl">
                  <CountUpMetric to={m.target} from={m.from} separator={m.separator} prefix={m.prefix} suffix={m.suffix} />
                </div>
                <div className="mt-1 text-xs font-semibold text-emerald-700">{m.label}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RevealSection immediate className="border-b border-slate-200 bg-slate-50 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Kunshan Workshops &amp; Photometric Laboratory</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Two automated silicone co-extrusion lines, two customization lines, clean SMT mounting, thermal curing, and EVERFINE optical verification.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITY_ITEMS.map((fac) => (
              <article key={fac.step} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fac.image} alt={fac.title} loading="lazy" className="block h-full w-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-emerald-700">
                    <span>{fac.step}</span>
                    <span>{fac.metric}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-slate-900">{fac.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{fac.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Individual System Standards &amp; Product Compliance Registry
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Each certification and standard is documented cleanly by scope and applicable customer program. Formal certificate documents are furnished upon OEM buyer verification.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => {
              const hasDocs = Boolean(cert.documents?.length)
              return (
                <div
                  key={cert.code}
                  className={
                    hasDocs
                      ? 'flex h-full flex-col gap-6 rounded-xl border border-emerald-200/80 bg-slate-50/70 p-5 shadow-sm sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between'
                      : 'flex h-full flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm'
                  }
                >
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700">
                        <ShieldCheck className="size-4" aria-hidden="true" />
                        {cert.code}
                      </span>
                      <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600">
                        {cert.category}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold text-slate-900">{cert.name}</h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{cert.scope}</p>
                    <p className="mt-4 border-t border-slate-200 pt-3 font-mono text-[11px] text-slate-500">
                      {cert.referenceBasis}
                    </p>
                  </div>
                  {cert.documents?.length ? <CertificateDocumentStrip documents={cert.documents} /> : null}
                </div>
              )
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
            >
              Browse Product Catalog
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-600 hover:text-emerald-700"
            >
              Schedule Factory Audit / Inspection
            </Link>
          </div>
        </div>
      </RevealSection>
    </div>
  )
}
