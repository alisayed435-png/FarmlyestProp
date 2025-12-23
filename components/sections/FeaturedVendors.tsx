import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getFeaturedVendors, getPremiumVendors } from '@/lib/data'

export function FeaturedVendors() {
  // Get featured vendors, prioritizing premium tier
  const premiumVendors = getPremiumVendors()
  const featuredVendors = getFeaturedVendors()
  
  // Combine and deduplicate, premium first
  const vendors = [...premiumVendors, ...featuredVendors]
    .filter((vendor, index, self) => 
      index === self.findIndex(v => v.id === vendor.id)
    )
    .slice(0, 6)

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Vendors
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Meet the local farmers, makers, and artisans in your community.
            </p>
          </div>
          <Button variant="outline" asChild className="self-start sm:self-auto">
            <Link href="/vendors">
              View All Vendors
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {vendors.map((vendor) => (
            <Link key={vendor.id} href={`/vendors/${vendor.slug}`}>
              <Card className="h-full overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300">
                <div className="relative h-48 overflow-hidden bg-muted">
                  {vendor.images[0] ? (
                    <Image
                      src={vendor.images[0]}
                      alt={vendor.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                      No image available
                    </div>
                  )}
                  {vendor.tier === 'premium' && (
                    <div className="absolute top-3 right-3">
                      <Badge variant="premium" className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        Featured
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    {vendor.logo && (
                      <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full border-2 border-background shadow-sm">
                        <Image
                          src={vendor.logo}
                          alt={`${vendor.name} logo`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-lg text-foreground group-hover:text-farm-green transition-colors line-clamp-1">
                        {vendor.name}
                      </h3>
                      {vendor.tagline && (
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {vendor.tagline}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {vendor.categories.slice(0, 3).map((category) => (
                      <Badge key={category} variant="outline" className="text-xs">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
