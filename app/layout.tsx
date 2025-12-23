import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header, Footer } from '@/components/layout'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Farmlyest — Making Local Lovely',
  description: 'Connect with local farmers, makers, and food producers at farmers markets near you. Discover fresh produce, artisan goods, and support your local community.',
  keywords: ['farmers market', 'local food', 'farm fresh', 'organic produce', 'local vendors', 'sustainable farming'],
  authors: [{ name: 'Farmlyest' }],
  creator: 'Farmlyest',
  publisher: 'Farmlyest',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col antialiased`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
