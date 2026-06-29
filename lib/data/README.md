# Content Loading Module

This module provides build-time content loading functions for the Shanvi Hospitality website.

## Overview

All functions in `loadContent.ts` are designed to run at **build time** (server-side only) and read content from the `shanvi_website_content` directory located one level up from the project root.

## Requirements Coverage

This module fulfills Requirements 1.1 through 1.11 from the specification:

- **1.1** - Load company information
- **1.2** - Load domestic packages
- **1.3** - Load international packages
- **1.4** - Load domestic destinations
- **1.5** - Load international destinations
- **1.6** - Load services
- **1.7** - Load testimonials
- **1.8** - Load contact information
- **1.9** - Load SEO page titles
- **1.10** - Load SEO meta descriptions
- **1.11** - Load SEO keywords

## Available Functions

### Company Information

```typescript
loadCompanyInfo(): CompanyInfo
```

Loads company details including name, contact information, address, and business details.

### Packages

```typescript
loadDomesticPackages(): Package[]
loadInternationalPackages(): Package[]
loadAllPackages(): Package[]
```

Load tour packages. `loadAllPackages()` combines both domestic and international packages.

### Destinations

```typescript
loadDomesticDestinations(): DomesticDestinationGroup[]
loadInternationalDestinations(): InternationalDestinationGroup[]
```

Load destination data grouped by state (domestic) or country (international). Each group contains multiple cities with highlights.

**Note:** The destination data structure is hierarchical and differs from the flat `Destination` type. Components may need to transform this data.

### Services

```typescript
loadServices(): Service[]
```

Load all services offered by Shanvi Hospitality.

### Testimonials

```typescript
loadTestimonials(): TestimonialData[]
```

Load customer testimonials and reviews.

**Note:** The JSON structure uses `trip` and `text` fields, which differ from the `Testimonial` type that expects `trip_name` and `review_text`.

### Contact Information

```typescript
loadContactInfo(): ContactInfo
```

Load contact details including phone numbers, email, office address, and business hours.

### SEO Metadata

```typescript
loadSEOMetadata(page: string): SEOMetadata
loadKeywordsByCategory(): KeywordsData
```

Load SEO metadata for a specific page. `loadSEOMetadata()` combines all keyword categories. Use `loadKeywordsByCategory()` for targeted keyword access.

## Usage Example

```typescript
import {
  loadCompanyInfo,
  loadAllPackages,
  loadSEOMetadata,
} from '@/lib/data/loadContent';

// In a server component or during static generation
export async function generateStaticParams() {
  const packages = loadAllPackages();
  return packages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

// In page metadata
export async function generateMetadata() {
  const seo = loadSEOMetadata('home');
  const company = loadCompanyInfo();

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords.join(', '),
  };
}
```

## Data Structure Notes

### Destinations

The destinations JSON is hierarchical:

```json
{
  "domestic_destinations": [
    {
      "state": "Uttarakhand",
      "description": "...",
      "cities": [
        {
          "name": "Haridwar",
          "type": "Pilgrimage",
          "highlights": ["..."]
        }
      ]
    }
  ]
}
```

### Testimonials

The testimonials JSON uses different field names than the TypeScript type:

- JSON: `trip`, `text`, `highlights`
- Type: `trip_name`, `review_text`, `review_highlights`

The loading function returns `TestimonialData` which matches the actual JSON structure.

## Path Configuration

The module looks for content at:

```
<project_root>/../shanvi_website_content/
```

This assumes the following directory structure:

```
travelproz/
├── shanvi-hospitality-website/    (Next.js project)
│   └── lib/data/loadContent.ts
└── shanvi_website_content/         (Content directory)
    ├── company/
    ├── packages/
    ├── destinations/
    ├── services/
    ├── testimonials/
    ├── contact/
    └── seo/
```

## Type Safety

All functions are fully typed using TypeScript interfaces. When the JSON structure differs from existing type definitions, custom interfaces are provided that match the actual data structure.

## Error Handling

Functions will throw errors if:

- JSON files are not found
- JSON files contain invalid syntax
- Required fields are missing

These errors should be caught during the build process, preventing deployment of broken configurations.
