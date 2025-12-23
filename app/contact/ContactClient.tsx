'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, MapPin, Clock, Send, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { contactFormSchema, ContactFormData } from '@/lib/validations'

export function ContactClient() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log('Contact form submission:', data)
    
    setIsSubmitting(false)
    setIsSuccess(true)
    reset()
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          Get in Touch
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Have a question, feedback, or want to learn more about Farmlyest? 
          We'd love to hear from you.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2 max-w-5xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-farm-green-100 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-farm-green" />
                </div>
                <div>
                  <h3 className="font-medium">Email</h3>
                  <a 
                    href="mailto:hello@farmlyest.com"
                    className="text-muted-foreground hover:text-farm-green transition-colors"
                  >
                    hello@farmlyest.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-farm-green-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-farm-green" />
                </div>
                <div>
                  <h3 className="font-medium">Location</h3>
                  <p className="text-muted-foreground">
                    Austin, Texas<br />
                    United States
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-farm-green-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-farm-green" />
                </div>
                <div>
                  <h3 className="font-medium">Response Time</h3>
                  <p className="text-muted-foreground">
                    We typically respond within 1-2 business days
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
            <div className="space-y-2 text-muted-foreground">
              <p>
                <strong>Vendors:</strong> Questions about joining? Visit our{' '}
                <a href="/join" className="text-farm-green hover:underline">
                  vendor signup page
                </a>
              </p>
              <p>
                <strong>Sponsors:</strong> Interested in advertising? Check out{' '}
                <a href="/sponsor" className="text-farm-green hover:underline">
                  sponsorship opportunities
                </a>
              </p>
              <p>
                <strong>Markets:</strong> Want to list your market? Email us at{' '}
                <a href="mailto:markets@farmlyest.com" className="text-farm-green hover:underline">
                  markets@farmlyest.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <Card>
          <CardContent className="pt-6">
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="mx-auto h-16 w-16 rounded-full bg-farm-green-100 flex items-center justify-center mb-4">
                  <Check className="h-8 w-8 text-farm-green" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for reaching out. We'll get back to you soon.
                </p>
                <Button onClick={() => setIsSuccess(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    {...register('name')}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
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

                <div>
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    {...register('subject')}
                    placeholder="How can we help?"
                  />
                  {errors.subject && (
                    <p className="text-sm text-destructive mt-1">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    {...register('message')}
                    placeholder="Tell us more..."
                    className="min-h-[150px]"
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive mt-1">{errors.message.message}</p>
                  )}
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
