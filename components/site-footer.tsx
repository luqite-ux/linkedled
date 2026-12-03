import Link from 'next/link'
import { COMPANY, NAV_ITEMS, R2 } from '@/lib/site-data'
import type { CategoryRecord } from '@/lib/data-backend'

function formatCopyrightLine(legalName: string, year: number): string {
  const cleaned = legalName.replace(/[.,;:!?。；：！？\s]+$/u, '').trim()
  return `© ${year} ${cleaned}. All rights reserved.`
}

interface SiteFooterProps {
  logoUrl?: string
  brandName?: string
  legalName?: string
  email?: string
  phone?: string
  address?: string
  categories?: CategoryRecord[]
}

export function SiteFooter({
  logoUrl = R2.logo,
  brandName = COMPANY.brandName,
  legalName = COMPANY.legalName,
  email = COMPANY.email,
  phone = COMPANY.phone,
  address = COMPANY.address,
  categories = [],
}: SiteFooterProps) {
  const year = new Date().getFullYear()
  const catList =
    categories.length > 0
      ? categories
      : [
          { slug: 'silicone-neon-flex', name: 'LED Silicone Neon Flex' },
          { slug: 'transparent-silicone-strips', name: 'Transparent Silicone LED Strips' },
          { slug: 'flexible-wall-washers', name: 'Flexible Silicone Wall Washers' },
          { slug: 'cob-led-strips', name: 'High-Density COB LED Strips' },
          { slug: 'architectural-linear-bars', name: 'Architectural Linear Luminaires' },
          { slug: 'optoelectronic-glass', name: 'Smart & Static Optoelectronic Glass' },
        ]

  return (
    <footer className="border-t border-white/10 bg-[#05080e]/95">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-3" aria-label={`${brandName} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoUrl}
              alt={`${brandName} brand logo`}
              width={474}
              height={383}
              loading="lazy"
              className="h-14 w-auto object-contain"
            />
            <div>
              <span className="block text-xl font-semibold tracking-tight text-foreground">{brandName}</span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Kunshan · Est. 2015</span>
            </div>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            {legalName} — OEM and ODM manufacturer of dual-color extruded LED silicone neon, outdoor architectural luminaires, and laminated optoelectronic glass.
          </p>
          <address className="mt-5 space-y-1.5 text-sm not-italic leading-relaxed text-muted-foreground">
            <div className="text-foreground">{address}</div>
            <div>
              Phone:{' '}
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="font-medium text-foreground hover:text-primary">
                {phone}
              </a>
            </div>
            <div>
              Email:{' '}
              <a href={`mailto:${email}`} className="font-medium text-foreground hover:text-primary">
                {email}
              </a>
            </div>
          </address>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Navigation</h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#quote" className="text-muted-foreground transition-colors hover:text-foreground">
                3D Configurator & RFQ
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Product Series</h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {catList.slice(0, 7).map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#04060a]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center md:px-8">
          <p>{formatCopyrightLine(legalName, year)}</p>
          <p className="font-mono">ISO 9001:2015 · IATF 16949 · IPMS GB/T 29490 · CE · RoHS · cUL/UL</p>
        </div>
      </div>
    </footer>
  )
}
