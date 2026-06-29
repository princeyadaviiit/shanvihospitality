/**
 * Testimonial Type Definitions
 * Defines the structure for customer testimonials and reviews
 */

export interface Testimonial {
  id: string;
  customer_name: string;
  trip_name: string;
  rating: number;            // 1-5
  review_text: string;
  review_highlights?: string[];
  date?: string;
}
