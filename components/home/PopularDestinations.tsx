'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';
import { SlideIn } from '@/components/animations/SlideIn';
import { MapPin } from 'lucide-react';
import { getDestinationImage } from '@/lib/utils/images';

interface DestinationCardData {
  name: string;
  state?: string;
  country?: string;
  type: string;
  highlights: string[];
}

interface PopularDestinationsProps {
  destinations: DestinationCardData[];
}

export function PopularDestinations({ destinations }: PopularDestinationsProps) {
  return (
    <section className="py-16 md:py-24 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SlideIn direction="up" className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-royal-navy mb-4">
            Popular Destinations
          </h2>
          <p className="text-gray-600 font-inter max-w-2xl mx-auto text-lg">
            Explore breathtaking destinations across India and beyond
          </p>
        </SlideIn>

        <StaggerChildren staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.slice(0, 6).map((dest, index) => (
            <StaggerItem key={index}>
              <Link
                href={`/packages?destination=${encodeURIComponent(dest.state || dest.country || dest.name)}`}
                className="group block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={getDestinationImage(dest.state || dest.country || dest.name)}
                    alt={`${dest.name} - ${dest.type}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center space-x-1 text-deep-saffron mb-1">
                      <MapPin size={14} />
                      <span className="text-xs font-inter font-medium uppercase tracking-wide">
                        {dest.state || dest.country}
                      </span>
                    </div>
                    <h3 className="text-xl font-playfair font-bold text-white mb-1">
                      {dest.name}
                    </h3>
                    <p className="text-white/80 text-sm font-inter">
                      {dest.highlights.slice(0, 2).join(' • ')}
                    </p>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <div className="text-center mt-10">
          <Link
            href="/destinations"
            className="inline-flex items-center px-8 py-3 bg-transparent border-2 border-deep-saffron text-deep-saffron hover:bg-deep-saffron hover:text-white rounded-md font-montserrat font-bold text-sm transition-all duration-300 min-h-[48px]"
          >
            View All Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}
