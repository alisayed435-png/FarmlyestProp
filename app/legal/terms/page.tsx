import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { generateMetadata as genMeta } from '@/lib/seo'

export const metadata: Metadata = genMeta({
  title: 'Terms of Service',
  description: 'Terms and conditions for using Farmlyest platform.',
  path: '/legal/terms',
})

export default function TermsPage() {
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

        <h1 className="text-3xl font-bold text-foreground mb-2">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: December 2024</p>

        <div className="prose prose-green max-w-none">
          <h2 className="text-xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground mb-4">
            By accessing or using Farmlyest ("the Service"), you agree to be bound by these 
            Terms of Service. If you disagree with any part of these terms, you may not 
            access the Service.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">2. Description of Service</h2>
          <p className="text-muted-foreground mb-4">
            Farmlyest is a platform that connects consumers with local farmers markets and 
            vendors. We provide discovery tools, vendor profiles, and market information 
            to facilitate connections between producers and consumers.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">3. User Accounts</h2>
          <p className="text-muted-foreground mb-4">
            When you create an account with us, you must provide accurate, complete, and 
            current information. Failure to do so constitutes a breach of the Terms, which 
            may result in immediate termination of your account.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">4. Vendor Responsibilities</h2>
          <p className="text-muted-foreground mb-4">
            Vendors are responsible for ensuring all information in their profiles is 
            accurate and up-to-date. Vendors must comply with all applicable local, state, 
            and federal laws regarding food safety, business licensing, and consumer protection.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">5. Prohibited Uses</h2>
          <p className="text-muted-foreground mb-4">
            You may not use the Service for any unlawful purpose or to solicit others to 
            perform unlawful acts. You may not use the Service in any manner that could 
            damage, disable, overburden, or impair the Service.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">6. Intellectual Property</h2>
          <p className="text-muted-foreground mb-4">
            The Service and its original content, features, and functionality are owned by 
            Farmlyest and are protected by international copyright, trademark, patent, 
            trade secret, and other intellectual property laws.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">7. Third-Party Links</h2>
          <p className="text-muted-foreground mb-4">
            Our Service may contain links to third-party websites or services that are not 
            owned or controlled by Farmlyest. We have no control over and assume no 
            responsibility for the content, privacy policies, or practices of any third-party 
            websites or services.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">8. Disclaimer of Warranties</h2>
          <p className="text-muted-foreground mb-4">
            The Service is provided on an "AS IS" and "AS AVAILABLE" basis. Farmlyest makes 
            no warranties, expressed or implied, regarding the Service's reliability, 
            availability, or suitability for any particular purpose.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">9. Limitation of Liability</h2>
          <p className="text-muted-foreground mb-4">
            In no event shall Farmlyest be liable for any indirect, incidental, special, 
            consequential, or punitive damages resulting from your use of or inability to 
            use the Service.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">10. Changes to Terms</h2>
          <p className="text-muted-foreground mb-4">
            We reserve the right to modify or replace these Terms at any time. If a revision 
            is material, we will provide at least 30 days' notice prior to any new terms 
            taking effect.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">11. Contact Us</h2>
          <p className="text-muted-foreground mb-4">
            If you have any questions about these Terms, please contact us at{' '}
            <a href="mailto:legal@farmlyest.com" className="text-farm-green hover:underline">
              legal@farmlyest.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
