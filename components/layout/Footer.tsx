import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react'

const footerLinks = {
  discover: [
    { name: 'Find Markets', href: '/markets' },
    { name: 'Browse Vendors', href: '/vendors' },
    { name: 'How It Works', href: '/#how-it-works' },
  ],
  forVendors: [
    { name: 'Join as Vendor', href: '/join' },
    { name: 'Vendor Guidelines', href: '/legal/vendor-guidelines' },
    { name: 'Pricing', href: '/join#pricing' },
  ],
  forSponsors: [
    { name: 'Advertise with Us', href: '/sponsor' },
    { name: 'Sponsorship Policy', href: '/legal/sponsorship-policy' },
  ],
  company: [
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Terms of Service', href: '/legal/terms' },
    { name: 'Privacy Policy', href: '/legal/privacy' },
  ],
}

const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com/farmlyest', icon: Facebook },
  { name: 'Instagram', href: 'https://instagram.com/farmlyest', icon: Instagram },
  { name: 'Twitter', href: 'https://twitter.com/farmlyest', icon: Twitter },
  { name: 'Email', href: 'mailto:hello@farmlyest.com', icon: Mail },
]

export function Footer() {
  return (
    <footer className="bg-farm-green-900 text-white" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold text-white">
                Farmlyest
              </span>
              <span className="text-xs text-farm-orange ml-0.5">™</span>
            </Link>
            <p className="mt-4 text-sm text-farm-green-200 max-w-xs">
              Making Local Lovely. Connecting communities with local farmers, makers, and food producers.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-farm-green-300 hover:text-white transition-colors"
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Discover */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Discover
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.discover.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-farm-green-200 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Vendors */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              For Vendors
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.forVendors.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-farm-green-200 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-farm-green-200 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              {footerLinks.forSponsors.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-farm-green-200 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-farm-green-200 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-farm-green-700">
          <p className="text-sm text-farm-green-300 text-center">
            © {new Date().getFullYear()} Farmlyest™. All rights reserved. Making Local Lovely.
          </p>
        </div>
      </div>
    </footer>
  )
}
