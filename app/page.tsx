import { 
  Hero, 
  HowItWorks, 
  FeaturedMarkets, 
  FeaturedVendors, 
  SponsorStrip,
  CTASection 
} from '@/components/sections'
import { generateOrganizationSchema } from '@/lib/seo'

export default function HomePage() {
  const jsonLd = generateOrganizationSchema()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <HowItWorks />
      <FeaturedMarkets />
      <FeaturedVendors />
      <SponsorStrip />
      <CTASection />
    </>
  )
}
