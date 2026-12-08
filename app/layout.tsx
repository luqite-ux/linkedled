import type { Metadata, Viewport } from 'next'
import { Manrope, IBM_Plex_Mono } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { OpticalStarfieldBg } from '@/components/optical-starfield-bg'
import { PreviewBanner } from '@/components/preview-banner'
import { AnalyticsEventsListener } from '@/components/analytics-events-listener'
import { getBackendCategories, getTenantSiteData } from '@/lib/data-backend'
import { getSiteContent, isPreviewSession } from '@/lib/site-content/site-content'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { buildOrganizationAndWebsiteSchema, serializeJsonLd } from '@/lib/seo-schema'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono' })

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenantSiteData('en')
  const host = (tenant.domain || 'linkedled.com').replace(/^https?:\/\//, '').replace(/\/$/, '')
  return {
    metadataBase: new URL(`https://${host}`),
    title: {
      default: tenant.seoTitle,
      template: `%s | ${tenant.brandName}`,
    },
    description: tenant.seoDescription,
    keywords: tenant.seoKeywords,
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '512x512' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    openGraph: {
      type: 'website',
      title: tenant.seoTitle,
      description: tenant.seoDescription,
      siteName: tenant.brandName,
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [tenant, categories, preview, snapshot] = await Promise.all([
    getTenantSiteData('en'),
    getBackendCategories('en'),
    isPreviewSession(),
    getSiteContent('en'),
  ])

  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const homePage = snapshot?.pages.find((p) => p.path === '/')
  const navModule = homePage?.modules.find((m) => m.key === 'navigation')
  const navItemsRaw = Array.isArray(navModule?.values?.items) ? (navModule.values.items as Array<{ label?: unknown; href?: unknown }>) : []
  const navItems =
    navItemsRaw.length >= 4
      ? navItemsRaw
          .filter((x) => typeof x?.label === 'string' && typeof x?.href === 'string')
          .map((x) => ({ label: String(x.label), href: String(x.href) }))
      : undefined
  const navStyleKey =
    Object.keys(navModule?.styles ?? {}).find((k) => /^items\.[^.]+\.label$/.test(k)) ?? 'items[].label'
  const navStyle =
    siteTypographyStyle(navModule?.styles, navStyleKey) ?? siteTypographyStyle(navModule?.styles, 'items[].label')

  const orgSchema = buildOrganizationAndWebsiteSchema({
    siteUrl: `https://${tenant.domain}`,
    legalName: tenant.legalName,
    brandName: tenant.brandName,
    logoUrl: tenant.logoUrl,
    email: tenant.contactEmail,
    telephone: tenant.contactPhone,
    address: {
      streetAddress: tenant.address,
      addressLocality: 'Kunshan',
      addressRegion: 'Jiangsu',
      addressCountry: 'CN',
    },
  })

  return (
    <html lang="en" className={`${manrope.variable} ${plexMono.variable} dark bg-[#070a0f]`}>
      <body className="min-h-screen bg-[#070a0f] font-sans text-foreground antialiased selection:bg-emerald-500/30 selection:text-emerald-100">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }} />
        <OpticalStarfieldBg />
        <div className="relative z-10 flex min-h-screen flex-col">
          <PreviewBanner active={preview} />
          <SiteHeader logoUrl={tenant.logoUrl} brandName={tenant.brandName} navItems={navItems} navTypographyStyle={navStyle} />
          <main className="flex-1 bg-transparent">{children}</main>
          <SiteFooter
            logoUrl={tenant.logoUrl}
            brandName={tenant.brandName}
            legalName={tenant.legalName}
            email={tenant.contactEmail}
            phone={tenant.contactPhone}
            address={tenant.address}
            categories={categories}
          />
        </div>
        <AnalyticsEventsListener />
        {tenantId && !preview ? (
          <script
            async
            src={`https://admin.globle-trade.com/api/public/analytics.js?tenantId=${encodeURIComponent(tenantId)}`}
          />
        ) : null}
      </body>
    </html>
  )
}
