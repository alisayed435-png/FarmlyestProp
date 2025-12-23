import { Metadata } from 'next'
import Link from 'next/link'
import { FileText, Shield, Users, Building2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { generateMetadata as genMeta } from '@/lib/seo'

export const metadata: Metadata = genMeta({
  title: 'Legal',
  description: 'Legal information, terms of service, privacy policy, and guidelines for Farmlyest.',
  path: '/legal',
})

const legalPages = [
  {
    title: 'Terms of Service',
    description: 'Our terms and conditions for using Farmlyest',
    href: '/legal/terms',
    icon: FileText,
  },
  {
    title: 'Privacy Policy',
    description: 'How we collect, use, and protect your data',
    href: '/legal/privacy',
    icon: Shield,
  },
  {
    title: 'Vendor Guidelines',
    description: 'Requirements and best practices for vendors',
    href: '/legal/vendor-guidelines',
    icon: Users,
  },
  {
    title: 'Sponsorship Policy',
    description: 'Terms for sponsors and advertisers',
    href: '/legal/sponsorship-policy',
    icon: Building2,
  },
]

export default function LegalPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          Legal Information
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Important policies and guidelines for using Farmlyest
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
        {legalPages.map((page) => (
          <Link key={page.href} href={page.href}>
            <Card className="h-full hover:shadow-md transition-all duration-200 cursor-pointer group">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-farm-green-100 flex items-center justify-center group-hover:bg-farm-green group-hover:text-white transition-colors">
                    <page.icon className="h-5 w-5 text-farm-green group-hover:text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg group-hover:text-farm-green transition-colors">
                      {page.title}
                    </CardTitle>
                    <CardDescription>{page.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-12 text-center text-sm text-muted-foreground">
        <p>
          Last updated: December 2024
        </p>
        <p className="mt-2">
          Questions? Contact us at{' '}
          <a href="mailto:legal@farmlyest.com" className="text-farm-green hover:underline">
            legal@farmlyest.com
          </a>
        </p>
      </div>
    </div>
  )
}
