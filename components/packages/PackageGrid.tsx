'use client';

import React from 'react';
import { PackageCard } from './PackageCard';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';
import { SearchX } from 'lucide-react';
import type { Package } from '@/types/package';

interface PackageGridProps {
  packages: Package[];
}

export function PackageGrid({ packages }: PackageGridProps) {
  if (packages.length === 0) {
    return (
      <div className="text-center py-16">
        <SearchX size={64} className="mx-auto text-gray-300 mb-4" />
        <h3 className="text-2xl font-playfair font-bold text-royal-navy mb-2">
          No packages found
        </h3>
        <p className="text-gray-500 font-inter max-w-md mx-auto">
          Try adjusting your filters or{' '}
          <a href="/contact" className="text-deep-saffron hover:underline">
            contact us
          </a>{' '}
          for a custom package tailored to your needs.
        </p>
      </div>
    );
  }

  return (
    <StaggerChildren
      staggerDelay={0.08}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {packages.map((pkg) => (
        <StaggerItem key={pkg.id}>
          <PackageCard package={pkg} />
        </StaggerItem>
      ))}
    </StaggerChildren>
  );
}
