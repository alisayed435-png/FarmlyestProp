import { Metadata } from 'next'
import { getActiveMarkets, getAllStates } from '@/lib/data'
import { MarketsClient } from './MarketsClient'
import { generateMetadata as genMeta } from '@/lib/seo'

export const metadata: Metadata = genMeta({
  title: 'Find Farmers Markets',
  description: 'Discover local farmers markets near you. Search by location, day of the week, or product category.',
  path: '/markets',
})

interface PageProps {
  searchParams: { search?: string }
}

export default function MarketsPage({ searchParams }: PageProps) {
  const markets = getActiveMarkets()
  const states = getAllStates()
  
  // Get unique categories from all markets
  const categoriesSet = new Set<string>()
  markets.forEach(m => m.categories.forEach(c => categoriesSet.add(c)))
  const categories = Array.from(categoriesSet).sort()

  return (
    <MarketsClient 
      markets={markets}
      states={states}
      categories={categories}
      initialSearch={searchParams.search || ''}
    />
  )
}
