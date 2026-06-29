import type { Metadata } from 'next';
import { loadAllPackages, loadSEOMetadata } from '@/lib/data/loadContent';
import { PackagesClient } from '@/components/packages/PackagesClient';
import { SlideIn } from '@/components/animations/SlideIn';

export async function generateMetadata(): Promise<Metadata> {
  const seo = loadSEOMetadata('domestic_packages');
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default function PackagesPage() {
  const packages = loadAllPackages();

  // Extract unique destinations for filter
  const destinations = Array.from(
    new Set(
      packages.map((pkg) => pkg.destination || pkg.country || '').filter(Boolean)
    )
  ).sort();

  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="bg-royal-navy py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SlideIn direction="up">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white mb-4">
              Tour Packages
            </h1>
            <p className="text-white/70 font-inter text-lg max-w-2xl mx-auto">
              Explore our handcrafted domestic and international tour packages designed for every traveler
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Packages Content */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PackagesClient packages={packages} destinations={destinations} />
        </div>
      </section>
    </div>
  );
}
