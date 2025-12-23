'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Check, ArrowRight, ArrowLeft, Star } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { VENDOR_TIER_CONFIG, CATEGORIES } from '@/lib/utils'
import { vendorSignupSchema, VendorSignupFormData } from '@/lib/validations'
import { getActiveMarkets } from '@/lib/data'
import { VendorTier } from '@/types'
import { cn } from '@/lib/utils'

type Step = 1 | 2 | 3 | 4

export function JoinClient() {
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [selectedTier, setSelectedTier] = useState<VendorTier | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const router = useRouter()
  const markets = getActiveMarkets()

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<VendorSignupFormData>({
    resolver: zodResolver(vendorSignupSchema),
    defaultValues: {
      categories: [],
      marketIds: [],
    },
  })

  const watchCategories = watch('categories', [])
  const watchMarketIds = watch('marketIds', [])

  const toggleCategory = (category: string) => {
    const current = watchCategories || []
    if (current.includes(category)) {
      setValue('categories', current.filter(c => c !== category))
    } else {
      setValue('categories', [...current, category])
    }
  }

  const toggleMarket = (marketId: string) => {
    const current = watchMarketIds || []
    if (current.includes(marketId)) {
      setValue('marketIds', current.filter(m => m !== marketId))
    } else {
      setValue('marketIds', [...current, marketId])
    }
  }

  const onSubmit = async (data: VendorSignupFormData) => {
    if (!selectedTier) return

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      // Call API
      const response = await fetch('/api/vendor/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          tier: selectedTier,
        }),
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || 'Failed to submit')
      }

      // Save to localStorage for demo
      const pendingVendors = JSON.parse(localStorage.getItem('pendingVendors') || '[]')
      pendingVendors.push({
        id: `pending-${Date.now()}`,
        ...data,
        tier: selectedTier,
        status: 'pending',
        createdAt: new Date().toISOString(),
      })
      localStorage.setItem('pendingVendors', JSON.stringify(pendingVendors))

      // Move to success step
      setCurrentStep(4)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  const stepTitles = [
    'Choose Your Plan',
    'Checkout',
    'Profile Details',
    'Success',
  ]

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Progress indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-center gap-2">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors",
                  currentStep === step
                    ? "bg-farm-green text-white"
                    : currentStep > step
                    ? "bg-farm-green-100 text-farm-green"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {currentStep > step ? (
                  <Check className="h-5 w-5" />
                ) : (
                  step
                )}
              </div>
              {step < 4 && (
                <div
                  className={cn(
                    "h-1 w-12 mx-2 rounded-full transition-colors",
                    currentStep > step ? "bg-farm-green" : "bg-muted"
                  )}
                />
              )}
            </div>
          ))}
        </div>
        <p className="text-center mt-4 text-lg font-medium">
          {stepTitles[currentStep - 1]}
        </p>
      </div>

      {/* Step 1: Tier Selection */}
      {currentStep === 1 && (
        <div id="pricing">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground">Join Farmlyest as a Vendor</h1>
            <p className="mt-2 text-muted-foreground">
              Choose the plan that works best for your business
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {(Object.keys(VENDOR_TIER_CONFIG) as VendorTier[]).map((tier) => {
              const config = VENDOR_TIER_CONFIG[tier]
              return (
                <Card
                  key={tier}
                  className={cn(
                    "relative cursor-pointer transition-all duration-200 flex flex-col",
                    selectedTier === tier
                      ? "ring-2 ring-farm-green shadow-lg"
                      : "hover:shadow-md",
                    tier === 'premium' && "border-farm-orange"
                  )}
                  onClick={() => setSelectedTier(tier)}
                >
                  {tier === 'premium' && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="premium" className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pt-8">
                    <CardTitle>{config.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">
                        ${config.price}
                      </span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 flex-1 flex flex-col">
                    <ul className="space-y-3 flex-1">
                      {config.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-farm-green flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={cn(
                        "w-full mt-6",
                        selectedTier === tier
                          ? "bg-farm-green"
                          : tier === 'premium'
                          ? "bg-farm-orange hover:bg-farm-orange-600"
                          : ""
                      )}
                      variant={selectedTier === tier ? "default" : tier === 'premium' ? "accent" : "outline"}
                    >
                      {selectedTier === tier ? 'Selected' : 'Select Plan'}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="flex justify-center mt-8">
            <Button
              size="lg"
              disabled={!selectedTier}
              onClick={() => setCurrentStep(2)}
            >
              Continue
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Checkout Stub */}
      {currentStep === 2 && (
        <div className="max-w-lg mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Demo Checkout</CardTitle>
              <CardDescription>
                This is a demo checkout. In production, this would connect to Stripe.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">
                    {selectedTier && VENDOR_TIER_CONFIG[selectedTier].name} Plan
                  </span>
                  <span className="font-bold">
                    ${selectedTier && VENDOR_TIER_CONFIG[selectedTier].price}/mo
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Card Number</Label>
                  <Input placeholder="4242 4242 4242 4242" disabled />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Expiry</Label>
                    <Input placeholder="MM/YY" disabled />
                  </div>
                  <div>
                    <Label>CVC</Label>
                    <Input placeholder="123" disabled />
                  </div>
                </div>
              </div>

              <div className="p-4 bg-farm-green-50 rounded-lg text-center">
                <p className="text-sm text-farm-green-800">
                  ✨ Demo Mode: Click continue to simulate payment
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setCurrentStep(1)}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button className="flex-1" onClick={() => setCurrentStep(3)}>
                  Complete Payment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 3: Profile Form */}
      {currentStep === 3 && (
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Complete Your Profile</CardTitle>
              <CardDescription>
                Tell us about your business so customers can find you
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Business Info */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Business Information</h3>
                  
                  <div>
                    <Label htmlFor="businessName">Business Name *</Label>
                    <Input
                      id="businessName"
                      {...register('businessName')}
                      placeholder="e.g., Green Valley Organics"
                    />
                    {errors.businessName && (
                      <p className="text-sm text-destructive mt-1">{errors.businessName.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input
                      id="tagline"
                      {...register('tagline')}
                      placeholder="e.g., Fresh organic produce from our family to yours"
                    />
                    {errors.tagline && (
                      <p className="text-sm text-destructive mt-1">{errors.tagline.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="bio">About Your Business *</Label>
                    <Textarea
                      id="bio"
                      {...register('bio')}
                      placeholder="Tell customers about your farm, products, and what makes you special..."
                      className="min-h-[120px]"
                    />
                    {errors.bio && (
                      <p className="text-sm text-destructive mt-1">{errors.bio.message}</p>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Contact Info */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Contact Information</h3>
                  
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="contactName">Your Name *</Label>
                      <Input
                        id="contactName"
                        {...register('contactName')}
                        placeholder="John Smith"
                      />
                      {errors.contactName && (
                        <p className="text-sm text-destructive mt-1">{errors.contactName.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...register('email')}
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        {...register('phone')}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        {...register('website')}
                        placeholder="https://yourfarm.com"
                      />
                      {errors.website && (
                        <p className="text-sm text-destructive mt-1">{errors.website.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Categories */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Categories *</h3>
                  <p className="text-sm text-muted-foreground">Select all that apply</p>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => toggleCategory(category)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                          watchCategories?.includes(category)
                            ? "bg-farm-green text-white"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        )}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                  {errors.categories && (
                    <p className="text-sm text-destructive">{errors.categories.message}</p>
                  )}
                </div>

                <Separator />

                {/* Seasonality */}
                <div>
                  <Label htmlFor="seasonality">Seasonality *</Label>
                  <Input
                    id="seasonality"
                    {...register('seasonality')}
                    placeholder="e.g., Year-round, March - November"
                  />
                  {errors.seasonality && (
                    <p className="text-sm text-destructive mt-1">{errors.seasonality.message}</p>
                  )}
                </div>

                <Separator />

                {/* Markets */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Markets</h3>
                  <p className="text-sm text-muted-foreground">Select the markets where you sell</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {markets.map((market) => (
                      <button
                        key={market.id}
                        type="button"
                        onClick={() => toggleMarket(market.id)}
                        className={cn(
                          "p-3 rounded-lg text-left text-sm transition-colors border",
                          watchMarketIds?.includes(market.id)
                            ? "border-farm-green bg-farm-green-50"
                            : "border-muted hover:border-muted-foreground/50"
                        )}
                      >
                        <span className="font-medium">{market.name}</span>
                        <span className="block text-muted-foreground">
                          {market.city}, {market.state}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Socials */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Social Media</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="instagram">Instagram</Label>
                      <Input
                        id="instagram"
                        {...register('instagram')}
                        placeholder="@yourbusiness"
                      />
                    </div>
                    <div>
                      <Label htmlFor="facebook">Facebook</Label>
                      <Input
                        id="facebook"
                        {...register('facebook')}
                        placeholder="YourBusinessPage"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Terms */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="agreedToTerms"
                    {...register('agreedToTerms')}
                    className="mt-1"
                  />
                  <label htmlFor="agreedToTerms" className="text-sm">
                    I agree to the{' '}
                    <Link href="/legal/terms" className="text-farm-green hover:underline">
                      Terms of Service
                    </Link>
                    {' '}and{' '}
                    <Link href="/legal/vendor-guidelines" className="text-farm-green hover:underline">
                      Vendor Guidelines
                    </Link>
                  </label>
                </div>
                {errors.agreedToTerms && (
                  <p className="text-sm text-destructive">{errors.agreedToTerms.message}</p>
                )}

                {submitError && (
                  <div className="p-4 bg-destructive/10 text-destructive rounded-lg text-sm">
                    {submitError}
                  </div>
                )}

                <div className="flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setCurrentStep(2)}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button type="submit" className="flex-1" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 4: Success */}
      {currentStep === 4 && (
        <div className="max-w-lg mx-auto text-center">
          <div className="mx-auto h-20 w-20 rounded-full bg-farm-green-100 flex items-center justify-center mb-6">
            <Check className="h-10 w-10 text-farm-green" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Application Submitted!</h1>
          <p className="mt-4 text-muted-foreground">
            Thank you for joining Farmlyest! Your application is pending admin review. 
            We'll notify you by email once your profile is approved.
          </p>
          
          <Card className="mt-8 bg-amber-50 border-amber-200">
            <CardContent className="p-6">
              <p className="text-sm text-amber-800">
                <strong>Demo Note:</strong> In production, this would trigger an email notification 
                and the vendor would appear in the admin dashboard for approval.
              </p>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <Button variant="outline" asChild>
              <Link href="/">Return Home</Link>
            </Button>
            <Button asChild>
              <Link href="/markets">Explore Markets</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
