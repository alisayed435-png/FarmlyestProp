import marketsData from '@/data/markets.json'
import vendorsData from '@/data/vendors.json'
import marketVendorsData from '@/data/marketVendors.json'
import sponsorsData from '@/data/sponsors.json'
import { Market, Vendor, MarketVendor, Sponsor } from '@/types'

// Markets
export function getMarkets(): Market[] {
  return marketsData as Market[]
}

export function getActiveMarkets(): Market[] {
  return getMarkets().filter(market => market.active)
}

export function getFeaturedMarkets(): Market[] {
  return getMarkets().filter(market => market.featured && market.active)
}

export function getMarketBySlug(slug: string): Market | undefined {
  return getMarkets().find(market => market.slug === slug)
}

export function getMarketById(id: string): Market | undefined {
  return getMarkets().find(market => market.id === id)
}

// Vendors
export function getVendors(): Vendor[] {
  return vendorsData as Vendor[]
}

export function getApprovedVendors(): Vendor[] {
  return getVendors().filter(vendor => vendor.status === 'approved')
}

export function getFeaturedVendors(): Vendor[] {
  return getVendors().filter(vendor => vendor.featured && vendor.status === 'approved')
}

export function getVendorBySlug(slug: string): Vendor | undefined {
  return getVendors().find(vendor => vendor.slug === slug)
}

export function getVendorById(id: string): Vendor | undefined {
  return getVendors().find(vendor => vendor.id === id)
}

export function getPremiumVendors(): Vendor[] {
  return getVendors().filter(vendor => vendor.tier === 'premium' && vendor.status === 'approved')
}

// Market-Vendor relationships
export function getMarketVendors(): MarketVendor[] {
  return marketVendorsData as MarketVendor[]
}

export function getVendorsForMarket(marketId: string): Vendor[] {
  const relations = getMarketVendors().filter(
    mv => mv.marketId === marketId && mv.active
  )
  const vendorIds = relations.map(r => r.vendorId)
  return getApprovedVendors().filter(vendor => vendorIds.includes(vendor.id))
}

export function getMarketsForVendor(vendorId: string): Market[] {
  const relations = getMarketVendors().filter(
    mv => mv.vendorId === vendorId && mv.active
  )
  const marketIds = relations.map(r => r.marketId)
  return getActiveMarkets().filter(market => marketIds.includes(market.id))
}

// Sponsors
export function getSponsors(): Sponsor[] {
  return sponsorsData as Sponsor[]
}

export function getActiveSponsors(): Sponsor[] {
  const now = new Date()
  return getSponsors().filter(sponsor => {
    if (!sponsor.active) return false
    const start = new Date(sponsor.startDate)
    const end = new Date(sponsor.endDate)
    return now >= start && now <= end
  })
}

export function getSponsorsByTier(tier: Sponsor['tier']): Sponsor[] {
  return getActiveSponsors().filter(sponsor => sponsor.tier === tier)
}

// Get unique categories from all vendors
export function getAllCategories(): string[] {
  const categories = new Set<string>()
  getApprovedVendors().forEach(vendor => {
    vendor.categories.forEach(cat => categories.add(cat))
  })
  return Array.from(categories).sort()
}

// Get unique states from all markets
export function getAllStates(): string[] {
  const states = new Set<string>()
  getActiveMarkets().forEach(market => {
    states.add(market.state)
  })
  return Array.from(states).sort()
}
