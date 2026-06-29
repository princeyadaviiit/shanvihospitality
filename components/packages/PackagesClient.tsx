'use client';

import React, { useState, Suspense } from 'react';
import { PackageFilters } from '@/components/packages/PackageFilters';
import { PackageGrid } from '@/components/packages/PackageGrid';
import { filterPackages, type FilterState } from '@/lib/utils/filters';
import type { Package } from '@/types/package';

interface PackagesClientProps {
  packages: Package[];
  destinations: string[];
}

export function PackagesClient({ packages, destinations }: PackagesClientProps) {
  const [filteredPackages, setFilteredPackages] = useState<Package[]>(packages);

  const handleFiltersChange = (filters: FilterState) => {
    const result = filterPackages(packages, filters);
    setFilteredPackages(result);
  };

  return (
    <>
      <Suspense fallback={null}>
        <PackageFilters
          destinations={destinations}
          onFiltersChange={handleFiltersChange}
        />
      </Suspense>

      <div className="mb-4 text-sm text-gray-500 font-inter">
        Showing {filteredPackages.length} of {packages.length} packages
      </div>

      <PackageGrid packages={filteredPackages} />
    </>
  );
}
