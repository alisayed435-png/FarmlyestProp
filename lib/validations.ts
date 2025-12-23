import { z } from 'zod'

export const vendorSignupSchema = z.object({
  // Step 1: Tier selection (handled separately)
  
  // Step 3: Profile info
  businessName: z.string().min(2, 'Business name must be at least 2 characters'),
  tagline: z.string().max(100, 'Tagline must be less than 100 characters').optional(),
  bio: z.string().min(50, 'Bio must be at least 50 characters').max(1000, 'Bio must be less than 1000 characters'),
  
  // Contact
  contactName: z.string().min(2, 'Contact name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  
  // Details
  website: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  categories: z.array(z.string()).min(1, 'Please select at least one category'),
  seasonality: z.string().min(1, 'Please specify your seasonality'),
  
  // Markets
  marketIds: z.array(z.string()).optional(),
  
  // Socials
  instagram: z.string().optional(),
  facebook: z.string().optional(),
  
  // Terms
  agreedToTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the terms and conditions' }),
  }),
})

export type VendorSignupFormData = z.infer<typeof vendorSignupSchema>

export const sponsorSignupSchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  contactName: z.string().min(2, 'Contact name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  website: z.string().url('Please enter a valid URL'),
  logoUrl: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  tagline: z.string().max(100, 'Tagline must be less than 100 characters').optional(),
  tier: z.enum(['local', 'regional', 'national']),
  regions: z.array(z.string()).min(1, 'Please select at least one region'),
  startDate: z.string().min(1, 'Please select a start date'),
  message: z.string().optional(),
  agreedToTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the terms and conditions' }),
  }),
})

export type SponsorSignupFormData = z.infer<typeof sponsorSignupSchema>

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
