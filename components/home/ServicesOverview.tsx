'use client';

import React from 'react';
import Link from 'next/link';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';
import { SlideIn } from '@/components/animations/SlideIn';
import {
  MapPin,
  Building,
  Car,
  Briefcase,
  Plane,
  FileText,
  User,
  Home,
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

interface ServicesOverviewProps {
  services: Service[];
}

export function ServicesOverview({ services }: ServicesOverviewProps) {
  return (
    <section className="py-16 md:py-24 bg-royal-navy relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-deep-saffron rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-golden-yellow rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SlideIn direction="up" className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white mb-4">
            Our Services
          </h2>
          <p className="text-white/70 font-inter max-w-2xl mx-auto text-lg">
            Complete travel solutions tailored to every need
          </p>
        </SlideIn>

        <StaggerChildren
          staggerDelay={0.08}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.slice(0, 8).map((service) => {
            const IconComponent = iconMap[service.icon_suggestion] || MapPin;
            return (
              <StaggerItem key={service.id}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 hover:bg-white/10 hover:border-deep-saffron/30 transition-all duration-300 group cursor-pointer h-full">
                  <div className="w-12 h-12 rounded-lg bg-deep-saffron/20 flex items-center justify-center mb-4 group-hover:bg-deep-saffron transition-all duration-300">
                    <IconComponent
                      size={24}
                      className="text-deep-saffron group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <h3 className="text-base font-playfair font-bold text-white mb-2">
                    {service.name}
                  </h3>
                  <p className="text-white/60 font-inter text-sm leading-relaxed">
                    {service.short_description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-royal-navy rounded-md font-montserrat font-bold text-sm transition-all duration-300 min-h-[48px]"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
