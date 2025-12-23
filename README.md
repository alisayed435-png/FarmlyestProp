# 🌾 Farmlyest

**Discover Local Farmers Markets & Connect with Vendors**

Farmlyest is a modern, Vercel-ready platform that connects communities with local farmers markets and vendors. This MVP demo showcases market discovery, vendor onboarding, sponsor management, and an admin dashboard.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🚀 Features

### For Visitors
- **Market Discovery** - Browse farmers markets with filtering by state, day, season, and category
- **Vendor Profiles** - View vendor details with image galleries and product information
- **Interactive Maps** - See market locations on OpenStreetMap-powered maps
- **Fuzzy Search** - Find markets and vendors with intelligent search

### For Vendors
- **Easy Onboarding** - 4-step signup flow with tier selection
- **Tiered Pricing** - Free, Pro ($19/mo), and Premium ($49/mo) tiers
- **Profile Management** - Showcase products, photos, social links, and certifications

### For Sponsors
- **Self-Serve Signup** - Simple application process for advertisers
- **Targeted Placement** - Local, Regional, and National sponsorship tiers
- **Geographic Targeting** - Target specific states or go nationwide

### For Admins
- **Password-Protected Dashboard** - Review pending applications
- **Application Management** - Approve or reject vendors and sponsors
- **Stats Overview** - Quick view of application status

## 📁 Project Structure

```
Farm/
├── app/                    # Next.js App Router
│   ├── (pages)/           # Route groups
│   │   ├── markets/       # Market listing & detail pages
│   │   ├── vendors/       # Vendor listing & detail pages
│   │   ├── join/          # Vendor onboarding flow
│   │   ├── sponsor/       # Sponsor application
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact form
│   │   ├── legal/         # Legal pages (terms, privacy, etc.)
│   │   └── admin/         # Admin dashboard
│   ├── api/               # API routes
│   │   ├── vendor/signup/ # Vendor signup endpoint
│   │   └── sponsor/signup/# Sponsor signup endpoint
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.ts          # Robots.txt config
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Header & Footer
│   ├── sections/          # Home page sections
│   ├── MarketMap.tsx      # Leaflet map component
│   └── VendorGallery.tsx  # Image gallery component
├── data/                  # JSON "CMS" data files
│   ├── markets.json       # 8 sample markets
│   ├── vendors.json       # 12 sample vendors
│   ├── marketVendors.json # Market-vendor relationships
│   └── sponsors.json      # 5 sample sponsors
├── lib/
│   ├── utils.ts           # Utilities & constants
│   ├── data.ts            # Data loader functions
│   ├── seo.ts             # SEO & JSON-LD helpers
│   ├── validations.ts     # Zod form schemas
│   └── airtableAdapter.ts # Airtable integration scaffold
├── types/
│   └── index.ts           # TypeScript interfaces
├── public/                # Static assets
├── tailwind.config.ts     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── package.json           # Dependencies
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/farmlyest.git
   cd farmlyest
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Update the following variables:
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   AIRTABLE_API_KEY=your_api_key_here  # Optional - for Airtable integration
   AIRTABLE_BASE_ID=your_base_id_here  # Optional
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS |
| Components | shadcn/ui + Radix UI |
| Forms | react-hook-form + Zod |
| Search | Fuse.js (fuzzy search) |
| Maps | Leaflet + react-leaflet |
| Icons | Lucide React |
| Deployment | Vercel-ready |

## 📊 Data Structure

### Markets (`data/markets.json`)
```typescript
interface Market {
  id: string
  name: string
  slug: string
  description: string
  address: string
  city: string
  state: string
  zip: string
  coordinates: { lat: number; lng: number }
  operatingHours: { day: string; open: string; close: string }[]
  seasonStart: string
  seasonEnd: string
  categories: string[]
  amenities: string[]
  imageUrl: string
  website?: string
  phone?: string
  email?: string
  featured: boolean
}
```

### Vendors (`data/vendors.json`)
```typescript
interface Vendor {
  id: string
  name: string
  slug: string
  description: string
  bio: string
  categories: string[]
  images: string[]
  tier: 'free' | 'pro' | 'premium'
  contactEmail: string
  phone?: string
  website?: string
  socialLinks: { platform: string; url: string }[]
  certifications: string[]
  featured: boolean
}
```

## 🔐 Admin Access

Access the admin dashboard at `/admin`:

- **Demo Password:** `farmlyest2024`

The admin panel allows you to:
- View pending vendor/sponsor applications
- Approve or reject applications
- See application statistics

## 🌐 API Routes

### POST `/api/vendor/signup`
Submit vendor application

```typescript
{
  selectedTier: 'free' | 'pro' | 'premium'
  profile: {
    businessName: string
    contactName: string
    email: string
    phone?: string
    // ... more fields
  }
}
```

### POST `/api/sponsor/signup`
Submit sponsor application

```typescript
{
  selectedTier: 'local' | 'regional' | 'national'
  form: {
    companyName: string
    contactName: string
    email: string
    targetRegions?: string[]
    // ... more fields
  }
}
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in [Vercel Dashboard](https://vercel.com/new)
3. Configure environment variables
4. Deploy

### Other Platforms

Build the production bundle:
```bash
npm run build
npm start
```

## 🔮 Future Enhancements

This MVP is designed to be extended. Potential additions:

- [ ] **User Authentication** - NextAuth.js or Clerk integration
- [ ] **Database** - PostgreSQL with Prisma or Drizzle
- [ ] **Payments** - Stripe subscription billing
- [ ] **Email** - Transactional emails via Resend or SendGrid
- [ ] **CMS** - Airtable, Contentful, or Sanity integration
- [ ] **Analytics** - Plausible or PostHog
- [ ] **Real-time** - WebSocket updates for admin notifications
- [ ] **Mobile App** - React Native with shared API

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Lucide](https://lucide.dev/) for icons
- [Unsplash](https://unsplash.com/) for sample images
- [OpenStreetMap](https://www.openstreetmap.org/) for map tiles

---

Built with 🌱 by the Farmlyest Team
