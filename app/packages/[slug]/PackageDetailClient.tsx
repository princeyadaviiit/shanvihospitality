'use client';

import React from 'react';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { RelatedPackages } from '@/components/packages/RelatedPackages';
import { FadeIn } from '@/components/animations/FadeIn';
import { SlideIn } from '@/components/animations/SlideIn';
import { generateWhatsAppURL, WHATSAPP_MESSAGES } from '@/lib/utils/whatsapp';
import { MessageCircle, Phone, CheckCircle, XCircle, Star, MapPin } from 'lucide-react';
import type { Package } from '@/types/package';

interface PackageDetailClientProps {
  pkg: Package;
  allPackages: Package[];
}

export function PackageDetailClient({ pkg, allPackages }: PackageDetailClientProps) {
  const whatsappURL = generateWhatsAppURL(
    '+919999885087',
    WHATSAPP_MESSAGES.package(pkg.title)
  );

  return (
    <section className="py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Description */}
            {pkg.description && (
              <FadeIn>
                <div>
                  <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
                    Overview
                  </h2>
                  <p className="text-gray-700 font-inter leading-relaxed">{pkg.description}</p>
                </div>
              </FadeIn>
            )}

            {/* Highlights */}
            <FadeIn delay={0.1}>
              <div>
                <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
                  Highlights
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start space-x-3 bg-emerald-green/5 rounded-lg p-3"
                    >
                      <CheckCircle size={18} className="text-emerald-green flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-inter text-sm">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Cities (for international packages) */}
            {pkg.cities && pkg.cities.length > 0 && (
              <FadeIn delay={0.15}>
                <div>
                  <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
                    Cities Covered
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {pkg.cities.map((city) => (
                      <span
                        key={city}
                        className="flex items-center space-x-1 bg-royal-navy/5 text-royal-navy px-4 py-2 rounded-full font-inter text-sm"
                      >
                        <MapPin size={14} />
                        <span>{city}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}

            {/* Itinerary */}
            {pkg.itinerary && pkg.itinerary.length > 0 && (
              <FadeIn delay={0.2}>
                <div>
                  <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
                    Day-by-Day Itinerary
                  </h2>
                  <Accordion>
                    {pkg.itinerary.map((day) => (
                      <AccordionItem
                        key={day.day}
                        title={`Day ${day.day}: ${day.title}`}
                      >
                        <p>{day.description}</p>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </FadeIn>
            )}

            {/* Inclusions & Exclusions */}
            {(pkg.inclusions || pkg.exclusions) && (
              <FadeIn delay={0.25}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {pkg.inclusions && (
                    <div>
                      <h2 className="text-xl font-playfair font-bold text-royal-navy mb-3">
                        Inclusions
                      </h2>
                      <ul className="space-y-2">
                        {pkg.inclusions.map((item, i) => (
                          <li key={i} className="flex items-start space-x-2 text-sm font-inter text-gray-700">
                            <CheckCircle size={16} className="text-emerald-green flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {pkg.exclusions && (
                    <div>
                      <h2 className="text-xl font-playfair font-bold text-royal-navy mb-3">
                        Exclusions
                      </h2>
                      <ul className="space-y-2">
                        {pkg.exclusions.map((item, i) => (
                          <li key={i} className="flex items-start space-x-2 text-sm font-inter text-gray-700">
                            <XCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </FadeIn>
            )}

            {/* Customer Review */}
            {pkg.customer_review && (
              <FadeIn delay={0.3}>
                <div className="bg-golden-yellow/5 border border-golden-yellow/20 rounded-lg p-6">
                  <div className="flex items-center space-x-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={
                          i < pkg.customer_review!.rating
                            ? 'text-golden-yellow fill-golden-yellow'
                            : 'text-gray-200'
                        }
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 font-inter text-sm leading-relaxed italic">
                    &ldquo;{pkg.customer_review.text}&rdquo;
                  </p>
                </div>
              </FadeIn>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <SlideIn direction="right">
                <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-100">
                  <h3 className="text-xl font-playfair font-bold text-royal-navy mb-2">
                    Book This Package
                  </h3>
                  {pkg.price_from && (
                    <p className="text-2xl font-montserrat font-bold text-deep-saffron mb-1">
                      {pkg.price_from}
                    </p>
                  )}
                  <p className="text-sm text-gray-500 font-inter mb-6">
                    {pkg.duration} · {pkg.destination || pkg.country}
                  </p>

                  <a
                    href={whatsappURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-emerald-green hover:bg-emerald-green/90 text-white px-6 py-4 rounded-md font-montserrat font-bold text-base transition-all duration-200 hover:shadow-lg w-full mb-3 min-h-[48px]"
                  >
                    <MessageCircle size={20} />
                    <span>WhatsApp Us</span>
                  </a>

                  <a
                    href="tel:+919999885087"
                    className="flex items-center justify-center space-x-2 border-2 border-royal-navy text-royal-navy hover:bg-royal-navy hover:text-white px-6 py-4 rounded-md font-montserrat font-bold text-base transition-all duration-200 w-full min-h-[48px]"
                  >
                    <Phone size={20} />
                    <span>Call Now</span>
                  </a>
                </div>
              </SlideIn>

              <SlideIn direction="right" delay={0.1}>
                <div className="bg-cream-white rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-600 font-inter">
                    💡 All packages are customizable. Tell us your preferences and we&apos;ll craft the perfect trip!
                  </p>
                </div>
              </SlideIn>
            </div>
          </div>
        </div>

        {/* Related Packages */}
        <RelatedPackages
          currentPackageId={pkg.id}
          packages={allPackages}
          category={pkg.category}
          destination={pkg.destination || pkg.country}
        />
      </div>
    </section>
  );
}
