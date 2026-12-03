import Link from 'next/link'
import { ArrowRight, Building2, CheckCircle2, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HeroCarousel } from '@/components/hero-carousel'
import { OptoThreeLab } from '@/components/opto-three-lab'
import { HomeProductPreview } from '@/components/home-product-preview'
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
  return siteContentMetadata('/', 'en')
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
    <div data-hq-content-version={snapshot?.version ?? undefined} className="bg-white">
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
      <RevealSection immediate className="border-b border-neutral-200 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Manufacturing Scale</p>
              <p style={overviewSummaryStyle} className="hq-typography mt-2 text-sm leading-relaxed text-muted-foreground">
                {overviewSummary}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-8">
              {KPI_METRICS.map((m) => (
                <div key={m.key} className="border-l border-neutral-200 pl-4">
                  <div className="font-mono text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                    <CountUpMetric to={m.target} from={m.from} separator={m.separator} prefix={m.prefix} suffix={m.suffix} />
                  </div>
                  <div className="mt-1 text-xs font-semibold text-foreground">{m.label}</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{m.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 3. Pure Procedural Three.js 3D Engineering Lab (Hybpack Reference Method) */}
      <RevealSection id="three-lab" className="border-b border-neutral-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-8 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Optical Lab 3D</p>
            </div>
            <div className="md:col-span-9">
              <h2
                style={labTitleStyle}
                className="hq-typography text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
              >
                {labTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
                Inspect dual-durometer silicone co-extrusion cross-sections and micro-mesh laminated glass pitch spacing interactively before sending an RFQ.
              </p>
            </div>
          </div>
          <OptoThreeLab />
        </div>
      </RevealSection>

      {/* 4. 9 Product Categories Overview Grid */}
      <RevealSection className="border-b border-neutral-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary md:col-span-3">Product Architecture</p>
            <div className="flex flex-col justify-between gap-4 md:col-span-9 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                  Nine Core Illumination &amp; Optoelectronic Glass Series
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  Structured from flexible 4.5 mm contour neon and bare SMD rolls up to IP67 outdoor facade luminaires and P4–P60 laminated display glass.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                All {products.length} Specifications
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const catCount = products.filter((p) => p.categorySlug === cat.slug).length
              return (
                <Link
                  key={cat.slug}
                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className="group flex h-full min-w-0 items-center gap-4 rounded-lg border border-neutral-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <div
                    className={cn(
                      'aspect-square size-20 shrink-0 overflow-hidden rounded border border-neutral-100 bg-white',
                      (cat.image || '').includes('/pdf-products/') ? 'p-2' : 'p-0',
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.image || R2.logo}
                      alt={cat.name}
                      loading="lazy"
                      className={cn(
                        'h-full w-full transition-transform duration-300 group-hover:scale-105',
                        (cat.image || '').includes('/pdf-products/') ? 'object-contain' : 'object-cover',
                      )}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-primary">{catCount} Models</span>
                      <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <h3 className="mt-1 line-clamp-2 text-base font-semibold leading-snug text-foreground">{cat.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{cat.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </RevealSection>

      {/* 5. Featured Products Interactive Series Preview */}
      <RevealSection className="border-b border-neutral-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary md:col-span-3">Specification Library</p>
            <div className="md:col-span-9">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Representative Series with Verified Engineering Data
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Every luminaire, silicone strip, and laminated glass SKU retains its authentic cross-section geometry, electrical wattage, IP rating, and color spectrum.
              </p>
            </div>
          </div>
          <HomeProductPreview categories={categories} products={products} />
        </div>
      </RevealSection>

      {/* 6. Target Industry Scenarios & Verified OEM Partners */}
      <RevealSection className="border-b border-neutral-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary md:col-span-3">Industries &amp; OEM Clients</p>
            <div className="md:col-span-9">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Proven Across Elevator Cabins, Appliances, Automotive &amp; Facades
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Engineered to meet stringent OEM tolerances for leading domestic manufacturers and European architectural lighting partners.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((sec) => (
              <div key={sec.code} className="flex h-full flex-col rounded-lg border border-neutral-200 bg-white p-5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">{sec.code}</span>
                <h3 className="mt-2 text-lg font-semibold text-foreground">{sec.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{sec.summary}</p>
                <p className="mt-4 border-t border-neutral-100 pt-3 font-mono text-xs text-foreground">{sec.keySpec}</p>
              </div>
            ))}
          </div>

          {/* Verified OEM / Terminal Partners Strip */}
          <div className="mt-10 rounded-lg border border-neutral-200 bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-4">
              <div className="flex items-center gap-2">
                <Building2 className="size-4 text-primary" aria-hidden="true" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-foreground">
                  Verified OEM / ODM Supply Relationships
                </h3>
              </div>
              <span className="font-mono text-xs text-muted-foreground">Sourced directly from KunShan LinkedLED corporate filings</span>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PARTNERS.map((partner) => (
                <div key={partner.name} className="border-l-2 border-primary/40 pl-4">
                  <div className="text-base font-semibold text-foreground">{partner.name}</div>
                  <div className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-primary">{partner.region}</div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{partner.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 7. Architectural Project Cases Module */}
      <RevealSection className="border-b border-neutral-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary md:col-span-3">Project Cases</p>
            <div className="flex flex-col justify-between gap-4 md:col-span-9 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                  Built Installations in Optoelectronic Glass &amp; Facade Lighting
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  Curated architectural glazing pavilions, commercial curtain walls, waterfront balustrades, and flagship interiors using LinkedLED hardware.
                </p>
              </div>
              <Link href="/cases" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline">
                View All Project Cases
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CASES.slice(0, 3).map((item) => (
              <article key={item.slug} className="flex h-full flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white">
                <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-primary">
                    <span>{item.category}</span>
                    <span>{item.pitchSpec}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-foreground">{item.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">{item.summary}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 font-mono text-[11px] text-foreground">
                    <span>{item.transmittance}</span>
                    <Link href="/cases" className="text-primary hover:underline">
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
      <RevealSection className="border-b border-neutral-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-6 md:grid-cols-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary md:col-span-3">Quality &amp; Compliance</p>
            <div className="md:col-span-9">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Individual System Certifications, Product Listings &amp; EVERFINE QC
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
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
                    'flex h-full flex-col rounded-lg border border-neutral-200 bg-white p-4',
                    idx === CERTIFICATIONS.length - 1 && CERTIFICATIONS.length % 2 === 1 && 'sm:col-span-2',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                      <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                      {cert.code}
                    </span>
                    <span className="rounded border border-neutral-200 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-foreground">{cert.name}</h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-foreground">{cert.scope}</p>
                </div>
              ))}
            </div>

            {/* Right 5: Full-bleed Kunshan EVERFINE Sphere Photometry Proof */}
            <div className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={R2.facilitySphere}
                  alt="EVERFINE integrating sphere photometry laboratory inside KunShan LinkedLED plant"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  In-House Optical Testing Lab
                </span>
                <h3 className="mt-2 text-xl font-semibold text-foreground">Kunshan EVERFINE Integrating Sphere</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Pre-dispatch batch sampling measures exact luminous efficacy, chromaticity coordinates, CRI (Ra &gt; 80 / &gt; 90), and SDCM &lt; 5 color consistency prior to shipment.
                </p>
                <ul className="mt-5 space-y-2 border-t border-neutral-200 pt-4 text-xs text-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
                    Pre-shipment SGS / TÜV / Client third-party inspection welcomed
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
                    Official compliance documentation supplied per OEM quotation
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 9. Workshop Facilities & 25 Sanitized Buyer FAQs */}
      <RevealSection className="border-b border-neutral-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Kunshan Plant Photo Grid */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Kunshan Plant &amp; Procurement FAQ</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                Inside No. 38 Weijing Road
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Two continuous silicone co-extrusion lines, SMT mounting, thermal curing, and finished staging for 15-day order turnarounds.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {FACILITY_ITEMS.slice(0, 4).map((fac) => (
                  <div key={fac.step} className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={fac.image} alt={fac.title} loading="lazy" className="h-full w-full object-cover" />
                    </div>
                    <div className="p-2.5">
                      <p className="font-mono text-[10px] font-semibold text-primary">{fac.step}</p>
                      <p className="mt-0.5 text-xs font-semibold text-foreground">{fac.title}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/about" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                Full Factory &amp; Equipment Tour
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Right: Grouped 25 Verified Procurement FAQs */}
            <div className="space-y-4 lg:col-span-7">
              {FAQ_GROUPS.map((grp, grpIdx) => (
                <div key={grp.group} className="rounded-lg border border-neutral-200 bg-white">
                  <div className="border-b border-neutral-200 px-5 py-3">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">{grp.group}</h3>
                  </div>
                  <div className="divide-y divide-neutral-200">
                    {grp.items.map((item, idx) => (
                      <details key={item.q} className="group px-5 py-3.5" open={grpIdx === 0 && idx < 2}>
                        <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold text-foreground">
                          <span>{item.q}</span>
                          <span className="font-mono text-xs text-muted-foreground group-open:hidden">+</span>
                          <span className="hidden font-mono text-xs text-primary group-open:inline">−</span>
                        </summary>
                        <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{item.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 10. Direct Engineering RFQ Band */}
      <RevealSection id="quote" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Request for Quotation</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Start an OEM or Architectural Lighting Quote
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Configure a 3D model above or enter your profile, voltage, pixel pitch, and project volume. Our Kunshan engineering team prepares specification drawings and tiered quotes.
              </p>
              <dl className="mt-8 space-y-4 border-t border-neutral-200 pt-6 text-sm">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">Manufacturing Headquarters</dt>
                  <dd className="mt-1 font-medium text-foreground">{tenant.legalName}</dd>
                  <dd className="mt-0.5 text-muted-foreground">{tenant.address}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">Direct Phone / Sales Desk</dt>
                  <dd className="mt-1 font-mono font-medium text-foreground">{tenant.contactPhone}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">Engineering Email</dt>
                  <dd className="mt-1 font-medium text-foreground">{tenant.contactEmail}</dd>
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
