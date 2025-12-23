import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Users, Leaf, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { generateMetadata as genMeta } from '@/lib/seo'

export const metadata: Metadata = genMeta({
  title: 'About Us',
  description: 'Learn about Farmlyest and our mission to connect communities with local farmers, makers, and food producers.',
  path: '/about',
})

const values = [
  {
    icon: Heart,
    title: 'Community First',
    description: 'We believe in the power of local communities and the connections that happen when neighbors support neighbors.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Living',
    description: 'By connecting people with local food sources, we reduce food miles and support environmentally responsible practices.',
  },
  {
    icon: Users,
    title: 'Farmer Support',
    description: 'We empower small-scale farmers and artisan producers to reach more customers and grow their businesses.',
  },
  {
    icon: MapPin,
    title: 'Local Discovery',
    description: 'We make it easy to discover amazing farmers markets and vendors in your area, wherever you are.',
  },
]

const team = [
  {
    name: 'Sarah Johnson',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    bio: 'Former organic farmer turned tech entrepreneur, passionate about local food systems.',
  },
  {
    name: 'Michael Chen',
    role: 'Head of Product',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'Product leader with 10+ years experience building marketplaces that matter.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Community Director',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    bio: 'Former farmers market manager, now building tools to help markets thrive.',
  },
]

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-foreground sm:text-5xl">
          Making Local Lovely
        </h1>
        <p className="mt-6 text-xl text-muted-foreground max-w-3xl mx-auto">
          Farmlyest connects communities with local farmers, makers, and food producers. 
          We believe that when you know where your food comes from, every meal becomes 
          a celebration of your community.
        </p>
      </div>

      {/* Mission */}
      <div className="grid gap-12 lg:grid-cols-2 items-center mb-20">
        <div className="relative h-80 lg:h-[450px] rounded-2xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80"
            alt="Farmers market scene with fresh produce"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
          <p className="text-muted-foreground mb-4">
            We started Farmlyest because we saw a disconnect. Amazing local farmers and 
            producers were struggling to reach customers, while communities were hungry 
            for fresh, local food and authentic connections.
          </p>
          <p className="text-muted-foreground mb-4">
            Our platform bridges this gap by making it simple to discover farmers markets, 
            connect with vendors, and support the local food economy. Whether you're a 
            family looking for the freshest produce or a farmer seeking new customers, 
            Farmlyest is your home.
          </p>
          <p className="text-muted-foreground">
            We're more than a directory—we're a movement to strengthen local food systems 
            and build communities around the shared love of good food.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <Card key={value.title} className="text-center">
              <CardContent className="pt-8 pb-6">
                <div className="mx-auto h-14 w-14 rounded-full bg-farm-green-100 flex items-center justify-center mb-4">
                  <value.icon className="h-7 w-7 text-farm-green" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12">Meet the Team</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          {team.map((member) => (
            <Card key={member.name}>
              <CardContent className="pt-6">
                <div className="relative h-40 w-40 mx-auto rounded-full overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-farm-green font-medium text-sm">{member.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center bg-farm-green-50 rounded-2xl py-12 px-6">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Join the Local Food Movement
        </h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
          Whether you're a farmer, vendor, market organizer, or local food enthusiast, 
          there's a place for you at Farmlyest.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/join">Join as a Vendor</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/markets">Explore Markets</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
