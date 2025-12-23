import Image from 'next/image'
import Link from 'next/link'
import { getActiveSponsors } from '@/lib/data'

export function SponsorStrip() {
  const sponsors = getActiveSponsors()

  if (sponsors.length === 0) return null

  return (
    <section className="py-12 bg-muted/50 border-y">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">
          Powered by our amazing sponsors
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {sponsors.map((sponsor) => (
            <a
              key={sponsor.id}
              href={sponsor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-12 transition-opacity hover:opacity-80"
              title={sponsor.tagline || sponsor.name}
            >
              <Image
                src={sponsor.logo}
                alt={`${sponsor.name} logo`}
                width={150}
                height={48}
                className="h-full w-auto object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
              />
            </a>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link 
            href="/sponsor" 
            className="text-sm text-farm-green hover:text-farm-green-600 font-medium transition-colors"
          >
            Become a sponsor →
          </Link>
        </div>
      </div>
    </section>
  )
}
