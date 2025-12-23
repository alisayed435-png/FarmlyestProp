import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { 
  ArrowLeft,
  ExternalLink,
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  Star,
  Facebook,
  Instagram,
  Twitter
} from 'lucide-react'
import { getVendorBySlug, getMarketsForVendor, getApprovedVendors } from '@/lib/data'
import { generateMetadata as genMeta, generateBreadcrumbSchema } from '@/lib/seo'
import { VENDOR_TIER_CONFIG } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { VendorGallery } from '@/components/VendorGallery'

interface PageProps {
  params: { slug: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const vendor = getVendorBySlug(params.slug)
  if (!vendor) return {}

  return genMeta({
    title: vendor.name,
    description: vendor.tagline || vendor.bio.substring(0, 160),
    path: `/vendors/${vendor.slug}`,
  })
}

export function generateStaticParams() {
  const vendors = getApprovedVendors()
  return vendors.map((vendor) => ({
    slug: vendor.slug,
  }))
}

export default function VendorDetailPage({ params }: PageProps) {
  const vendor = getVendorBySlug(params.slug)

  if (!vendor || vendor.status !== 'approved') {
    notFound()
  }

  const markets = getMarketsForVendor(vendor.id)
  const tierConfig = VENDOR_TIER_CONFIG[vendor.tier]

  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Vendors', url: '/vendors' },
    { name: vendor.name, url: `/vendors/${vendor.slug}` },
  ])

  const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    facebook: Facebook,
    instagram: Instagram,
    twitter: Twitter,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Link 
          href="/vendors"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Vendors
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <VendorGallery 
              images={vendor.images} 
              vendorName={vendor.name}
              maxImages={tierConfig.maxImages}
            />

            {/* Header */}
            <div>
              <div className="flex items-start gap-4">
                {vendor.logo && (
                  <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full border-2 border-background shadow-md">
                    <Image
                      src={vendor.logo}
                      alt={`${vendor.name} logo`}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                      {vendor.name}
                    </h1>
                    {vendor.tier === 'premium' && (
                      <Badge variant="premium" className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        Featured
                      </Badge>
                    )}
                    {vendor.tier === 'pro' && (
                      <Badge className="bg-farm-green-100 text-farm-green-800">
                        Pro Vendor
                      </Badge>
                    )}
                  </div>
                  {vendor.tagline && (
                    <p className="mt-1 text-lg text-muted-foreground">
                      {vendor.tagline}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {vendor.categories.map((category) => (
                <Badge key={category} variant="outline" className="text-sm py-1 px-3">
                  {category}
                </Badge>
              ))}
            </div>

            {/* Bio */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-3">About</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {vendor.bio}
              </p>
            </div>

            {/* Markets */}
            {markets.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">
                  Find Us At
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {markets.map((market) => (
                    <Link key={market.id} href={`/markets/${market.slug}`}>
                      <Card className="h-full group cursor-pointer hover:shadow-md transition-all duration-300">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg">
                              <Image
                                src={market.imageUrl}
                                alt={market.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-medium text-foreground group-hover:text-farm-green transition-colors line-clamp-1">
                                {market.name}
                              </h3>
                              <div className="flex items-center text-sm text-muted-foreground mt-1">
                                <MapPin className="mr-1 h-3 w-3" />
                                {market.city}, {market.state}
                              </div>
                              <div className="flex items-center text-sm text-muted-foreground mt-0.5">
                                <Calendar className="mr-1 h-3 w-3" />
                                {market.schedule.days.slice(0, 2).join(', ')}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Vendor info card */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg">Vendor Details</h3>
                  
                  <Separator />

                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Seasonality</p>
                      <p className="text-sm text-muted-foreground">
                        {vendor.seasonality}
                      </p>
                    </div>
                  </div>

                  {vendor.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Email</p>
                        <a 
                          href={`mailto:${vendor.email}`}
                          className="text-sm text-muted-foreground hover:text-farm-green break-all"
                        >
                          {vendor.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {vendor.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Phone</p>
                        <a 
                          href={`tel:${vendor.phone}`}
                          className="text-sm text-muted-foreground hover:text-farm-green"
                        >
                          {vendor.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {vendor.website && (
                    <div className="flex items-start gap-3">
                      <Globe className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Website</p>
                        <a 
                          href={vendor.website}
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

                  {/* Social links */}
                  {Object.keys(vendor.socials).length > 0 && (
                    <>
                      <Separator />
                      <div>
                        <p className="font-medium text-sm mb-3">Follow Us</p>
                        <div className="flex gap-3">
                          {Object.entries(vendor.socials).map(([platform, handle]) => {
                            if (!handle) return null
                            const Icon = socialIcons[platform]
                            const url = platform === 'instagram' 
                              ? `https://instagram.com/${handle.replace('@', '')}`
                              : platform === 'facebook'
                              ? `https://facebook.com/${handle}`
                              : platform === 'twitter'
                              ? `https://twitter.com/${handle.replace('@', '')}`
                              : platform === 'tiktok'
                              ? `https://tiktok.com/${handle}`
                              : '#'
                            
                            return (
                              <a
                                key={platform}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-farm-green hover:text-white transition-colors"
                                aria-label={`Follow on ${platform}`}
                              >
                                {Icon && <Icon className="h-5 w-5" />}
                              </a>
                            )
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  <Separator />

                  {/* CTA */}
                  {(vendor.shopUrl || vendor.website) && (
                    <Button className="w-full" asChild>
                      <a 
                        href={vendor.shopUrl || vendor.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        View Products
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  )}

                  {vendor.email && (
                    <Button variant="outline" className="w-full" asChild>
                      <a href={`mailto:${vendor.email}`}>
                        Contact Vendor
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Upgrade prompt for non-premium */}
              {vendor.tier !== 'premium' && (
                <Card className="bg-gradient-to-br from-farm-orange-50 to-farm-orange-100 border-farm-orange-200">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg text-farm-orange-900">
                      Upgrade to Premium
                    </h3>
                    <p className="mt-2 text-sm text-farm-orange-800">
                      Get featured placement, more images, and priority support.
                    </p>
                    <Button className="w-full mt-4 bg-farm-orange hover:bg-farm-orange-600" asChild>
                      <Link href="/join#pricing">
                        Learn More
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
