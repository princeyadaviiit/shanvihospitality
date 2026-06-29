'use client';

import React from 'react';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';
import { SlideIn } from '@/components/animations/SlideIn';
import { Award, Users, Heart, Shield, Clock, Sparkles } from 'lucide-react';

const usps = [
  {
    icon: Award,
    title: 'Complete Travel Services',
    description: 'Hotel bookings, transportation, tour management, sightseeing — all under one roof.',
  },
  {
    icon: Users,
    title: 'Experienced Planners',
    description: 'Our travel planners have years of hands-on experience in India and abroad.',
  },
  {
    icon: Heart,
    title: 'Personalized Packages',
    description: 'Every package is tailored to your preferences, interests, and budget.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock support, tailored suggestions, and responsive communication.',
  },
  {
    icon: Shield,
    title: 'Transparent Pricing',
    description: 'No hidden fees. Only honest deals with clear, upfront pricing.',
  },
  {
    icon: Sparkles,
    title: 'Strong Network',
    description: 'Premium connections with hotels, transport operators, and destination experts.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SlideIn direction="up" className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-royal-navy mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-600 font-inter max-w-2xl mx-auto text-lg">
            We are more than a booking platform — we are your travel companions
          </p>
        </SlideIn>

        <StaggerChildren staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {usps.map((usp, index) => {
            const IconComponent = usp.icon;
            return (
              <StaggerItem key={index}>
                <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300 group border border-gray-100 hover:border-deep-saffron/20">
                  <div className="w-14 h-14 rounded-lg bg-deep-saffron/10 flex items-center justify-center mb-5 group-hover:bg-deep-saffron group-hover:scale-110 transition-all duration-300">
                    <IconComponent
                      size={28}
                      className="text-deep-saffron group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-playfair font-bold text-royal-navy mb-3">
                    {usp.title}
                  </h3>
                  <p className="text-gray-600 font-inter text-sm leading-relaxed">
                    {usp.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
