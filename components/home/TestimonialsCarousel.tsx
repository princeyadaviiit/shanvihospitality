'use client';

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { SlideIn } from '@/components/animations/SlideIn';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import type { TestimonialData } from '@/lib/data/loadContent';

interface TestimonialsCarouselProps {
  testimonials: TestimonialData[];
}

export function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'center' },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <section className="py-16 md:py-24 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SlideIn direction="up" className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-royal-navy mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-gray-600 font-inter max-w-2xl mx-auto text-lg">
            Real reviews from real travelers who explored the world with us
          </p>
        </SlideIn>

        <div className="relative">
          <div
            className="overflow-hidden"
            ref={emblaRef}
            role="region"
            aria-label="Customer testimonials carousel"
          >
            <div className="flex">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="flex-[0_0_100%] md:flex-[0_0_80%] lg:flex-[0_0_60%] px-4"
                >
                  <div className="bg-white rounded-xl shadow-md p-8 md:p-10 relative">
                    {/* Quote icon */}
                    <div className="absolute top-6 right-6 text-deep-saffron/10">
                      <Quote size={64} />
                    </div>

                    {/* Stars */}
                    <div className="flex space-x-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={
                            i < testimonial.rating
                              ? 'text-golden-yellow fill-golden-yellow'
                              : 'text-gray-200'
                          }
                        />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="text-gray-700 font-inter text-base leading-relaxed mb-6 relative z-10">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>

                    {/* Highlights */}
                    {testimonial.highlights && testimonial.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {testimonial.highlights.slice(0, 3).map((highlight, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-emerald-green/10 text-emerald-green text-xs font-inter font-medium rounded-full"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Reviewer info */}
                    <div className="border-t border-gray-100 pt-4">
                      <p className="font-playfair font-bold text-royal-navy">
                        Happy Traveler
                      </p>
                      <p className="text-deep-saffron font-inter text-sm">
                        {testimonial.trip}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={scrollPrev}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 bg-white shadow-lg hover:shadow-xl text-royal-navy hover:text-deep-saffron p-3 rounded-full transition-all min-h-[48px] min-w-[48px] hidden md:flex items-center justify-center"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={scrollNext}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 bg-white shadow-lg hover:shadow-xl text-royal-navy hover:text-deep-saffron p-3 rounded-full transition-all min-h-[48px] min-w-[48px] hidden md:flex items-center justify-center"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                selectedIndex === index
                  ? 'w-8 bg-deep-saffron'
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
