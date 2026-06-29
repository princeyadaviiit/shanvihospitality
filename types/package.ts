/**
 * Package Type Definitions
 * Defines the structure for tour packages (domestic and international)
 */

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Review {
  text: string;
  rating: number;
}

export interface Package {
  id: string;
  title: string;
  slug: string;
  destination?: string;      // For domestic packages
  country?: string;          // For international packages
  duration: string;          // e.g., "6 Days / 5 Nights"
  category: string[];        // e.g., ["Wildlife", "Pilgrimage"]
  price_from?: string;       // e.g., "INR 30,000 per person"
  highlights: string[];
  description?: string;
  itinerary?: ItineraryDay[];
  inclusions?: string[];
  exclusions?: string[];
  cities?: string[];         // For international packages
  nights_breakdown?: Record<string, number>;
  customer_review?: Review;
}
