'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, ArrowRight, Building2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { SPONSOR_TIER_CONFIG, US_STATES } from '@/lib/utils'
import { sponsorSignupSchema, SponsorSignupFormData } from '@/lib/validations'
import { SponsorTier } from '@/types'
import { cn } from '@/lib/utils'

export function SponsorClient() {
  const [selectedTier, setSelectedTier] = useState<SponsorTier | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<SponsorSignupFormData>({
    resolver: zodResolver(sponsorSignupSchema),
    defaultValues: {
      tier: 'local',
      regions: [],
    },
  })

  const watchRegions = watch('regions', [])

  const toggleRegion = (region: string) => {
    const current = watchRegions || []
    if (current.includes(region)) {
      setValue('regions', current.filter(r => r !== region))
    } else {
      setValue('regions', [...current, region])
    }
  }

  const selectAllRegions = () => {
    setValue('regions', ['all'])
  }

  const onSubmit = async (data: SponsorSignupFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const response = await fetch('/api/sponsor/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || 'Failed to submit')
      }

      // Save to localStorage for demo
      const pendingSponsors = JSON.parse(localStorage.getItem('pendingSponsors') || '[]')
      pendingSponsors.push({
        id: `pending-sponsor-${Date.now()}`,
        ...data,
        status: 'pending',
        createdAt: new Date().toISOString(),
      })
      localStorage.setItem('pendingSponsors', JSON.stringify(pendingSponsors))

      setIsSuccess(true)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-lg mx-auto text-center">
          <div className="mx-auto h-20 w-20 rounded-full bg-farm-green-100 flex items-center justify-center mb-6">
            <Check className="h-10 w-10 text-farm-green" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Application Submitted!</h1>
          <p className="mt-4 text-muted-foreground">
            Thank you for your interest in sponsoring Farmlyest! Our team will review your 
            application and reach out within 2 business days.
          </p>
          
          <Card className="mt-8 bg-amber-50 border-amber-200">
            <CardContent className="p-6">
              <p className="text-sm text-amber-800">
                <strong>Demo Note:</strong> In production, this would trigger an email to 
                our sales team and send a confirmation to the sponsor.
              </p>
            </CardContent>
          </Card>

          <Button className="mt-8" asChild>
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <Badge className="mb-4">Sponsorship Opportunities</Badge>
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          Reach Local Food Enthusiasts
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Connect your brand with engaged communities passionate about local food, 
          sustainable agriculture, and supporting small businesses.
        </p>
      </div>

      {!showForm ? (
        <>
          {/* Tier Cards */}
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto mb-12">
            {(Object.keys(SPONSOR_TIER_CONFIG) as SponsorTier[]).map((tier) => {
              const config = SPONSOR_TIER_CONFIG[tier]
              return (
                <Card
                  key={tier}
                  className={cn(
                    "relative cursor-pointer transition-all duration-200 flex flex-col",
                    selectedTier === tier
                      ? "ring-2 ring-farm-green shadow-lg"
                      : "hover:shadow-md",
                    tier === 'national' && "border-farm-orange"
                  )}
                  onClick={() => setSelectedTier(tier)}
                >
                  {tier === 'national' && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="premium">Best Value</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pt-8">
                    <CardTitle>{config.name}</CardTitle>
                    <CardDescription className="mt-2">{config.description}</CardDescription>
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
                        selectedTier === tier && "bg-farm-green"
                      )}
                      variant={selectedTier === tier ? "default" : tier === 'national' ? "accent" : "outline"}
                    >
                      {selectedTier === tier ? 'Selected' : 'Select'}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Benefits */}
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-center mb-8">Why Sponsor Farmlyest?</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto h-14 w-14 rounded-full bg-farm-green-100 flex items-center justify-center mb-4">
                  <Building2 className="h-7 w-7 text-farm-green" />
                </div>
                <h3 className="font-semibold">Targeted Audience</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Reach consumers actively seeking local, sustainable products
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto h-14 w-14 rounded-full bg-farm-green-100 flex items-center justify-center mb-4">
                  <Check className="h-7 w-7 text-farm-green" />
                </div>
                <h3 className="font-semibold">Brand Alignment</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Associate your brand with community values and sustainability
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto h-14 w-14 rounded-full bg-farm-green-100 flex items-center justify-center mb-4">
                  <ArrowRight className="h-7 w-7 text-farm-green" />
                </div>
                <h3 className="font-semibold">Measurable Results</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Track impressions, clicks, and engagement with detailed analytics
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              size="lg"
              disabled={!selectedTier}
              onClick={() => {
                if (selectedTier) {
                  setValue('tier', selectedTier)
                  setShowForm(true)
                }
              }}
            >
              Continue to Application
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </>
      ) : (
        /* Sponsor Form */
        <div className="max-w-2xl mx-auto">
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => setShowForm(false)}
          >
            ← Back to plans
          </Button>

          <Card>
            <CardHeader>
              <CardTitle>Sponsor Application</CardTitle>
              <CardDescription>
                {selectedTier && SPONSOR_TIER_CONFIG[selectedTier].name} Sponsorship - 
                ${selectedTier && SPONSOR_TIER_CONFIG[selectedTier].price}/month
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Company Info */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Company Information</h3>
                  
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        {...register('companyName')}
                        placeholder="Acme Corp"
                      />
                      {errors.companyName && (
                        <p className="text-sm text-destructive mt-1">{errors.companyName.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="website">Website *</Label>
                      <Input
                        id="website"
                        {...register('website')}
                        placeholder="https://yourcompany.com"
                      />
                      {errors.website && (
                        <p className="text-sm text-destructive mt-1">{errors.website.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input
                      id="tagline"
                      {...register('tagline')}
                      placeholder="Your catchy slogan (max 100 chars)"
                    />
                    {errors.tagline && (
                      <p className="text-sm text-destructive mt-1">{errors.tagline.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="logoUrl">Logo URL</Label>
                    <Input
                      id="logoUrl"
                      {...register('logoUrl')}
                      placeholder="https://yoursite.com/logo.png"
                    />
                    {errors.logoUrl && (
                      <p className="text-sm text-destructive mt-1">{errors.logoUrl.message}</p>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Contact Info */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Contact Information</h3>
                  
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="contactName">Contact Name *</Label>
                      <Input
                        id="contactName"
                        {...register('contactName')}
                        placeholder="Jane Doe"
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
                        placeholder="jane@company.com"
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      {...register('phone')}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <Separator />

                {/* Targeting */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Targeting</h3>
                  
                  <div>
                    <Label htmlFor="startDate">Desired Start Date *</Label>
                    <Input
                      id="startDate"
                      type="date"
                      {...register('startDate')}
                    />
                    {errors.startDate && (
                      <p className="text-sm text-destructive mt-1">{errors.startDate.message}</p>
                    )}
                  </div>

                  <div>
                    <Label>Target Regions *</Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      Select the states you want to target
                    </p>
                    
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mb-3"
                      onClick={selectAllRegions}
                    >
                      Select All (National)
                    </Button>

                    <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-2 border rounded-lg">
                      {watchRegions?.includes('all') ? (
                        <Badge className="bg-farm-green">All Regions (National)</Badge>
                      ) : (
                        US_STATES.map((state) => (
                          <button
                            key={state.value}
                            type="button"
                            onClick={() => toggleRegion(state.value)}
                            className={cn(
                              "px-2 py-1 rounded text-xs font-medium transition-colors",
                              watchRegions?.includes(state.value)
                                ? "bg-farm-green text-white"
                                : "bg-muted text-muted-foreground hover:bg-muted/80"
                            )}
                          >
                            {state.value}
                          </button>
                        ))
                      )}
                    </div>
                    {errors.regions && (
                      <p className="text-sm text-destructive mt-1">{errors.regions.message}</p>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Message */}
                <div>
                  <Label htmlFor="message">Additional Message</Label>
                  <Textarea
                    id="message"
                    {...register('message')}
                    placeholder="Tell us about your goals for this sponsorship..."
                    className="min-h-[80px]"
                  />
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
                    <Link href="/legal/sponsorship-policy" className="text-farm-green hover:underline">
                      Sponsorship Policy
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

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
