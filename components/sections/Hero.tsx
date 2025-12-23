'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Search, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Hero() {
  const [searchQuery, setSearchQuery] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/markets?search=${encodeURIComponent(searchQuery.trim())}`)
    } else {
      router.push('/markets')
    }
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-farm-green-50 to-background py-20 md:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233d7a3d' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center rounded-full bg-farm-green-100 px-4 py-1.5 text-sm font-medium text-farm-green-800">
            <span className="mr-2">🌱</span>
            Connecting communities with local producers
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Discover Fresh,{' '}
            <span className="text-farm-green">Local Goodness</span>{' '}
            Near You
          </h1>

          {/* Subtext */}
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            Find farmers markets, connect with local vendors, and bring farm-fresh 
            produce to your table. Making Local Lovely.
          </p>

          {/* Search form */}
          <form onSubmit={handleSearch} className="mt-10">
            <div className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <MapPin className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Enter city, state, or zip code..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-14 pl-12 text-base"
                  aria-label="Search location"
                />
              </div>
              <Button type="submit" size="xl" className="h-14 px-8">
                <Search className="mr-2 h-5 w-5" />
                Find Markets
              </Button>
            </div>
          </form>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <span className="text-sm text-muted-foreground">or</span>
            <Button variant="outline" size="lg" asChild>
              <Link href="/join">Join as a Vendor</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t pt-8">
            <div>
              <div className="text-3xl font-bold text-farm-green md:text-4xl">50+</div>
              <div className="mt-1 text-sm text-muted-foreground">Markets</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-farm-green md:text-4xl">200+</div>
              <div className="mt-1 text-sm text-muted-foreground">Local Vendors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-farm-green md:text-4xl">15</div>
              <div className="mt-1 text-sm text-muted-foreground">States</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
