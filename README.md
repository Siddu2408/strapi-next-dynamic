# Demo Strapi Next.js

A powerful Next.js application with Strapi CMS integration that supports dynamic page creation using dynamic zones.

## Features

- **Dynamic Page Creation**: Create and manage pages through Strapi CMS
- **Dynamic Zones**: Flexible content blocks including:
  - Hero sections with background images
  - Text sections with rich content
  - Image galleries with multiple layout options
  - Feature sections with icons
  - Contact forms with configurable fields
- **SEO Optimized**: Built-in metadata management and Open Graph support
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Type Safety**: Full TypeScript support with Strapi type definitions
- **App Router**: Uses Next.js 13+ App Router for optimal performance

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **CMS**: Strapi (headless CMS)
- **HTTP Client**: Axios with custom Strapi client
- **Styling**: Tailwind CSS with custom components
- **Deployment**: Vercel ready

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Strapi CMS instance (local or hosted)

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Set up environment variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Strapi configuration:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your_strapi_api_token_here
```

3. Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Strapi Setup

### Required Content Types

Create these content types in your Strapi admin panel:

#### 1. Page Collection Type

- **title** (Text, required)
- **slug** (UID, required, attached to title)
- **description** (Text)
- **metaTitle** (Text)
- **metaDescription** (Text)
- **ogImage** (Media, single)
- **content** (Dynamic Zone, required)

#### 2. Navigation Collection Type

- **title** (Text, required)
- **slug** (UID, required)
- **items** (JSON field for navigation structure)

#### 3. Global Single Type

- **siteName** (Text, required)
- **siteDescription** (Text)
- **defaultSeo** (Component)
- **logo** (Media, single)
- **favicon** (Media, single)

### Dynamic Zone Components

Create these components for the dynamic zones:

#### sections.hero

- **title** (Text, required)
- **subtitle** (Text)
- **description** (Rich Text)
- **backgroundImage** (Media, single)
- **ctaText** (Text)
- **ctaLink** (Text)

#### sections.text

- **title** (Text)
- **content** (Rich Text, required)
- **alignment** (Enumeration: left, center, right)

#### sections.image-gallery

- **title** (Text)
- **images** (Media, multiple)
- **layout** (Enumeration: grid, carousel, masonry)

#### sections.features

- **title** (Text, required)
- **subtitle** (Text)
- **features** (Repeatable Component)
  - **title** (Text, required)
  - **description** (Text, required)
  - **icon** (Media, single)

#### sections.contact-form

- **title** (Text, required)
- **description** (Text)
- **submitText** (Text)
- **fields** (Repeatable Component)
  - **name** (Text, required)
  - **label** (Text, required)
  - **type** (Enumeration: text, email, textarea, select)
  - **required** (Boolean)
  - **placeholder** (Text)
  - **options** (JSON, for select fields)

## Project Structure

```
src/
├── app/
│   ├── [...slug]/         # Dynamic page routes
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   ├── Navigation.tsx    # Site navigation
│   └── dynamic-zones/    # Dynamic zone components
│       ├── DynamicZoneRenderer.tsx
│       ├── HeroSection.tsx
│       ├── TextSection.tsx
│       ├── ImageGallery.tsx
│       ├── FeatureSection.tsx
│       └── ContactForm.tsx
├── lib/
│   └── strapi.ts         # Strapi API client
└── types/
    └── strapi.ts         # TypeScript definitions
```

## API Routes

The application automatically generates routes for all pages created in Strapi:

- `/` - Home page (slug: "home")
- `/[slug]` - Any page with matching slug
- `/[...slug]` - Nested routes (e.g., `/about/team`)

## Development

### Adding New Dynamic Zone Components

1. Create the TypeScript interface in `src/types/strapi.ts`
2. Add the component to the `DynamicZoneComponent` union type
3. Create the React component in `src/components/dynamic-zones/`
4. Add the component to the switch statement in `DynamicZoneRenderer.tsx`

### Customizing Styles

The project uses Tailwind CSS. You can:

- Modify `tailwind.config.ts` for theme customization
- Add custom styles in `src/app/globals.css`
- Create new component-specific styles

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

```env
NEXT_PUBLIC_STRAPI_URL=https://your-strapi-instance.com
STRAPI_API_TOKEN=your_production_api_token
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues and questions:

- Check the [GitHub Issues](https://github.com/your-repo/issues)
- Review the [Strapi Documentation](https://docs.strapi.io)
- Check the [Next.js Documentation](https://nextjs.org/docs)
