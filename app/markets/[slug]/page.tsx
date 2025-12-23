import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Phone, 
  Globe, 
  Mail,
  ArrowLeft,
  ExternalLink,
  Star
} from 'lucide-react'
import { getMarketBySlug, getVendorsForMarket, getActiveMarkets } from '@/lib/data'
import { generateMetadata as genMeta, generateLocalBusinessSchema, generateBreadcrumbSchema } from '@/lib/seo'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

// Dynamically import map to avoid SSR issues
const MarketMap = dynamic(() => import('@/components/MarketMap'), {
  ssr: false,
  loading: () => (
    <div className="h-64 w-full rounded-xl bg-muted animate-pulse flex items-center justify-center">
      <span className="text-muted-foreground">Loading map...</span>
    </div>
  )
})

interface PageProps {
  params: { slug: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const market = getMarketBySlug(params.slug)
  if (!market) return {}

  return genMeta({
    title: market.name,
    description: market.description,
    path: `/markets/${market.slug}`,
  })
}

export function generateStaticParams() {
  const markets = getActiveMarkets()
  return markets.map((market) => ({
    slug: market.slug,
  }))
}

export default function MarketDetailPage({ params }: PageProps) {
  const market = getMarketBySlug(params.slug)

  if (!market) {
    notFound()
  }

  const vendors = getVendorsForMarket(market.id)
  const hasMap = market.lat && market.lng

  const jsonLd = generateLocalBusinessSchema(market)
  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Markets', url: '/markets' },
    { name: market.name, url: `/markets/${market.slug}` },
  ])

  const googleMapsUrl = market.lat && market.lng
    ? `https://www.google.com/maps/search/?api=1&query=${market.lat},${market.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${market.address}, ${market.city}, ${market.state} ${market.zip}`)}`

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Link 
          href="/markets"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Markets
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero image */}
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden">
              <Image
                src={market.imageUrl}
                alt={market.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="bg-white/90 text-foreground">
                    {market.schedule.season === 'year-round' ? 'Year-round' : 'Seasonal'}
                  </Badge>
                  {market.featured && (
                    <Badge variant="premium" className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-current" />
                      Featured
                    </Badge>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                  {market.name}
                </h1>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-3">About This Market</h2>
              <p className="text-muted-foreground leading-relaxed">
                {market.description}
              </p>
            </div>

            {/* Categories */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-3">What You'll Find</h2>
              <div className="flex flex-wrap gap-2">
                {market.categories.map((category) => (
                  <Badge key={category} variant="outline" className="text-sm py-1 px-3">
                    {category}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-3">Location</h2>
              {hasMap ? (
                <MarketMap lat={market.lat!} lng={market.lng!} name={market.name} />
              ) : (
                <div className="h-64 w-full rounded-xl bg-muted flex flex-col items-center justify-center">
                  <MapPin className="h-10 w-10 text-muted-foreground mb-2" />
                  <p className="text-muted-foreground mb-4">Map not available</p>
                  <Button variant="outline" asChild>
                    <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                      Open in Google Maps
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              )}
              {hasMap && (
                <div className="mt-3">
                  <a 
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-farm-green hover:text-farm-green-600 inline-flex items-center"
                  >
                    Get directions
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </div>
              )}
            </div>

            {/* Vendors at this market */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Vendors at This Market ({vendors.length})
              </h2>
              {vendors.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {vendors.map((vendor) => (
                    <Link key={vendor.id} href={`/vendors/${vendor.slug}`}>
                      <Card className="h-full overflow-hidden group cursor-pointer hover:shadow-md transition-all duration-300">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            {vendor.logo ? (
                              <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full border-2 border-background shadow-sm">
                                <Image
                                  src={vendor.logo}
                                  alt={`${vendor.name} logo`}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            ) : (
                              <div className="h-12 w-12 flex-shrink-0 rounded-full bg-muted flex items-center justify-center">
                                <span className="text-lg font-semibold text-muted-foreground">
                                  {vendor.name.charAt(0)}
                                </span>
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <h3 className="font-medium text-foreground group-hover:text-farm-green transition-colors line-clamp-1">
                                {vendor.name}
                              </h3>
                              <p className="text-sm text-muted-foreground line-clamp-1">
                                {vendor.categories.slice(0, 2).join(', ')}
                              </p>
                            </div>
                            {vendor.tier === 'premium' && (
                              <Badge variant="premium" className="flex-shrink-0">
                                <Star className="h-3 w-3 fill-current" />
                              </Badge>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No vendors listed yet. Check back soon!
                </p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Market info card */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg">Market Details</h3>
                  
                  <Separator />
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Address</p>
                      <p className="text-sm text-muted-foreground">
                        {market.address}<br />
                        {market.city}, {market.state} {market.zip}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Days</p>
                      <p className="text-sm text-muted-foreground">
                        {market.schedule.days.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Hours</p>
                      <p className="text-sm text-muted-foreground">
                        {market.schedule.hours}
                      </p>
                      {market.schedule.season === 'seasonal' && market.schedule.seasonStart && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Season: {market.schedule.seasonStart} - {market.schedule.seasonEnd}
                        </p>
                      )}
                    </div>
                  </div>

                  {market.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Phone</p>
                        <a 
                          href={`tel:${market.phone}`}
                          className="text-sm text-muted-foreground hover:text-farm-green"
                        >
                          {market.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {market.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Email</p>
                        <a 
                          href={`mailto:${market.email}`}
                          className="text-sm text-muted-foreground hover:text-farm-green break-all"
                        >
                          {market.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {market.website && (
                    <div className="flex items-start gap-3">
                      <Globe className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Website</p>
                        <a 
                          href={market.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-farm-green inline-flex items-center"
                        >
                          Visit website
                          <ExternalLink className="ml-1 h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  )}

                  <Separator />

                  <Button className="w-full" asChild>
                    <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* CTA card */}
              <Card className="bg-farm-green-50 border-farm-green-100">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg text-farm-green-800">Are you a vendor?</h3>
                  <p className="mt-2 text-sm text-farm-green-700">
                    Join Farmlyest to get listed at this market and connect with more customers.
                  </p>
                  <Button className="w-full mt-4" asChild>
                    <Link href="/join">Join as a Vendor</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
