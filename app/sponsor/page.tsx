import { Metadata } from 'next'
import { SponsorClient } from './SponsorClient'
import { generateMetadata as genMeta } from '@/lib/seo'

export const metadata: Metadata = genMeta({
  title: 'Advertise with Farmlyest',
  description: 'Reach local food enthusiasts by sponsoring Farmlyest. Connect your brand with engaged communities.',
  path: '/sponsor',
})

export default function SponsorPage() {
  return <SponsorClient />
}
