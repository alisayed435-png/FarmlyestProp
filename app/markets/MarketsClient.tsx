'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Search, MapPin, Calendar, Filter, X } from 'lucide-react'
import Fuse from 'fuse.js'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Market } from '@/types'
import { DAYS_OF_WEEK } from '@/lib/utils'

interface MarketsClientProps {
  markets: Market[]
  states: string[]
  categories: string[]
  initialSearch?: string
}

export function MarketsClient({ markets, states, categories, initialSearch = '' }: MarketsClientProps) {
  const [search, setSearch] = useState(initialSearch)
  const [stateFilter, setStateFilter] = useState<string>('all')
  const [dayFilter, setDayFilter] = useState<string>('all')
  const [seasonFilter, setSeasonFilter] = useState<string>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  // Setup Fuse.js for fuzzy search
  const fuse = useMemo(() => new Fuse(markets, {
    keys: ['name', 'city', 'state', 'zip', 'description', 'categories'],
    threshold: 0.4,
  }), [markets])

  // Filter markets
  const filteredMarkets = useMemo(() => {
    let results = markets

    // Apply search
    if (search.trim()) {
      const searchResults = fuse.search(search.trim())
      results = searchResults.map(r => r.item)
    }

    // Apply state filter
    if (stateFilter !== 'all') {
      results = results.filter(m => m.state === stateFilter)
    }

    // Apply day filter
    if (dayFilter !== 'all') {
      results = results.filter(m => m.schedule.days.includes(dayFilter))
    }

    // Apply season filter
    if (seasonFilter !== 'all') {
      results = results.filter(m => m.schedule.season === seasonFilter)
    }

    // Apply category filter
    if (categoryFilter !== 'all') {
      results = results.filter(m => m.categories.includes(categoryFilter))
    }

    return results
  }, [markets, search, stateFilter, dayFilter, seasonFilter, categoryFilter, fuse])

  const hasActiveFilters = stateFilter !== 'all' || dayFilter !== 'all' || seasonFilter !== 'all' || categoryFilter !== 'all' || search.trim()

  const clearFilters = () => {
    setSearch('')
    setStateFilter('all')
    setDayFilter('all')
    setSeasonFilter('all')
    setCategoryFilter('all')
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          Find Farmers Markets
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Discover local farmers markets near you
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        {/* Search bar */}
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, city, state, or zip..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12"
          />
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap gap-3">
          <Select value={stateFilter} onValueChange={setStateFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="State" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All States</SelectItem>
              {states.map(state => (
                <SelectItem key={state} value={state}>{state}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={dayFilter} onValueChange={setDayFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Day" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Day</SelectItem>
              {DAYS_OF_WEEK.map(day => (
                <SelectItem key={day} value={day}>{day}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={seasonFilter} onValueChange={setSeasonFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Season" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Seasons</SelectItem>
              <SelectItem value="year-round">Year-round</SelectItem>
              <SelectItem value="seasonal">Seasonal</SelectItem>
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <Button variant="ghost" onClick={clearFilters} className="text-muted-foreground">
              <X className="mr-2 h-4 w-4" />
              Clear filters
            </Button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {filteredMarkets.length} {filteredMarkets.length === 1 ? 'market' : 'markets'}
        </p>
      </div>

      {/* Results grid */}
      {filteredMarkets.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMarkets.map((market) => (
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
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                    <Badge variant="secondary" className="bg-white/90 text-foreground">
                      {market.schedule.season === 'year-round' ? 'Year-round' : 'Seasonal'}
                    </Badge>
                    {market.featured && (
                      <Badge variant="premium">Featured</Badge>
                    )}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h2 className="font-semibold text-lg text-foreground group-hover:text-farm-green transition-colors line-clamp-1">
                    {market.name}
                  </h2>
                  <div className="mt-2 flex items-center text-sm text-muted-foreground">
                    <MapPin className="mr-1.5 h-4 w-4 flex-shrink-0" />
                    <span className="line-clamp-1">{market.city}, {market.state}</span>
                  </div>
                  <div className="mt-1 flex items-center text-sm text-muted-foreground">
                    <Calendar className="mr-1.5 h-4 w-4 flex-shrink-0" />
                    <span className="line-clamp-1">{market.schedule.days.slice(0, 3).join(', ')}{market.schedule.days.length > 3 ? '...' : ''}</span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                    {market.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {market.categories.slice(0, 3).map((category) => (
                      <Badge key={category} variant="outline" className="text-xs">
                        {category}
                      </Badge>
                    ))}
                    {market.categories.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{market.categories.length - 3}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="mx-auto h-24 w-24 rounded-full bg-muted flex items-center justify-center mb-4">
            <Search className="h-10 w-10 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground">No markets found</h3>
          <p className="mt-2 text-muted-foreground">
            Try adjusting your search or filters to find what you're looking for.
          </p>
          <Button variant="outline" onClick={clearFilters} className="mt-4">
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  )
}
