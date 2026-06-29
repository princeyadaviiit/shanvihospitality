import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { loadDomesticDestinations, loadInternationalDestinations, loadSEOMetadata } from '@/lib/data/loadContent';
import { SlideIn } from '@/components/animations/SlideIn';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';
import { getDestinationImage } from '@/lib/utils/images';
import { MapPin, Globe } from 'lucide-react';

export async function generateMetadata(): Promise<Metadata> {
  const seo = loadSEOMetadata('home');
  return {
    title: 'Destinations | Shanvi Hospitality',
    description: 'Explore breathtaking destinations across India and beyond — Uttarakhand, Rajasthan, Kerala, Thailand, Vietnam, Nepal and more.',
    keywords: seo.keywords,
  };
}

export default function DestinationsPage() {
  const domesticDestinations = loadDomesticDestinations();
  const internationalDestinations = loadInternationalDestinations();

  return (
    <div className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="bg-royal-navy py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SlideIn direction="up">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white mb-4">
              Our Destinations
            </h1>
            <p className="text-white/70 font-inter text-lg max-w-2xl mx-auto">
              From the majestic Himalayas to tropical beaches — explore where we can take you
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Domestic Destinations */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="up">
            <div className="flex items-center space-x-2 mb-8">
              <MapPin className="text-deep-saffron" size={24} />
              <h2 className="text-2xl md:text-3xl font-playfair font-bold text-royal-navy">
                Domestic Destinations
              </h2>
            </div>
          </SlideIn>

          {domesticDestinations.map((group) => (
            <div key={group.state} className="mb-12">
              <SlideIn direction="left">
                <h3 className="text-xl font-playfair font-bold text-royal-navy mb-2">
                  {group.state}
                </h3>
                <p className="text-gray-600 font-inter text-sm mb-6">{group.description}</p>
              </SlideIn>

              <StaggerChildren staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.cities.map((city) => (
                  <StaggerItem key={city.name}>
                    <Link
                      href={`/packages?destination=${encodeURIComponent(group.state)}`}
                      className="group block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={getDestinationImage(group.state)}
                          alt={`${city.name}, ${group.state}`}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4">
                          <h4 className="text-lg font-playfair font-bold text-white">
                            {city.name}
                          </h4>
                          <span className="text-deep-saffron text-xs font-inter font-medium">
                            {city.type}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex flex-wrap gap-1.5">
                          {city.highlights.slice(0, 4).map((h) => (
                            <span
                              key={h}
                              className="px-2 py-0.5 bg-cream-white text-gray-700 text-xs font-inter rounded-full"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerChildren>
            </div>
          ))}
        </div>
      </section>

      {/* International Destinations */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="up">
            <div className="flex items-center space-x-2 mb-8">
              <Globe className="text-deep-saffron" size={24} />
              <h2 className="text-2xl md:text-3xl font-playfair font-bold text-royal-navy">
                International Destinations
              </h2>
            </div>
          </SlideIn>

          {internationalDestinations.map((group) => (
            <div key={group.country} className="mb-12">
              <SlideIn direction="left">
                <h3 className="text-xl font-playfair font-bold text-royal-navy mb-2">
                  {group.country}
                </h3>
                <p className="text-gray-600 font-inter text-sm mb-6">{group.description}</p>
              </SlideIn>

              <StaggerChildren staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.cities.map((city) => (
                  <StaggerItem key={city.name}>
                    <Link
                      href={`/packages?destination=${encodeURIComponent(group.country)}`}
                      className="group block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={getDestinationImage(group.country)}
                          alt={`${city.name}, ${group.country}`}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4">
                          <h4 className="text-lg font-playfair font-bold text-white">
                            {city.name}
                          </h4>
                          <span className="text-deep-saffron text-xs font-inter font-medium">
                            {city.type}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex flex-wrap gap-1.5">
                          {city.highlights.slice(0, 4).map((h) => (
                            <span
                              key={h}
                              className="px-2 py-0.5 bg-cream-white text-gray-700 text-xs font-inter rounded-full"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerChildren>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
