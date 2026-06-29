/**
 * Destination Type Definitions
 * Defines the structure for travel destinations (domestic and international)
 */

export interface Destination {
  id: string;
  name: string;
  state?: string;            // For domestic destinations
  country?: string;          // For international destinations
  type: string[];            // e.g., ["Pilgrimage", "Wildlife"]
  highlights: string[];
  image_url: string;
  description?: string;
}
