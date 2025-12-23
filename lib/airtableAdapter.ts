/**
 * Airtable Adapter Scaffold
 * 
 * This file provides placeholder functions for integrating with Airtable.
 * In production, replace the JSON data loaders with these Airtable functions.
 * 
 * Setup:
 * 1. Install airtable: npm install airtable
 * 2. Add env vars: AIRTABLE_API_KEY, AIRTABLE_BASE_ID
 * 3. Create tables matching the data models in /types
 * 4. Replace imports in /lib/data.ts with these functions
 */

import { Market, Vendor, MarketVendor, Sponsor } from '@/types'

// Uncomment and configure when ready to use Airtable
// import Airtable from 'airtable'
// 
// const base = new Airtable({
//   apiKey: process.env.AIRTABLE_API_KEY,
// }).base(process.env.AIRTABLE_BASE_ID!)

// Table names - customize these to match your Airtable base
const TABLES = {
  MARKETS: 'Markets',
  VENDORS: 'Vendors',
  MARKET_VENDORS: 'MarketVendors',
  SPONSORS: 'Sponsors',
}

/**
 * Fetch all markets from Airtable
 */
export async function fetchMarketsFromAirtable(): Promise<Market[]> {
  // TODO: Implement Airtable fetch
  // const records = await base(TABLES.MARKETS).select().all()
  // return records.map(record => ({
  //   id: record.id,
  //   slug: record.get('slug') as string,
  //   name: record.get('name') as string,
  //   // ... map other fields
  // }))
  
  console.warn('Airtable adapter not configured - using local JSON data')
  return []
}

/**
 * Fetch all vendors from Airtable
 */
export async function fetchVendorsFromAirtable(): Promise<Vendor[]> {
  // TODO: Implement Airtable fetch
  console.warn('Airtable adapter not configured - using local JSON data')
  return []
}

/**
 * Fetch all market-vendor relationships from Airtable
 */
export async function fetchMarketVendorsFromAirtable(): Promise<MarketVendor[]> {
  // TODO: Implement Airtable fetch
  console.warn('Airtable adapter not configured - using local JSON data')
  return []
}

/**
 * Fetch all sponsors from Airtable
 */
export async function fetchSponsorsFromAirtable(): Promise<Sponsor[]> {
  // TODO: Implement Airtable fetch
  console.warn('Airtable adapter not configured - using local JSON data')
  return []
}

/**
 * Create a new vendor signup in Airtable
 */
export async function createVendorInAirtable(vendorData: Partial<Vendor>): Promise<string> {
  // TODO: Implement Airtable create
  // const record = await base(TABLES.VENDORS).create([
  //   { fields: vendorData }
  // ])
  // return record[0].id
  
  console.warn('Airtable adapter not configured - vendor not saved')
  return `demo-${Date.now()}`
}

/**
 * Create a new sponsor signup in Airtable
 */
export async function createSponsorInAirtable(sponsorData: Partial<Sponsor>): Promise<string> {
  // TODO: Implement Airtable create
  console.warn('Airtable adapter not configured - sponsor not saved')
  return `demo-${Date.now()}`
}

/**
 * Update a vendor status in Airtable
 */
export async function updateVendorStatusInAirtable(
  vendorId: string, 
  status: 'pending' | 'approved' | 'rejected'
): Promise<void> {
  // TODO: Implement Airtable update
  // await base(TABLES.VENDORS).update(vendorId, { status })
  console.warn('Airtable adapter not configured - status not updated')
}
