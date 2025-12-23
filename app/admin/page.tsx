import { Metadata } from 'next'
import AdminClient from './AdminClient'
import { generateMetadata as genMeta } from '@/lib/seo'

export const metadata: Metadata = genMeta({
  title: 'Admin Dashboard',
  description: 'Admin dashboard for managing Farmlyest vendor and sponsor applications.',
  path: '/admin',
})

export default function AdminPage() {
  return <AdminClient />
}
