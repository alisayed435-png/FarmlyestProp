import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react'
import { generateMetadata as genMeta } from '@/lib/seo'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata: Metadata = genMeta({
  title: 'Vendor Guidelines',
  description: 'Guidelines and best practices for Farmlyest vendor partners.',
  path: '/legal/vendor-guidelines',
})

export default function VendorGuidelinesPage() {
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

        <h1 className="text-3xl font-bold text-foreground mb-2">Vendor Guidelines</h1>
        <p className="text-muted-foreground mb-8">
          Standards and best practices for Farmlyest vendor partners
        </p>

        <div className="prose prose-green max-w-none">
          <h2 className="text-xl font-semibold mt-8 mb-4">Welcome, Vendors!</h2>
          <p className="text-muted-foreground mb-6">
            Thank you for joining Farmlyest. These guidelines help ensure a positive 
            experience for everyone in our community. By maintaining high standards, 
            we create value for vendors and customers alike.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Profile Requirements</h2>
          
          <div className="grid gap-4 my-6">
            <Card className="bg-farm-green-50 border-farm-green-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-farm-green" />
                  Do's
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Use high-quality, authentic photos of your products</li>
                  <li>• Write accurate, detailed descriptions</li>
                  <li>• Keep your profile information up-to-date</li>
                  <li>• Respond promptly to customer inquiries</li>
                  <li>• Display accurate pricing and availability</li>
                  <li>• Highlight any certifications (organic, non-GMO, etc.)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-red-50 border-red-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-500" />
                  Don'ts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Use stock photos or images that don't represent your products</li>
                  <li>• Make false claims about certifications or sourcing</li>
                  <li>• Include offensive or inappropriate content</li>
                  <li>• Spam customers or engage in aggressive marketing</li>
                  <li>• Misrepresent your business location or practices</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <h2 className="text-xl font-semibold mt-8 mb-4">Quality Standards</h2>
          <p className="text-muted-foreground mb-4">
            All vendors must adhere to these quality standards:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Products must meet all local, state, and federal food safety regulations</li>
            <li>Vendors must have appropriate licenses and permits</li>
            <li>Organic claims must be backed by valid certification</li>
            <li>Products should be fresh, well-handled, and properly stored</li>
            <li>Packaging must comply with labeling requirements</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Communication Standards</h2>
          <p className="text-muted-foreground mb-4">
            Professional communication builds trust:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Respond to inquiries within 24-48 hours</li>
            <li>Be courteous and professional in all interactions</li>
            <li>Clearly communicate availability and lead times</li>
            <li>Notify customers of any changes to market attendance</li>
            <li>Handle complaints gracefully and fairly</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Tier Benefits & Expectations</h2>
          
          <h3 className="text-lg font-medium mt-6 mb-3">Free Tier</h3>
          <p className="text-muted-foreground mb-4">
            Basic listing with essential business information. Great for getting started 
            and testing the platform.
          </p>

          <h3 className="text-lg font-medium mt-6 mb-3">Pro Tier ($19/month)</h3>
          <p className="text-muted-foreground mb-4">
            Enhanced visibility with featured placement, multiple photos, and detailed 
            product listings. Pro vendors should maintain active profiles and respond 
            quickly to inquiries.
          </p>

          <h3 className="text-lg font-medium mt-6 mb-3">Premium Tier ($49/month)</h3>
          <p className="text-muted-foreground mb-4">
            Maximum exposure with priority placement, SEO benefits, and promotional 
            opportunities. Premium vendors are ambassadors for the platform and should 
            exemplify best practices.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">Account Suspension</h2>
          <p className="text-muted-foreground mb-4">
            Accounts may be suspended for:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Violation of these guidelines</li>
            <li>Repeated customer complaints</li>
            <li>Fraudulent activity or misrepresentation</li>
            <li>Failure to maintain required licenses</li>
            <li>Inactivity for extended periods (Pro/Premium tiers)</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">Getting Help</h2>
          <p className="text-muted-foreground mb-4">
            We're here to help you succeed! Contact our vendor support team at{' '}
            <a href="mailto:vendors@farmlyest.com" className="text-farm-green hover:underline">
              vendors@farmlyest.com
            </a>
            {' '}for assistance with your profile, marketing tips, or any questions.
          </p>
        </div>
      </div>
    </div>
  )
}
