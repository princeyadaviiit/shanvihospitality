'use client';

import React, { useCallback, useEffect, useState, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FILTER_OPTIONS, type FilterState } from '@/lib/utils/filters';
import { SlidersHorizontal, X } from 'lucide-react';

interface PackageFiltersProps {
  destinations: string[];
  onFiltersChange: (filters: FilterState) => void;
}

export function PackageFilters({ destinations, onFiltersChange }: PackageFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const [filters, setFilters] = useState<FilterState>({
    destination: searchParams.get('destination') || '',
    duration: searchParams.get('duration') || '',
    budget: searchParams.get('budget') || '',
    category: searchParams.get('category') || '',
    groupType: searchParams.get('groupType') || '',
  });

  const [isExpanded, setIsExpanded] = useState(false);

  // Update filters with debounce
  const updateFilters = useCallback(
    (newFilters: FilterState) => {
      setFilters(newFilters);

      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        onFiltersChange(newFilters);

        // Update URL params
        const params = new URLSearchParams();
        Object.entries(newFilters).forEach(([key, value]) => {
          if (value) params.set(key, value);
        });
        const queryString = params.toString();
        router.push(queryString ? `?${queryString}` : '/packages', { scroll: false });
      }, 300);
    },
    [onFiltersChange, router]
  );

  // Initial filter application
  useEffect(() => {
    onFiltersChange(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value === filters[key] ? '' : value };
    updateFilters(newFilters);
  };

  const clearFilters = () => {
    const empty: FilterState = { destination: '', duration: '', budget: '', category: '', groupType: '' };
    updateFilters(empty);
  };

  const activeCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal size={20} className="text-deep-saffron" />
          <h3 className="font-playfair font-bold text-royal-navy text-lg">Filter Packages</h3>
          {activeCount > 0 && (
            <span className="bg-deep-saffron text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {activeCount}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {activeCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-gray-500 hover:text-deep-saffron font-inter flex items-center space-x-1 min-h-[44px]"
            >
              <X size={14} />
              <span>Clear all</span>
            </button>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="md:hidden text-sm text-deep-saffron font-inter font-medium min-h-[44px]"
          >
            {isExpanded ? 'Hide' : 'Show'} Filters
          </button>
        </div>
      </div>

      {/* Filters Grid */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 ${isExpanded ? '' : 'hidden md:grid'}`}>
        {/* Destination */}
        <div>
          <label className="block text-xs font-inter font-semibold text-gray-500 mb-1 uppercase tracking-wide">
            Destination
          </label>
          <select
            value={filters.destination || ''}
            onChange={(e) => handleFilterChange('destination', e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-md font-inter text-sm bg-white text-royal-navy focus:outline-none focus:ring-2 focus:ring-deep-saffron focus:border-transparent min-h-[44px]"
          >
            <option value="">All Destinations</option>
            {destinations.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-xs font-inter font-semibold text-gray-500 mb-1 uppercase tracking-wide">
            Duration
          </label>
          <select
            value={filters.duration || ''}
            onChange={(e) => handleFilterChange('duration', e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-md font-inter text-sm bg-white text-royal-navy focus:outline-none focus:ring-2 focus:ring-deep-saffron focus:border-transparent min-h-[44px]"
          >
            <option value="">Any Duration</option>
            {FILTER_OPTIONS.duration.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-xs font-inter font-semibold text-gray-500 mb-1 uppercase tracking-wide">
            Budget
          </label>
          <select
            value={filters.budget || ''}
            onChange={(e) => handleFilterChange('budget', e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-md font-inter text-sm bg-white text-royal-navy focus:outline-none focus:ring-2 focus:ring-deep-saffron focus:border-transparent min-h-[44px]"
          >
            <option value="">Any Budget</option>
            {FILTER_OPTIONS.budget.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-inter font-semibold text-gray-500 mb-1 uppercase tracking-wide">
            Category
          </label>
          <select
            value={filters.category || ''}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-md font-inter text-sm bg-white text-royal-navy focus:outline-none focus:ring-2 focus:ring-deep-saffron focus:border-transparent min-h-[44px]"
          >
            <option value="">All Categories</option>
            {FILTER_OPTIONS.category.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Group Type */}
        <div>
          <label className="block text-xs font-inter font-semibold text-gray-500 mb-1 uppercase tracking-wide">
            Group Type
          </label>
          <select
            value={filters.groupType || ''}
            onChange={(e) => handleFilterChange('groupType', e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-md font-inter text-sm bg-white text-royal-navy focus:outline-none focus:ring-2 focus:ring-deep-saffron focus:border-transparent min-h-[44px]"
          >
            <option value="">Any Group</option>
            {FILTER_OPTIONS.groupType.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
