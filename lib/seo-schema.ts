export interface OrganizationInput {
  siteUrl: string
  legalName: string
  brandName: string
  logoUrl: string
  email?: string
  telephone?: string
  address?: {
    streetAddress?: string
    addressLocality?: string
    addressRegion?: string
    addressCountry: string
  }
}

export interface BreadcrumbItem {
  name: string
  url: string
}

export interface ProductProperty {
  name: string
  value: string
}

export interface ProductSchemaInput {
  name: string
  sku: string
  url: string
  image: string | string[]
  brandName: string
  manufacturerName: string
  description: string
  category: string
  additionalProperty: ProductProperty[]
}

export interface FaqItem {
  question: string
  answer: string
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function buildOrganizationAndWebsiteSchema(input: OrganizationInput) {
  const base = input.siteUrl.replace(/\/+$/, '')
  const org: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: input.legalName,
    alternateName: input.brandName !== input.legalName ? input.brandName : undefined,
    url: `${base}/`,
    logo: input.logoUrl,
    ...(input.email ? { email: input.email } : {}),
    ...(input.telephone ? { telephone: input.telephone } : {}),
    ...(input.address ? { address: { '@type': 'PostalAddress', ...input.address } } : {}),
  }

  const website: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: `${base}/`,
    name: input.brandName,
    publisher: { '@id': `${base}/#organization` },
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [org, website],
  }
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function buildProductSchema(input: ProductSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: input.name,
    sku: input.sku,
    url: input.url,
    image: input.image,
    description: input.description,
    category: input.category,
    brand: { '@type': 'Brand', name: input.brandName },
    manufacturer: { '@type': 'Organization', name: input.manufacturerName },
    ...(input.additionalProperty.length > 0
      ? {
          additionalProperty: input.additionalProperty.map((p) => ({
            '@type': 'PropertyValue',
            name: p.name,
            value: p.value,
          })),
        }
      : {}),
  }
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}
