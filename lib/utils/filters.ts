/**
 * Package Filtering Utilities
 * Provides filtering logic for package listings
 */

import type { Package } from '@/types/package';

export interface FilterState {
  destination?: string;
  duration?: string;
  budget?: string;
  category?: string;
  groupType?: string;
}

export const FILTER_OPTIONS = {
  duration: ['1-3 days', '4-6 days', '7+ days'],
  budget: ['Budget', 'Mid-Range', 'Premium'],
  category: ['Pilgrimage', 'Wildlife', 'Hill Station', 'Beach', 'Heritage', 'Corporate'],
  groupType: ['Solo', 'Couple', 'Family', 'Group'],
};

/**
 * Parse a duration string like "6 Days / 5 Nights" or "3 Days / 2 Nights" into number of days
 */
export function parseDuration(duration: string): number {
  const match = duration.match(/(\d+)\s*days?/i);
  if (match) {
    return parseInt(match[1], 10);
  }
  // Handle "Custom (10-14 Days)" style
  const customMatch = duration.match(/(\d+)/);
  if (customMatch) {
    return parseInt(customMatch[1], 10);
  }
  return 0;
}

/**
 * Check if a number of days matches a duration range filter
 */
export function matchesDurationRange(days: number, range: string): boolean {
  switch (range) {
    case '1-3 days':
      return days >= 1 && days <= 3;
    case '4-6 days':
      return days >= 4 && days <= 6;
    case '7+ days':
      return days >= 7;
    default:
      return true;
  }
}

/**
 * Check if a package matches a budget filter based on its price_from field
 */
function matchesBudget(priceFrom: string | undefined, budget: string): boolean {
  if (!priceFrom) return true;

  // Extract numeric value from price string like "INR 30,000 per person"
  const priceMatch = priceFrom.replace(/,/g, '').match(/(\d+)/);
  if (!priceMatch) return true;
  const price = parseInt(priceMatch[1], 10);

  switch (budget) {
    case 'Budget':
      return price < 20000;
    case 'Mid-Range':
      return price >= 20000 && price <= 50000;
    case 'Premium':
      return price > 50000;
    default:
      return true;
  }
}

/**
 * Filter packages by multiple criteria
 */
export function filterPackages(packages: Package[], filters: FilterState): Package[] {
  return packages.filter((pkg) => {
    // Destination filter
    if (filters.destination) {
      const dest = (pkg.destination || pkg.country || '').toLowerCase();
      if (!dest.includes(filters.destination.toLowerCase())) {
        return false;
      }
    }

    // Duration filter
    if (filters.duration) {
      const days = parseDuration(pkg.duration);
      if (!matchesDurationRange(days, filters.duration)) {
        return false;
      }
    }

    // Budget filter
    if (filters.budget) {
      if (!matchesBudget(pkg.price_from, filters.budget)) {
        return false;
      }
    }

    // Category filter
    if (filters.category && !pkg.category.includes(filters.category)) {
      return false;
    }

    // Group type filter (match against category as well since packages use category tags)
    if (filters.groupType && !pkg.category.includes(filters.groupType)) {
      return false;
    }

    return true;
  });
}
