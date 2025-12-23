import { Metadata } from 'next'
import { JoinClient } from './JoinClient'
import { generateMetadata as genMeta } from '@/lib/seo'

export const metadata: Metadata = genMeta({
  title: 'Join as a Vendor',
  description: 'Join Farmlyest to connect with customers at farmers markets. Choose from Free, Pro, or Premium plans.',
  path: '/join',
})

export default function JoinPage() {
  return <JoinClient />
}
