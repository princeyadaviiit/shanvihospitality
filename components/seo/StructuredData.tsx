import { loadCompanyInfo } from '@/lib/data/loadContent';
import type { Package } from '@/types/package';

export function OrganizationStructuredData() {
  const companyInfo = loadCompanyInfo();
  const company = companyInfo.company;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: company.name,
    description: company.tagline,
    url: company.website,
    telephone: company.primary_phone,
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.area,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      addressCountry: company.address.country,
    },
    areaServed: company.presence,
    priceRange: '₹₹-₹₹₹',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function PackageStructuredData({ pkg }: { pkg: Package }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: pkg.title,
    description: pkg.description || pkg.highlights.join(', '),
    touristType: pkg.category.join(', '),
    itinerary: pkg.itinerary?.map((day) => ({
      '@type': 'TouristAttraction',
      name: day.title,
      description: day.description,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
