import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { RfqQuoteForm } from '@/components/rfq-quote-form'
import { getTenantSiteData } from '@/lib/data-backend'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const custom = await siteContentMetadata('/contact', 'en')
  return {
    title: custom.title || 'Contact Kunshan Factory & Engineering RFQ Desk',
    description:
      custom.description ||
      'Send architectural CAD files, OEM specifications, or sample requests directly to KunShan LinkedLED Optoelectronics Co.,Ltd in Kunshan, China.',
    alternates: { canonical: '/contact' },
    ...(custom.robots ? { robots: custom.robots } : {}),
  }
}

export default async function ContactPage() {
  const [tenant, snapshot] = await Promise.all([getTenantSiteData('en'), getSiteContent('en')])

  return (
    <div data-hq-content-version={snapshot?.version ?? undefined} className="bg-slate-50 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Contact Factory</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Direct Engineering &amp; Export Sales Desk
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Discuss silicone cross-section dies, optical spectra, low-voltage constant-current runs, or laminated facade glazing schedules directly with our Kunshan plant.
            </p>

            <div className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">{tenant.legalName}</p>
                  <p className="mt-1 text-slate-600">{tenant.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Telephone</p>
                  <a href={`tel:${tenant.contactPhone.replace(/\s+/g, '')}`} className="font-mono text-slate-600 hover:text-emerald-700">
                    {tenant.contactPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <a href={`mailto:${tenant.contactEmail}`} className="text-slate-600 hover:text-emerald-700">
                    {tenant.contactEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <RfqQuoteForm formId="contact-page-rfq" sourcePage="/contact" />
          </div>
        </div>
      </div>
    </div>
  )
}
