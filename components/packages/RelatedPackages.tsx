'use client';

import React from 'react';
import { PackageCard } from './PackageCard';
import { SlideIn } from '@/components/animations/SlideIn';
import type { Package } from '@/types/package';

interface RelatedPackagesProps {
  currentPackageId: string;
  packages: Package[];
  category?: string[];
  destination?: string;
}

export function RelatedPackages({
  currentPackageId,
  packages,
  category = [],
  destination,
}: RelatedPackagesProps) {
  // Filter related packages by same category or destination, excluding current
  const related = packages
    .filter((pkg) => {
      if (pkg.id === currentPackageId) return false;
      // Match by category or destination
      if (category.length > 0 && pkg.category.some((c) => category.includes(c))) return true;
      if (destination && (pkg.destination === destination || pkg.country === destination)) return true;
      return false;
    })
    .slice(0, 3);

  // If not enough related, fill with other packages
  if (related.length < 3) {
    const remaining = packages
      .filter((pkg) => pkg.id !== currentPackageId && !related.includes(pkg))
      .slice(0, 3 - related.length);
    related.push(...remaining);
  }

  if (related.length === 0) return null;

  return (
    <section className="py-12 md:py-16">
      <SlideIn direction="up">
        <h2 className="text-2xl md:text-3xl font-playfair font-bold text-royal-navy mb-8">
          You Might Also Like
        </h2>
      </SlideIn>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {related.map((pkg) => (
          <PackageCard key={pkg.id} package={pkg} />
        ))}
      </div>
    </section>
  );
}
