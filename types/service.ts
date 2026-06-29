/**
 * Service Type Definitions
 * Defines the structure for services offered by Shanvi Hospitality
 */

export interface Service {
  id: string;
  name: string;
  short_description: string;
  long_description: string;
  icon_suggestion: string;   // Lucide icon name
  sub_services?: string[];
}
