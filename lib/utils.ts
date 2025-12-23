import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim()
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length).trim() + '...'
}

export const VENDOR_TIER_CONFIG = {
  free: {
    name: 'Free',
    price: 0,
    maxImages: 1,
    features: [
      'Basic profile listing',
      'Link to one farmers market',
      'Contact information display',
    ],
    color: 'bg-gray-100 text-gray-800',
  },
  pro: {
    name: 'Pro',
    price: 19,
    maxImages: 3,
    features: [
      'Enhanced profile listing',
      'Up to 3 product images',
      'Link to multiple markets',
      'Social media links',
      'Priority in search results',
    ],
    color: 'bg-farm-green-100 text-farm-green-800',
  },
  premium: {
    name: 'Premium',
    price: 49,
    maxImages: 10,
    features: [
      'Featured vendor badge',
      'Up to 10 product images',
      'Gallery slideshow',
      'Premium placement on homepage',
      'Priority customer support',
      'Analytics dashboard (coming soon)',
    ],
    color: 'bg-farm-orange-100 text-farm-orange-800',
  },
}

export const SPONSOR_TIER_CONFIG = {
  local: {
    name: 'Local',
    price: 99,
    description: 'Perfect for local businesses targeting a specific market area',
    features: [
      'Logo on market pages in your area',
      '1 targeted region',
      'Monthly analytics report',
    ],
  },
  regional: {
    name: 'Regional',
    price: 299,
    description: 'Reach customers across multiple states',
    features: [
      'Logo on all market pages in region',
      'Up to 5 states',
      'Homepage sponsor strip rotation',
      'Weekly analytics reports',
    ],
  },
  national: {
    name: 'National',
    price: 799,
    description: 'Maximum visibility across the entire platform',
    features: [
      'Logo on all pages',
      'Premium homepage placement',
      'Featured sponsor section',
      'Real-time analytics dashboard',
      'Dedicated account manager',
    ],
  },
}

export const CATEGORIES = [
  'Produce',
  'Organic',
  'Vegetables',
  'Fruit',
  'Dairy',
  'Cheese',
  'Eggs',
  'Meat',
  'Poultry',
  'Pork',
  'Beef',
  'Seafood',
  'Baked Goods',
  'Bread',
  'Pastries',
  'Honey',
  'Specialty Foods',
  'Flowers',
  'Crafts',
  'Art',
]

export const US_STATES = [
  { value: 'AL', label: 'Alabama' },
  { value: 'AK', label: 'Alaska' },
  { value: 'AZ', label: 'Arizona' },
  { value: 'AR', label: 'Arkansas' },
  { value: 'CA', label: 'California' },
  { value: 'CO', label: 'Colorado' },
  { value: 'CT', label: 'Connecticut' },
  { value: 'DE', label: 'Delaware' },
  { value: 'FL', label: 'Florida' },
  { value: 'GA', label: 'Georgia' },
  { value: 'HI', label: 'Hawaii' },
  { value: 'ID', label: 'Idaho' },
  { value: 'IL', label: 'Illinois' },
  { value: 'IN', label: 'Indiana' },
  { value: 'IA', label: 'Iowa' },
  { value: 'KS', label: 'Kansas' },
  { value: 'KY', label: 'Kentucky' },
  { value: 'LA', label: 'Louisiana' },
  { value: 'ME', label: 'Maine' },
  { value: 'MD', label: 'Maryland' },
  { value: 'MA', label: 'Massachusetts' },
  { value: 'MI', label: 'Michigan' },
  { value: 'MN', label: 'Minnesota' },
  { value: 'MS', label: 'Mississippi' },
  { value: 'MO', label: 'Missouri' },
  { value: 'MT', label: 'Montana' },
  { value: 'NE', label: 'Nebraska' },
  { value: 'NV', label: 'Nevada' },
  { value: 'NH', label: 'New Hampshire' },
  { value: 'NJ', label: 'New Jersey' },
  { value: 'NM', label: 'New Mexico' },
  { value: 'NY', label: 'New York' },
  { value: 'NC', label: 'North Carolina' },
  { value: 'ND', label: 'North Dakota' },
  { value: 'OH', label: 'Ohio' },
  { value: 'OK', label: 'Oklahoma' },
  { value: 'OR', label: 'Oregon' },
  { value: 'PA', label: 'Pennsylvania' },
  { value: 'RI', label: 'Rhode Island' },
  { value: 'SC', label: 'South Carolina' },
  { value: 'SD', label: 'South Dakota' },
  { value: 'TN', label: 'Tennessee' },
  { value: 'TX', label: 'Texas' },
  { value: 'UT', label: 'Utah' },
  { value: 'VT', label: 'Vermont' },
  { value: 'VA', label: 'Virginia' },
  { value: 'WA', label: 'Washington' },
  { value: 'WV', label: 'West Virginia' },
  { value: 'WI', label: 'Wisconsin' },
  { value: 'WY', label: 'Wyoming' },
]

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]
