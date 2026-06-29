# Shanvi Hospitality Website

A modern, performant travel agency website built with Next.js 14, featuring comprehensive animations, static generation, and rich user interactions.

## Tech Stack

### Core Framework
- **Next.js 14** (App Router) - React framework with server components
- **React 18** - UI library
- **TypeScript 5** - Type safety and developer experience

### Styling & Animation
- **Tailwind CSS 3.4+** - Utility-first CSS framework
- **Framer Motion 11.0+** - Animation library
- **Embla Carousel 8.0+** - Carousel/slider component

### Icons & Assets
- **Lucide React** - Icon library
- **Next.js Image** - Optimized image component
- **Unsplash API** - Placeholder images

### Development Tools
- **ESLint** - Code quality and linting
- **Prettier** - Code formatting
- **TypeScript strict mode** - Enhanced type checking

## Custom Design System

### Colors
- **Deep Saffron** (`#FF6B35`) - Primary brand color for CTAs
- **Royal Navy** (`#1B2A4A`) - Headers, footers, and text
- **Cream White** (`#FFF8F0`) - Page backgrounds
- **Golden Yellow** (`#F5A623`) - Star ratings and accents
- **Emerald Green** (`#2ECC71`) - Success states and WhatsApp button

### Typography
- **Playfair Display** - Headings (serif)
- **Inter / Lato** - Body text (sans-serif)
- **Montserrat** - CTA buttons (sans-serif)

### Border Radius
- **sm**: 4px
- **md**: 8px  
- **lg**: 12px

## Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

### Available Scripts

- `npm run dev` - Start development server on http://localhost:3000
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint checks
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
shanvi-hospitality-website/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components (to be created)
├── lib/                   # Utility functions (to be created)
├── types/                 # TypeScript types (to be created)
├── public/                # Static assets
└── shanvi_website_content/ # Content source (external)
```

## Configuration Files

- `next.config.mjs` - Next.js configuration with Unsplash image optimization
- `tailwind.config.ts` - Tailwind configuration with custom design system
- `tsconfig.json` - TypeScript configuration with strict mode
- `.eslintrc.json` - ESLint configuration with Prettier integration
- `.prettierrc` - Prettier code formatting rules

## Content Source

All website content is sourced from the `../shanvi_website_content/` directory:
- Company information
- Tour packages (domestic & international)
- Destinations
- Services
- Testimonials
- SEO metadata

## Development Guidelines

### Code Quality
- TypeScript strict mode is enabled
- ESLint checks are enforced
- Prettier formatting is required
- All interactive elements must have 44x44px minimum touch targets

### Performance
- All pages use Static Site Generation (SSG)
- Images are optimized with Next.js Image component
- Code splitting is automatic via Next.js
- Target: Lighthouse score 85+ (desktop), 75+ (mobile)

### Accessibility
- Semantic HTML required
- ARIA labels where needed
- Keyboard navigation support
- Color contrast ratio: 4.5:1 (text), 3:1 (UI)
- Target: Lighthouse accessibility score 90+

## Next Steps

1. Create component library (navigation, footer, buttons, cards)
2. Implement animation system with Framer Motion
3. Build page templates (home, packages, destinations, etc.)
4. Integrate content loading from shanvi_website_content
5. Implement WhatsApp integration
6. Add contact form with email handling
7. SEO optimization and metadata
8. Testing and deployment

## License

Private - Shanvi Hospitality

---

Built with ❤️ using Next.js 14
# shanvihospitality
