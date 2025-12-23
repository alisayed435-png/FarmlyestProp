import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { getApprovedVendors, getAllCategories } from '@/lib/data'
import { generateMetadata as genMeta } from '@/lib/seo'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = genMeta({
  title: 'Browse Vendors',
  description: 'Discover local farmers, makers, and food producers at farmers markets near you.',
  path: '/vendors',
})

export default function VendorsPage() {
  const vendors = getApprovedVendors()

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          Browse Vendors
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Discover local farmers, makers, and artisans in your community
        </p>
      </div>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {vendors.length} {vendors.length === 1 ? 'vendor' : 'vendors'}
        </p>
      </div>

      {/* Results grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                    <h2 className="font-semibold text-lg text-foreground group-hover:text-farm-green transition-colors line-clamp-1">
                      {vendor.name}
                    </h2>
                    {vendor.tagline && (
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {vendor.tagline}
                      </p>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                  {vendor.bio}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {vendor.categories.slice(0, 3).map((category) => (
                    <Badge key={category} variant="outline" className="text-xs">
                      {category}
                    </Badge>
                  ))}
                  {vendor.categories.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{vendor.categories.length - 3}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
