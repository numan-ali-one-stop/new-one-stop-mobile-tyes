/**
 * Shared JSON-LD builders. Every page-level schema object is constructed
 * through these so the business NAP and structural shape stay identical
 * site-wide — only the homepage carries the full LocalBusiness entity;
 * everywhere else references it by @id plus a lightweight NAP block.
 */

import { BUSINESS_NAME } from '@/lib/constants'

export const SITE_URL = 'https://onestoptyres247.co.uk'
export const BUSINESS_ID = `${SITE_URL}/#business`
export const BUSINESS_PHONE = '+447759708646'
export const BUSINESS_PHONE_DISPLAY = '+44 7759 708646'

const OPENING_HOURS_SPEC = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '00:00',
  closes: '23:59',
} as const

/** Lightweight LocalBusiness reference — NOT the full entity (that lives only on the homepage). */
const BUSINESS_PROVIDER = {
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,
  name: BUSINESS_NAME,
  telephone: BUSINESS_PHONE,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Alliance Mill, Willow St',
    addressLocality: 'Oldham',
    postalCode: 'OL1 3QH',
    addressCountry: 'GB',
  },
} as const

export interface BreadcrumbItem {
  name: string
  item: string
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  }
}

export interface FaqEntry {
  q: string
  a: string
}

export function faqSchema(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

type AreaServedEntry = { '@type': string; name: string; containedInPlace?: { '@type': string; name: string } }

export interface ServiceSchemaOptions {
  /** URL slug, e.g. "mobile-tyre-fitting-manchester" (no leading slash) */
  slug: string
  name: string
  description?: string
  serviceType?: string
  /** Defaults to Country "United Kingdom" for the main service pages. */
  areaServed?: AreaServedEntry | readonly AreaServedEntry[]
  /** e.g. '££' — omitted by default. */
  priceRange?: string
}

export function serviceSchema({ slug, name, description, serviceType, areaServed, priceRange }: ServiceSchemaOptions) {
  const url = `${SITE_URL}/${slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    ...(serviceType ? { serviceType } : {}),
    ...(description ? { description } : {}),
    ...(priceRange ? { priceRange } : {}),
    provider: BUSINESS_PROVIDER,
    areaServed: areaServed ?? { '@type': 'Country', name: 'United Kingdom' },
    availableChannel: {
      '@type': 'ServiceChannel',
      availableLanguage: 'en-GB',
      servicePhone: BUSINESS_PHONE_DISPLAY,
    },
    url,
    openingHoursSpecification: OPENING_HOURS_SPEC,
  }
}

export interface PageServiceSchemaOptions {
  slug: string
  alternateName: string
  areaServed: string
  description: string
  /** Parent town/borough the area sits in, e.g. "Oldham" — emitted as areaServed.containedInPlace. */
  containedIn?: string
}

/**
 * Service entity in the exact shape the "schemantra" tool generates — used in place of
 * {@link serviceSchema} on pages where the SEO team supplies this markup directly, so each
 * page carries exactly one Service entity instead of two conflicting ones under the same @id.
 */
export function pageServiceSchema({ slug, alternateName, areaServed, description, containedIn }: PageServiceSchemaOptions) {
  const url = `${SITE_URL}/${slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: alternateName,
    serviceType: 'Mobile Tyre Fitting',
    alternateName,
    areaServed: {
      '@type': 'Place',
      name: areaServed,
      ...(containedIn ? { containedInPlace: { '@type': 'City', name: containedIn } } : {}),
    },
    category: 'Tyre Fitting',
    description,
    provider: BUSINESS_PROVIDER,
    url,
  }
}

export interface ArticleSchemaOptions {
  /** URL slug including any parent path, e.g. "guides/how-to-tell-if-your-tyre-can-be-repaired-or-needs-replacing" */
  slug: string
  headline: string
  description: string
  image: string
  datePublished: string
  dateModified?: string
}

export const AREA_SERVED = [
  { '@type': 'City', name: 'Manchester' },
  { '@type': 'City', name: 'Bolton' },
  { '@type': 'City', name: 'Bury' },
  { '@type': 'City', name: 'Oldham' },
  { '@type': 'City', name: 'Rochdale' },
  { '@type': 'City', name: 'Stockport' },
  { '@type': 'City', name: 'Tameside' },
  { '@type': 'City', name: 'Trafford' },
  { '@type': 'City', name: 'Wigan' },
  { '@type': 'City', name: 'Salford' },
  { '@type': 'AdministrativeArea', name: 'Greater Manchester' },
  { '@type': 'AdministrativeArea', name: 'Merseyside' },
  { '@type': 'AdministrativeArea', name: 'West Yorkshire' },
  { '@type': 'AdministrativeArea', name: 'South Yorkshire' },
] as const

/** Official profiles for the business — the same list as the homepage Organization's sameAs. */
export const SAME_AS = [
  'https://maps.app.goo.gl/tqGMogzsNNn8EXjH8',
  'https://www.facebook.com/onestoptyres247',
  'https://www.instagram.com/onestoptyres247/',
  'https://www.tiktok.com/@onestoptyres247',
] as const

/** Full LocalBusiness entity (a service-area business based in Oldham) — injected once, site-wide, via the root layout. */
export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'AutoRepair'],
    '@id': BUSINESS_ID,
    name: BUSINESS_NAME,
    // Official name matches the Google Business Profile; the alternate is the domain-style name people search.
    alternateName: 'One Stop Tyres 247',
    legalName: 'One Stop Mobile Tyres Ltd',
    url: SITE_URL,
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    sameAs: SAME_AS,
    telephone: BUSINESS_PHONE,
    email: 'info@onestoptyres247.co.uk',
    image: `${SITE_URL}/og-image.webp`,
    logo: `${SITE_URL}/icon.webp`,
    description:
      '24/7 emergency mobile tyre fitting across Greater Manchester. Professional technicians come to you at home, work or the roadside, typically within 20–30 minutes.',
    address: BUSINESS_PROVIDER.address,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 53.5454538598072,
      longitude: -2.1049285233703974,
    },
    areaServed: AREA_SERVED,
    openingHoursSpecification: OPENING_HOURS_SPEC,
    hasMap: 'https://maps.app.goo.gl/tqGMogzsNNn8EXjH8',
  }
}

export interface ItemListEntry {
  name: string
  url: string
}

const BUSINESS_LOGO_URL =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/One-Stop%20Loog-airanko-Qpv1QvladNLpRhg8X3Hs6SzyydzFMq.webp'

/**
 * Organization entity repeated on landing pages. It is the same single business everywhere, so it
 * carries the homepage Organization's @id and root URL; a per-page URL would tell Google each
 * landing page is a separate organisation.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function pageOrganizationSchema(_slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS_NAME,
    url: SITE_URL,
    logo: BUSINESS_LOGO_URL,
    sameAs: SAME_AS,
  }
}

/**
 * WebSite entity repeated on landing pages — always the one site, at its root URL. No SearchAction:
 * the site has no search page, and Google retired the sitelinks search box in 2024.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function pageWebsiteSchema(_slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: BUSINESS_NAME,
    url: SITE_URL,
  }
}

export interface AutomotiveBusinessSchemaOptions {
  slug: string
  /** Page hero image — falls back to the shared logo if not given. */
  image?: string
  addressLocality: string
}

/**
 * The business as seen from a city/service landing page. It shares the homepage LocalBusiness @id and
 * keeps the one real address (Oldham), so Google sees a single business serving `addressLocality`,
 * not a separate business "located" in every town — mismatched addresses weaken the Google Business
 * Profile match that local rankings depend on.
 */
export function automotiveBusinessSchema({ slug, image, addressLocality }: AutomotiveBusinessSchemaOptions) {
  return {
    '@context': 'https://schema.org',
    '@type': ['AutomotiveBusiness', 'AutoRepair'],
    '@id': BUSINESS_ID,
    name: BUSINESS_NAME,
    image: image ?? BUSINESS_LOGO_URL,
    url: SITE_URL,
    mainEntityOfPage: `${SITE_URL}/${slug}`,
    telephone: BUSINESS_PHONE,
    address: BUSINESS_PROVIDER.address,
    areaServed: { '@type': 'Place', name: addressLocality },
    openingHoursSpecification: OPENING_HOURS_SPEC,
  }
}

export function itemListSchema(items: ItemListEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: it.url,
    })),
  }
}

export function aboutPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${SITE_URL}/about#aboutpage`,
    url: `${SITE_URL}/about`,
    name: `About ${BUSINESS_NAME}`,
    mainEntity: { '@id': BUSINESS_ID },
  }
}

export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contact#contactpage`,
    url: `${SITE_URL}/contact`,
    name: `Contact ${BUSINESS_NAME}`,
    mainEntity: { '@id': BUSINESS_ID },
  }
}

export function articleSchema({ slug, headline, description, image, datePublished, dateModified }: ArticleSchemaOptions) {
  const url = `${SITE_URL}/${slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline,
    description,
    image,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      '@type': 'Organization',
      name: BUSINESS_NAME,
      '@id': BUSINESS_ID,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_NAME,
      '@id': BUSINESS_ID,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon.webp`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    url,
  }
}
