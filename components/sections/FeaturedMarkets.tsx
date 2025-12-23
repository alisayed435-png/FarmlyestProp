import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Calendar, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getFeaturedMarkets } from '@/lib/data'

export function FeaturedMarkets() {
  const markets = getFeaturedMarkets().slice(0, 4)

  return (
    <section className="py-20 md:py-28 bg-farm-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Markets
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Explore popular farmers markets across the country.
            </p>
          </div>
          <Button variant="outline" asChild className="self-start sm:self-auto">
            <Link href="/markets">
              View All Markets
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {markets.map((market) => (
            <Link key={market.id} href={`/markets/${market.slug}`}>
              <Card className="h-full overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={market.imageUrl}
                    alt={market.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <Badge variant="secondary" className="bg-white/90 text-foreground">
                      {market.schedule.season === 'year-round' ? 'Year-round' : 'Seasonal'}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-farm-green transition-colors line-clamp-1">
                    {market.name}
                  </h3>
                  <div className="mt-2 flex items-center text-sm text-muted-foreground">
                    <MapPin className="mr-1.5 h-4 w-4 flex-shrink-0" />
                    <span className="line-clamp-1">{market.city}, {market.state}</span>
                  </div>
                  <div className="mt-1 flex items-center text-sm text-muted-foreground">
                    <Calendar className="mr-1.5 h-4 w-4 flex-shrink-0" />
                    <span className="line-clamp-1">{market.schedule.days.join(', ')}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {market.categories.slice(0, 3).map((category) => (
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
