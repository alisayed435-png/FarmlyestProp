import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 md:py-28 bg-farm-green">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Join the Local Food Movement?
          </h2>
          <p className="mt-6 text-lg text-farm-green-100">
            Whether you're a farmer looking to reach more customers or a shopper seeking 
            the freshest local produce, Farmlyest connects you with your community.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="xl" variant="accent" asChild>
              <Link href="/join">
                Join as a Vendor
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-farm-green" asChild>
              <Link href="/markets">
                Explore Markets
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
