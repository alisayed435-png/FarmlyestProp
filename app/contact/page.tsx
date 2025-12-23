import { Metadata } from 'next'
import { ContactClient } from './ContactClient'
import { generateMetadata as genMeta } from '@/lib/seo'

export const metadata: Metadata = genMeta({
  title: 'Contact Us',
  description: 'Get in touch with the Farmlyest team. We\'d love to hear from you.',
  path: '/contact',
})

export default function ContactPage() {
  return <ContactClient />
}
