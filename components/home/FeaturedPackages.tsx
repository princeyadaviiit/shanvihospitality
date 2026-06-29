'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { SlideIn } from '@/components/animations/SlideIn';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { getPackageImage } from '@/lib/utils/images';
import type { Package } from '@/types/package';

interface FeaturedPackagesProps {
  packages: Package[];
}

export function FeaturedPackages({ packages }: FeaturedPackagesProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    slidesToScroll: 1,
    containScroll: 'trimSnaps',
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SlideIn direction="up" className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-royal-navy mb-4">
              Featured Packages
            </h2>
            <p className="text-gray-600 font-inter max-w-2xl text-lg">
              Handcrafted tour packages designed for every traveler
            </p>
          </div>
          <div className="hidden md:flex space-x-2">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous packages"
              className="p-3 rounded-full border-2 border-royal-navy/20 hover:border-deep-saffron hover:bg-deep-saffron hover:text-white text-royal-navy transition-all disabled:opacity-30 disabled:cursor-not-allowed min-h-[48px] min-w-[48px] flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next packages"
              className="p-3 rounded-full border-2 border-royal-navy/20 hover:border-deep-saffron hover:bg-deep-saffron hover:text-white text-royal-navy transition-all disabled:opacity-30 disabled:cursor-not-allowed min-h-[48px] min-w-[48px] flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </SlideIn>

        <div
          className="overflow-hidden"
          ref={emblaRef}
          role="region"
          aria-label="Featured packages carousel"
        >
          <div className="flex -ml-4">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex-[0_0_85%] sm:flex-[0_0_45%] lg:flex-[0_0_32%] pl-4"
              >
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="group block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={getPackageImage(pkg.destination || pkg.country || '')}
                      alt={pkg.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 32vw"
                      loading="lazy"
                    />
                    {pkg.price_from && (
                      <div className="absolute top-4 right-4 bg-deep-saffron text-white px-3 py-1 rounded-full text-sm font-montserrat font-bold shadow-lg">
                        {pkg.price_from}
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {pkg.category.slice(0, 3).map((cat) => (
                        <span
                          key={cat}
                          className="px-2 py-0.5 bg-royal-navy/5 text-royal-navy text-xs font-inter font-medium rounded-full"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-lg font-playfair font-bold text-royal-navy mb-2 group-hover:text-deep-saffron transition-colors line-clamp-2">
                      {pkg.title}
                    </h3>

                    <div className="flex items-center space-x-4 text-gray-500 text-sm font-inter mb-3">
                      <span className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{pkg.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MapPin size={14} />
                        <span>{pkg.destination || pkg.country}</span>
                      </span>
                    </div>

                    <ul className="text-sm text-gray-600 font-inter space-y-1">
                      {pkg.highlights.slice(0, 2).map((h, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-emerald-green mr-2 mt-0.5">✓</span>
                          <span className="line-clamp-1">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            href="/packages"
            className="inline-flex items-center px-8 py-3 bg-deep-saffron hover:bg-deep-saffron/90 text-white rounded-md font-montserrat font-bold text-sm transition-all duration-300 hover:shadow-lg min-h-[48px]"
          >
            View All Packages
          </Link>
        </div>
      </div>
    </section>
  );
}
