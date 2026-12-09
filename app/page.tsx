import Link from 'next/link'
import { ArrowRight, Building2, CheckCircle2, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HeroCarousel } from '@/components/hero-carousel'
import { OptoThreeLab } from '@/components/opto-three-lab'
import { HomeProductPreview } from '@/components/home-product-preview'
import { FaqSectionClient } from '@/components/faq-section-client'
import { RfqQuoteForm } from '@/components/rfq-quote-form'
import { RevealSection } from '@/components/reveal-section'
import { CountUpMetric } from '@/components/CountUpMetric'
import {
  CASES,
  CERTIFICATIONS,
  COMPANY,
  FACILITY_ITEMS,
  FAQ_GROUPS,
  INDUSTRIES,
  KPI_METRICS,
  PARTNERS,
  R2,
} from '@/lib/site-data'
import { getBackendCategories, getBackendProducts, getTenantSiteData } from '@/lib/data-backend'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { buildFaqSchema, serializeJsonLd } from '@/lib/seo-schema'

export const revalidate = 600

export async function generateMetadata() {
  const custom = await siteContentMetadata('/', 'en')
  return {
    ...custom,
    alternates: { canonical: '/' },
  }
}

export default async function HomePage() {
  const [tenant, categories, products, snapshot] = await Promise.all([
    getTenantSiteData('en'),
    getBackendCategories('en'),
    getBackendProducts('en'),
    getSiteContent('en'),
  ])

  const homePage = snapshot?.pages.find((p) => p.path === '/')
  const heroMod = homePage?.modules.find((m) => m.key === 'hero')
  const labMod = homePage?.modules.find((m) => m.key === 'lab_section')
  const overviewMod = homePage?.modules.find((m) => m.key === 'company_overview')

  const heroHeadlineStyle = siteTypographyStyle(heroMod?.styles, 'headline')
  const heroSupportingStyle = siteTypographyStyle(heroMod?.styles, 'supporting')
  const labTitleStyle = siteTypographyStyle(labMod?.styles, 'title')
  const overviewSummaryStyle = siteTypographyStyle(overviewMod?.styles, 'summary')

  const heroEyebrow = typeof heroMod?.values?.eyebrow === 'string' ? heroMod.values.eyebrow : undefined
  const heroHeadline = typeof heroMod?.values?.headline === 'string' ? heroMod.values.headline : undefined
  const heroSupporting = typeof heroMod?.values?.supporting === 'string' ? heroMod.values.supporting : undefined
  const heroPrimaryLabel = typeof heroMod?.values?.primary_label === 'string' ? heroMod.values.primary_label : undefined
  const labTitle =
    typeof labMod?.values?.title === 'string'
      ? labMod.values.title
      : 'Configure Co-Extrusion Neon or Smart Glass in Real Time'
  const overviewSummary =
    typeof overviewMod?.values?.summary === 'string'
      ? overviewMod.values.summary
      : 'Founded in February 2015 in Kunshan, Jiangsu, KunShan LinkedLED Optoelectronics Co.,Ltd operates a 2,000 m² manufacturing facility with dual automated silicone extrusion lines, SMD/COB SMT lines, and in-house EVERFINE photometry testing.'

  const faqSchema = buildFaqSchema(FAQ_GROUPS.flatMap((g) => g.items.map((x) => ({ question: x.q, answer: x.a }))))

  return (
    <div data-hq-content-version={snapshot?.version ?? undefined} className="bg-transparent">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      {/* 1. Negative-Space Adaptive Banner Carousel */}
      <HeroCarousel
        overrideEyebrow={heroEyebrow}
        overrideHeadline={heroHeadline}
        overrideSupporting={heroSupporting}
        overridePrimaryLabel={heroPrimaryLabel}
        headlineStyle={heroHeadlineStyle}
        supportingStyle={heroSupportingStyle}
      />

      {/* 2. KPI Metrics Strip with Verified react-bits:count-up */}
      <RevealSection immediate className="border-b border-slate-200 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Manufacturing Scale</p>
              <p style={overviewSummaryStyle} className="hq-typography mt-2 text-sm leading-relaxed text-slate-600">
                {overviewSummary}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-8">
              {KPI_METRICS.map((m) => (
                <div key={m.key} className="border-l-2 border-emerald-500/40 pl-4">
                  <div className="font-mono text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                    <CountUpMetric to={m.target} from={m.from} separator={m.separator} prefix={m.prefix} suffix={m.suffix} />
                  </div>
                  <div className="mt-1 text-xs font-semibold text-emerald-700">{m.label}</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-slate-500">{m.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 3. Pure Procedural Three.js 3D Optical Chamber (Signature Dark Tech Band) */}
      <RevealSection id="three-lab" className="border-b border-slate-800 bg-slate-950 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-8 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">Optical Lab 3D</p>
            </div>
            <div className="md:col-span-9">
              <h2
                style={labTitleStyle}
                className="hq-typography text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl"
              >
                {labTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-slate-300">
                Inspect luminous silicone co-extrusion arcs, anodized 6063 aluminum bars, and P4–P60 starlight optoelectronic glass interactively in our dark optical chamber.
              </p>
            </div>
          </div>
          <OptoThreeLab />
        </div>
      </RevealSection>

      {/* 4. 9 Product Categories Overview Grid */}
      <RevealSection className="border-b border-slate-200 bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 md:col-span-3">Product Architecture</p>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end md:col-span-9">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                  Nine Core Illumination &amp; Optoelectronic Glass Series
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                  Structured from flexible 4.5 mm contour neon and bare SMD rolls up to IP67 outdoor facade luminaires and P4–P60 laminated display glass.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-600"
              >
                All {products.length} Specifications
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const catCount = products.filter((p) => p.categorySlug === cat.slug).length
              const isContainPdf = (cat.image || '').includes('/pdf-products/') && !(cat.image || '').includes('-v2.')
              return (
                <Link
                  key={cat.slug}
                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className="group flex h-full min-w-0 items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-md"
                >
                  <div
                    className={cn(
                      'aspect-square size-20 shrink-0 overflow-hidden rounded-lg border border-slate-200/80',
                      isContainPdf ? 'bg-white p-1.5' : 'bg-slate-100 p-0',
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.image || R2.logo}
                      alt={cat.name}
                      loading="lazy"
                      className={cn(
                        'block h-full w-full transition-transform duration-300 group-hover:scale-105',
                        isContainPdf ? 'object-contain' : 'object-cover',
                      )}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-emerald-700">{catCount} Models</span>
                      <ArrowRight className="size-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-600" />
                    </div>
                    <h3 className="mt-1 line-clamp-2 text-base font-semibold leading-snug text-slate-900">{cat.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{cat.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </RevealSection>

      {/* 5. Featured Products Interactive Series Preview */}
      <RevealSection className="border-b border-slate-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 md:col-span-3">Specification Library</p>
            <div className="md:col-span-9">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Representative Series with Verified Engineering Data
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                Every luminaire, silicone strip, and laminated glass SKU retains its authentic cross-section geometry, electrical wattage, IP rating, and color spectrum.
              </p>
            </div>
          </div>
          <HomeProductPreview categories={categories} products={products} />
        </div>
      </RevealSection>

      {/* 6. Target Industry Scenarios & Verified OEM Partners */}
      <RevealSection className="border-b border-slate-200 bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 md:col-span-3">Industries &amp; OEM Clients</p>
            <div className="md:col-span-9">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Proven Across Elevator Cabins, Appliances, Automotive &amp; Facades
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                Engineered to meet stringent OEM tolerances for leading domestic manufacturers and European architectural lighting partners.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((sec) => (
              <div key={sec.code} className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-emerald-500/40">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">{sec.code}</span>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{sec.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{sec.summary}</p>
                <p className="mt-4 border-t border-slate-100 pt-3 font-mono text-xs text-slate-700">{sec.keySpec}</p>
              </div>
            ))}
          </div>

          {/* Verified OEM / Terminal Partners Strip */}
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <Building2 className="size-4 text-emerald-600" aria-hidden="true" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-900">
                  Verified OEM / ODM Supply Relationships
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-500">Sourced directly from KunShan LinkedLED corporate filings</span>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PARTNERS.map((partner) => (
                <div key={partner.name} className="border-l-2 border-emerald-500/50 pl-4">
                  <div className="text-base font-semibold text-slate-900">{partner.name}</div>
                  <div className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-emerald-700">{partner.region}</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{partner.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 7. Architectural Project Cases Module */}
      <RevealSection className="border-b border-slate-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 md:col-span-3">Project Cases</p>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end md:col-span-9">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                  Built Installations in Optoelectronic Glass &amp; Facade Lighting
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                  Curated architectural glazing pavilions, commercial curtain walls, waterfront balustrades, and flagship interiors using LinkedLED hardware.
                </p>
              </div>
              <Link href="/cases" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-600">
                View All Project Cases
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CASES.slice(0, 3).map((item) => (
              <article key={item.slug} className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} loading="lazy" className="block h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-emerald-700">
                    <span>{item.category}</span>
                    <span>{item.pitchSpec}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-slate-900">{item.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{item.summary}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-600">
                    <span>{item.transmittance}</span>
                    <Link href="/cases" className="font-semibold text-emerald-700 hover:underline">
                      Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 8. Individual Certifications (All 7 Individually Displayed) & EVERFINE Optical Lab */}
      <RevealSection className="border-b border-slate-200 bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 md:col-span-3">Quality &amp; Compliance</p>
            <div className="md:col-span-9">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Individual System Certifications, Product Listings &amp; EVERFINE QC
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                Every management standard, national qualification, and product compliance mark is presented individually alongside our Kunshan integrating-sphere photometry laboratory.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Left 7: Each of the 7 certifications displayed individually */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={cert.code}
                  className={cn(
                    'flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-emerald-500/40',
                    idx === CERTIFICATIONS.length - 1 && CERTIFICATIONS.length % 2 === 1 && 'sm:col-span-2',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700">
                      <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                      {cert.code}
                    </span>
                    <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-600">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-slate-900">{cert.name}</h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">{cert.scope}</p>
                </div>
              ))}
            </div>

            {/* Right 5: Full-bleed Kunshan EVERFINE Sphere Photometry Proof */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={R2.facilitySphere}
                  alt="EVERFINE integrating sphere photometry laboratory inside KunShan LinkedLED plant"
                  loading="lazy"
                  className="block h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
                  In-House Optical Testing Lab
                </span>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">Kunshan EVERFINE Integrating Sphere</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Pre-dispatch batch sampling measures exact luminous efficacy, chromaticity coordinates, CRI (Ra &gt; 80 / &gt; 90), and SDCM &lt; 5 color consistency prior to shipment.
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />
                    Pre-shipment SGS / TÜV / Client third-party inspection welcomed
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />
                    Official compliance documentation supplied per OEM quotation
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 9. Sticky Workshop Facilities & Tabbed 25 Sanitized Buyer FAQs */}
      <RevealSection className="border-b border-slate-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FaqSectionClient />
        </div>
      </RevealSection>

      {/* 10. Direct Engineering RFQ Band */}
      <RevealSection id="quote" className="bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Request for Quotation</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Start an OEM or Architectural Lighting Quote
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Configure a 3D model above or enter your profile, voltage, pixel pitch, and project volume. Our Kunshan engineering team prepares specification drawings and tiered quotes.
              </p>
              <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500">Manufacturing Headquarters</dt>
                  <dd className="mt-1 font-medium text-slate-900">{tenant.legalName}</dd>
                  <dd className="mt-0.5 text-slate-600">{tenant.address}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500">Direct Phone / Sales Desk</dt>
                  <dd className="mt-1 font-mono font-medium text-slate-900">{tenant.contactPhone}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500">Engineering Email</dt>
                  <dd className="mt-1 font-medium text-slate-900">{tenant.contactEmail}</dd>
                </div>
              </dl>
            </div>
            <div className="lg:col-span-7">
              <RfqQuoteForm formId="home-rfq" sourcePage="/" />
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  )
}
