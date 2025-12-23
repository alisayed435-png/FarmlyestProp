import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { generateMetadata as genMeta } from '@/lib/seo'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SPONSOR_TIER_CONFIG } from '@/lib/utils'

export const metadata: Metadata = genMeta({
  title: 'Sponsorship Policy',
  description: 'Advertising and sponsorship policies for Farmlyest platform.',
  path: '/legal/sponsorship-policy',
})

export default function SponsorshipPolicyPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <Link 
          href="/legal"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Legal
        </Link>

        <h1 className="text-3xl font-bold text-foreground mb-2">Sponsorship Policy</h1>
        <p className="text-muted-foreground mb-8">
          Guidelines for advertisers and sponsors on Farmlyest
        </p>

        <div className="prose prose-green max-w-none">
          <h2 className="text-xl font-semibold mt-8 mb-4">About Sponsorships</h2>
          <p className="text-muted-foreground mb-6">
            Farmlyest offers sponsorship opportunities for businesses that align with 
            our mission of connecting communities with local food. Sponsors help support 
            the platform while gaining visibility among our engaged audience.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Sponsorship Tiers</h2>
          
          <div className="grid gap-4 my-6">
            {Object.entries(SPONSOR_TIER_CONFIG).map(([key, tier]) => (
              <Card key={key} className="border-farm-green-200">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex justify-between items-center">
                    <span>{tier.name}</span>
                    <span className="text-farm-green">${tier.price}/month</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-3">{tier.description}</p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {tier.features.slice(0, 3).map((feature, i) => (
                      <li key={i}>• {feature}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <h2 className="text-xl font-semibold mt-8 mb-4">Acceptable Content</h2>
          <p className="text-muted-foreground mb-4">
            Sponsor content must be:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Relevant to our audience (food, agriculture, sustainability, local business)</li>
            <li>Accurate and not misleading</li>
            <li>Family-friendly and appropriate for all ages</li>
            <li>Compliant with all advertising regulations</li>
            <li>Respectful of our community values</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Prohibited Content</h2>
          <p className="text-muted-foreground mb-4">
            The following content is not permitted:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Tobacco, alcohol, or cannabis products</li>
            <li>Political advertising or advocacy</li>
            <li>Gambling or betting services</li>
            <li>Adult content or services</li>
            <li>Weapons or ammunition</li>
            <li>Multi-level marketing or get-rich-quick schemes</li>
            <li>Products making unsubstantiated health claims</li>
            <li>Content that disparages competitors or individuals</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Creative Requirements</h2>
          <p className="text-muted-foreground mb-4">
            All sponsor creative assets must meet these specifications:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Logo: PNG or SVG format, minimum 200x200px</li>
            <li>Banner: 1200x400px recommended for homepage placement</li>
            <li>Description: Maximum 200 characters for listing display</li>
            <li>Landing URL: Valid, secure (HTTPS) website</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Review Process</h2>
          <p className="text-muted-foreground mb-4">
            All sponsorship applications undergo a review process:
          </p>
          <ol className="list-decimal list-inside text-muted-foreground mb-4 space-y-2">
            <li>Submit application through our sponsor portal</li>
            <li>Our team reviews for alignment with policies (1-2 business days)</li>
            <li>If approved, you'll receive confirmation and setup instructions</li>
            <li>Submit creative assets for review</li>
            <li>Upon creative approval, sponsorship goes live</li>
          </ol>

          <h2 className="text-xl font-semibold mt-8 mb-4">Billing & Cancellation</h2>
          <p className="text-muted-foreground mb-4">
            Sponsorship billing terms:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Monthly billing on the date of signup</li>
            <li>No long-term contracts required</li>
            <li>Cancel anytime with 30 days notice</li>
            <li>Upgrades take effect immediately</li>
            <li>Downgrades take effect at next billing cycle</li>
            <li>Refunds considered on case-by-case basis</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Performance & Reporting</h2>
          <p className="text-muted-foreground mb-4">
            Regional and National tier sponsors receive:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Monthly performance reports</li>
            <li>Impression and click data</li>
            <li>Geographic distribution of views</li>
            <li>Recommendations for optimization</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Policy Violations</h2>
          <p className="text-muted-foreground mb-4">
            Violation of this policy may result in:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Immediate removal of sponsorship content</li>
            <li>Suspension or termination of sponsorship agreement</li>
            <li>Forfeiture of any prepaid fees</li>
            <li>Permanent ban from future sponsorship opportunities</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Contact</h2>
          <p className="text-muted-foreground mb-4">
            For sponsorship inquiries, contact our partnerships team at{' '}
            <a href="mailto:sponsors@farmlyest.com" className="text-farm-green hover:underline">
              sponsors@farmlyest.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
