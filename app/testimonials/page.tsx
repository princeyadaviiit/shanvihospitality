import type { Metadata } from 'next';
import { loadTestimonials, loadSEOMetadata } from '@/lib/data/loadContent';
import { SlideIn } from '@/components/animations/SlideIn';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';
import { Star, Quote } from 'lucide-react';

export async function generateMetadata(): Promise<Metadata> {
  const seo = loadSEOMetadata('testimonials');
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default function TestimonialsPage() {
  const testimonials = loadTestimonials();

  return (
    <div className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="bg-royal-navy py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SlideIn direction="up">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white mb-4">
              Testimonials
            </h1>
            <p className="text-white/70 font-inter text-lg max-w-2xl mx-auto">
              Hear from travelers who explored the world with Shanvi Hospitality
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Aggregate Rating */}
          <SlideIn direction="up" className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-golden-yellow/10 px-6 py-3 rounded-full">
              <div className="flex space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={20} className="text-golden-yellow fill-golden-yellow" />
                ))}
              </div>
              <span className="font-montserrat font-bold text-royal-navy">
                5.0 / 5
              </span>
              <span className="text-gray-500 font-inter text-sm">
                · {testimonials.length} Reviews
              </span>
            </div>
          </SlideIn>

          <StaggerChildren staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {testimonials.map((testimonial) => (
              <StaggerItem key={testimonial.id}>
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 md:p-8 relative h-full">
                  {/* Quote icon */}
                  <div className="absolute top-6 right-6 text-deep-saffron/10">
                    <Quote size={48} />
                  </div>

                  {/* Stars */}
                  <div className="flex space-x-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={
                          i < testimonial.rating
                            ? 'text-golden-yellow fill-golden-yellow'
                            : 'text-gray-200'
                        }
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-700 font-inter text-base leading-relaxed mb-6 relative z-10">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>

                  {/* Highlights */}
                  {testimonial.highlights && testimonial.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {testimonial.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-emerald-green/10 text-emerald-green text-xs font-inter font-medium rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Reviewer */}
                  <div className="border-t border-gray-100 pt-4">
                    <p className="font-playfair font-bold text-royal-navy">
                      Happy Traveler
                    </p>
                    <p className="text-deep-saffron font-inter text-sm">
                      {testimonial.trip}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>
    </div>
  );
}
