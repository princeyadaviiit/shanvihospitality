'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

interface HeroSliderProps {
  slides: HeroSlide[];
}

export function HeroSlider({ slides }: HeroSliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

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
    <section
      className="relative h-[85vh] md:h-screen overflow-hidden"
      role="region"
      aria-label="Featured destinations carousel"
      aria-roledescription="carousel"
    >
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div key={index} className="flex-[0_0_100%] relative h-full">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center px-4">
                <AnimatePresence mode="wait">
                  {selectedIndex === index && (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="text-center max-w-4xl"
                    >
                      <h1 className="text-4xl sm:text-5xl lg:text-7xl font-playfair font-bold text-white mb-4 md:mb-6 leading-tight drop-shadow-lg">
                        {slide.title}
                      </h1>
                      <p className="text-lg sm:text-xl lg:text-2xl text-white/90 font-inter font-light max-w-2xl mx-auto drop-shadow-md">
                        {slide.subtitle}
                      </p>
                      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                          href="/packages"
                          className="bg-deep-saffron hover:bg-deep-saffron/90 text-white px-8 py-4 rounded-md font-montserrat font-bold text-base transition-all duration-300 hover:shadow-xl hover:scale-105 min-h-[48px]"
                        >
                          Explore Packages
                        </a>
                        <a
                          href="/contact"
                          className="border-2 border-white text-white hover:bg-white hover:text-royal-navy px-8 py-4 rounded-md font-montserrat font-bold text-base transition-all duration-300 min-h-[48px]"
                        >
                          Plan Your Trip
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={scrollPrev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition-all min-h-[48px] min-w-[48px] flex items-center justify-center"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={scrollNext}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition-all min-h-[48px] min-w-[48px] flex items-center justify-center"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              selectedIndex === index
                ? 'w-8 bg-deep-saffron'
                : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
