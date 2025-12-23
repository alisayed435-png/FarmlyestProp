import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { generateMetadata as genMeta } from '@/lib/seo'

export const metadata: Metadata = genMeta({
  title: 'Privacy Policy',
  description: 'How Farmlyest collects, uses, and protects your personal information.',
  path: '/legal/privacy',
})

export default function PrivacyPage() {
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

        <h1 className="text-3xl font-bold text-foreground mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-8">Last updated: December 2024</p>

        <div className="prose prose-green max-w-none">
          <h2 className="text-xl font-semibold mt-8 mb-4">1. Introduction</h2>
          <p className="text-muted-foreground mb-4">
            At Farmlyest, we take your privacy seriously. This Privacy Policy explains how 
            we collect, use, disclose, and safeguard your information when you use our 
            platform.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">2. Information We Collect</h2>
          <h3 className="text-lg font-medium mt-6 mb-3">Personal Information</h3>
          <p className="text-muted-foreground mb-4">
            We may collect personal information that you voluntarily provide when 
            registering, including:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Name and contact information</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Business information (for vendors)</li>
            <li>Location data</li>
          </ul>

          <h3 className="text-lg font-medium mt-6 mb-3">Automatically Collected Information</h3>
          <p className="text-muted-foreground mb-4">
            When you access our Service, we may automatically collect:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Device information and identifiers</li>
            <li>Browser type and version</li>
            <li>IP address</li>
            <li>Usage patterns and preferences</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">3. How We Use Your Information</h2>
          <p className="text-muted-foreground mb-4">We use collected information to:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Provide, operate, and maintain our Service</li>
            <li>Improve and personalize user experience</li>
            <li>Process transactions and send related information</li>
            <li>Send promotional communications (with your consent)</li>
            <li>Respond to inquiries and provide customer support</li>
            <li>Monitor and analyze usage trends</li>
            <li>Detect and prevent fraudulent activities</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">4. Information Sharing</h2>
          <p className="text-muted-foreground mb-4">
            We may share your information in the following situations:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>With vendors and markets you choose to interact with</li>
            <li>With service providers who assist in our operations</li>
            <li>To comply with legal obligations</li>
            <li>To protect our rights and safety</li>
            <li>With your explicit consent</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">5. Data Security</h2>
          <p className="text-muted-foreground mb-4">
            We implement appropriate technical and organizational security measures to 
            protect your personal information. However, no method of transmission over 
            the Internet is 100% secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">6. Your Rights</h2>
          <p className="text-muted-foreground mb-4">
            Depending on your location, you may have the right to:
          </p>
          <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
            <li>Access your personal information</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Opt-out of marketing communications</li>
            <li>Data portability</li>
            <li>Withdraw consent</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-4">7. Cookies</h2>
          <p className="text-muted-foreground mb-4">
            We use cookies and similar tracking technologies to track activity on our 
            Service. You can instruct your browser to refuse all cookies or indicate when 
            a cookie is being sent.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">8. Children's Privacy</h2>
          <p className="text-muted-foreground mb-4">
            Our Service is not intended for children under 13. We do not knowingly collect 
            personal information from children under 13. If we become aware of such 
            collection, we will take steps to delete the information.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">9. Changes to This Policy</h2>
          <p className="text-muted-foreground mb-4">
            We may update this Privacy Policy from time to time. We will notify you of 
            changes by posting the new policy on this page and updating the "Last updated" 
            date.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-4">10. Contact Us</h2>
          <p className="text-muted-foreground mb-4">
            For questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:privacy@farmlyest.com" className="text-farm-green hover:underline">
              privacy@farmlyest.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
