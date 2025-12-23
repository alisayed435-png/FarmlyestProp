import { Search, ShoppingBag, Heart } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Discover Markets',
    description: 'Search for farmers markets in your area by location, day of the week, or product category.',
  },
  {
    icon: ShoppingBag,
    title: 'Meet Local Vendors',
    description: 'Browse vendor profiles, see what they offer, and connect directly with farmers and makers.',
  },
  {
    icon: Heart,
    title: 'Support Local',
    description: 'Visit your favorite markets, shop fresh and local, and build lasting relationships with producers.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Finding and supporting local farmers has never been easier.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative text-center group"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-farm-green-100" />
              )}
              
              {/* Icon */}
              <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-farm-green-50 text-farm-green transition-all duration-300 group-hover:bg-farm-green group-hover:text-white group-hover:scale-110 group-hover:shadow-lg">
                <step.icon className="h-10 w-10" aria-hidden="true" />
              </div>

              {/* Step number */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-farm-orange text-white text-sm font-bold shadow-md">
                {index + 1}
              </div>

              {/* Content */}
              <h3 className="mt-6 text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
