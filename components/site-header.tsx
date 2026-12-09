'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type CSSProperties } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { COMPANY, NAV_ITEMS, R2 } from '@/lib/site-data'

interface SiteHeaderProps {
  logoUrl?: string
  brandName?: string
  navItems?: ReadonlyArray<{ href: string; label: string }>
  navTypographyStyle?: CSSProperties
}

export function SiteHeader({
  logoUrl = R2.logo,
  brandName = COMPANY.brandName,
  navItems = NAV_ITEMS,
  navTypographyStyle,
}: SiteHeaderProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap" aria-label={`${brandName} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt={`${brandName} logo`}
            width={474}
            height={383}
            className="h-10 w-auto object-contain"
          />
          <span className="text-lg font-semibold tracking-tight text-slate-900">{brandName}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                style={navTypographyStyle}
                className={cn(
                  'hq-typography whitespace-nowrap text-sm font-medium transition-colors',
                  active ? 'text-emerald-700 font-semibold' : 'text-slate-600 hover:text-slate-950',
                )}
              >
                {item.label}
              </Link>
            )
          })}
          <Link
            href="/#quote"
            className="whitespace-nowrap rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700"
          >
            Request a Quote
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-800 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-slate-200 bg-white px-4 pb-5 lg:hidden">
          <ul className="flex flex-col">
            {navItems.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <li key={item.href} className="border-b border-slate-100">
                  <Link
                    href={item.href}
                    style={navTypographyStyle}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'hq-typography block py-3 text-sm font-medium',
                      active ? 'text-emerald-700 font-semibold' : 'text-slate-800',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <Link
            href="/#quote"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-md bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Request a Quote
          </Link>
        </nav>
      ) : null}
    </header>
  )
}
