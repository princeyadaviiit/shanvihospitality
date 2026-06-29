'use client';

import React from 'react';
import { AnimatedCounter } from '@/components/animations/AnimatedCounter';
import { FadeIn } from '@/components/animations/FadeIn';
import { MapPin, Users, Globe, Headphones } from 'lucide-react';

const stats = [
  { icon: MapPin, target: 3, suffix: '+', label: 'Years of Experience', prefix: '' },
  { icon: Users, target: 1000, suffix: '+', label: 'Happy Travelers', prefix: '' },
  { icon: Globe, target: 50, suffix: '+', label: 'Destinations', prefix: '' },
  { icon: Headphones, target: 24, suffix: '/7', label: 'Support Available', prefix: '' },
];

export function StatsBar() {
  return (
    <section className="bg-royal-navy py-12 md:py-16 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-3">
                    <div className="w-14 h-14 rounded-full bg-deep-saffron/20 flex items-center justify-center">
                      <IconComponent size={28} className="text-deep-saffron" />
                    </div>
                  </div>
                  <div className="text-3xl md:text-4xl font-playfair font-bold text-white mb-1">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      prefix={stat.prefix}
                    />
                  </div>
                  <p className="text-white/70 font-inter text-sm">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
