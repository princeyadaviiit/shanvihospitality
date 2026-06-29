import type { Metadata } from 'next';
import { loadServices, loadSEOMetadata } from '@/lib/data/loadContent';
import { SlideIn } from '@/components/animations/SlideIn';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';
import {
  MapPin, Building, Car, Briefcase, Plane, FileText, User, Home,
} from 'lucide-react';
import type { Service } from '@/types/service';

const iconMap: Record<string, React.ElementType> = {
  'map-pin': MapPin,
  building: Building,
  car: Car,
  briefcase: Briefcase,
  plane: Plane,
  'file-text': FileText,
  user: User,
  home: Home,
};

export async function generateMetadata(): Promise<Metadata> {
  const seo = loadSEOMetadata('services');
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default function ServicesPage() {
  const services = loadServices();

  return (
    <div className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="bg-royal-navy py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SlideIn direction="up">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white mb-4">
              Our Services
            </h1>
            <p className="text-white/70 font-inter text-lg max-w-2xl mx-auto">
              Complete travel solutions — from planning to execution, we handle everything
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerChildren
            staggerDelay={0.1}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {services.map((service) => {
              const IconComponent = iconMap[service.icon_suggestion] || MapPin;
              return (
                <StaggerItem key={service.id}>
                  <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6 md:p-8 group border border-gray-100 hover:border-deep-saffron/20 h-full">
                    <div className="w-16 h-16 rounded-xl bg-deep-saffron/10 flex items-center justify-center mb-5 group-hover:bg-deep-saffron group-hover:scale-110 transition-all duration-300">
                      <IconComponent
                        size={32}
                        className="text-deep-saffron group-hover:text-white transition-colors duration-300"
                      />
                    </div>

                    <h3 className="text-xl font-playfair font-bold text-royal-navy mb-3">
                      {service.name}
                    </h3>

                    <p className="text-gray-600 font-inter text-sm leading-relaxed mb-4">
                      {service.long_description}
                    </p>

                    {service.sub_services && service.sub_services.length > 0 && (
                      <div>
                        <p className="text-xs font-inter font-semibold text-gray-400 uppercase tracking-wide mb-2">
                          Includes:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {service.sub_services.map((sub) => (
                            <span
                              key={sub}
                              className="px-2 py-0.5 bg-cream-white text-royal-navy text-xs font-inter rounded-full"
                            >
                              {sub}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>
    </div>
  );
}
