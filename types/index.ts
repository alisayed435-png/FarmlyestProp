// Market Types
export interface Market {
  id: string;
  slug: string;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  schedule: MarketSchedule;
  categories: string[];
  imageUrl: string;
  website?: string;
  phone?: string;
  email?: string;
  lat?: number;
  lng?: number;
  featured?: boolean;
  active: boolean;
}

export interface MarketSchedule {
  days: string[];
  hours: string;
  season: 'year-round' | 'seasonal';
  seasonStart?: string;
  seasonEnd?: string;
}

// Vendor Types
export type VendorTier = 'free' | 'pro' | 'premium';

export interface Vendor {
  id: string;
  slug: string;
  name: string;
  tagline?: string;
  bio: string;
  logo?: string;
  images: string[];
  categories: string[];
  seasonality: string;
  website?: string;
  shopUrl?: string;
  email?: string;
  phone?: string;
  socials: VendorSocials;
  tier: VendorTier;
  featured?: boolean;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface VendorSocials {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  tiktok?: string;
}

// Market-Vendor Join
export interface MarketVendor {
  marketId: string;
  vendorId: string;
  active: boolean;
  startDate?: string;
}

// Sponsor Types
export type SponsorTier = 'local' | 'regional' | 'national';

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  website: string;
  tagline?: string;
  tier: SponsorTier;
  regions: string[];
  startDate: string;
  endDate: string;
  active: boolean;
}

// Form submission types
export interface VendorSignupData {
  name: string;
  email: string;
  phone?: string;
  businessName: string;
  tagline?: string;
  bio: string;
  website?: string;
  categories: string[];
  seasonality: string;
  tier: VendorTier;
  marketIds: string[];
  socials: VendorSocials;
  agreedToTerms: boolean;
}

export interface SponsorSignupData {
  companyName: string;
  contactName: string;
  email: string;
  phone?: string;
  website: string;
  logoUrl?: string;
  tagline?: string;
  tier: SponsorTier;
  regions: string[];
  startDate: string;
  message?: string;
  agreedToTerms: boolean;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Filter types
export interface MarketFilters {
  search: string;
  state: string;
  day: string;
  season: string;
  category: string;
}

export interface VendorFilters {
  search: string;
  category: string;
  tier: string;
}
