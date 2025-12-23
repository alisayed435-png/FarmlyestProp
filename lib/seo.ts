import { Metadata } from 'next'

const SITE_NAME = 'Farmlyest'
const SITE_DESCRIPTION = 'Connect with local farmers, makers, and food producers at farmers markets near you. Making Local Lovely.'
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://farmlyest.com'

export function generateMetadata({
  title,
  description,
  path = '',
  image,
}: {
  title?: string
  description?: string
  path?: string
  image?: string
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Making Local Lovely`
  const fullDescription = description || SITE_DESCRIPTION
  const url = `${SITE_URL}${path}`
  const ogImage = image || `${SITE_URL}/og-image.png`

  return {
    title: fullTitle,
    description: fullDescription,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

// JSON-LD Schema Helpers
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Farmlyest',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/farmlyest-logo.png`,
    sameAs: [
      'https://facebook.com/farmlyest',
      'https://instagram.com/farmlyest',
      'https://twitter.com/farmlyest',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'hello@farmlyest.com',
    },
  }
}

export function generateLocalBusinessSchema(market: {
  name: string
  description: string
  address: string
  city: string
  state: string
  zip: string
  lat?: number
  lng?: number
  phone?: string
  website?: string
  schedule: {
    days: string[]
    hours: string
  }
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/markets/${market.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: market.name,
    description: market.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: market.address,
      addressLocality: market.city,
      addressRegion: market.state,
      postalCode: market.zip,
      addressCountry: 'US',
    },
    ...(market.lat && market.lng && {
      geo: {
        '@type': 'GeoCoordinates',
        latitude: market.lat,
        longitude: market.lng,
      },
    }),
    ...(market.phone && { telephone: market.phone }),
    ...(market.website && { url: market.website }),
    openingHours: market.schedule.days.map(day => 
      `${day.substring(0, 2)} ${market.schedule.hours.replace(' - ', '-')}`
    ),
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  }
}
