/**
 * Build-Time Content Loading Functions
 *
 * This module provides functions to load content from the shanvi_website_content directory.
 * All functions are designed to run at build time (server-side only).
 *
 * Requirements Coverage: 1.1-1.11
 */

import fs from 'fs';
import path from 'path';
import type { Package } from '@/types/package';
import type { Service } from '@/types/service';

// Path to the content directory (one level up from project root)
const CONTENT_DIR = path.join(process.cwd(), '..', 'shanvi_website_content');

/**
 * Generic function to load and parse a JSON file
 * @param relativePath - Path relative to shanvi_website_content directory
 * @returns Parsed JSON content
 */
function loadJSONFile<T>(relativePath: string): T {
  const fullPath = path.join(CONTENT_DIR, relativePath);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  return JSON.parse(fileContents) as T;
}

// ============================================================================
// Company Information
// ============================================================================

export interface CompanyAddress {
  area: string;
  city: string;
  district: string;
  state: string;
  country: string;
}

export interface CompanyInfo {
  company: {
    name: string;
    tagline: string;
    type: string;
    legal_status: string;
    established: string;
    gst_number: string;
    gst_registration_date: string;
    annual_turnover: string;
    website: string;
    primary_phone: string;
    secondary_phone: string;
    whatsapp: string;
    email: string;
    address: CompanyAddress;
    presence: string[];
    key_contact: string;
    categories: string[];
    markets_served: string[];
  };
}

/**
 * Load company information
 * Requirement: 1.1 - Read company information from company_info.json
 */
export function loadCompanyInfo(): CompanyInfo {
  return loadJSONFile<CompanyInfo>('company/company_info.json');
}

// ============================================================================
// Packages
// ============================================================================

interface DomesticPackagesData {
  domestic_packages: Package[];
}

interface InternationalPackagesData {
  international_packages: Package[];
}

/**
 * Load domestic packages
 * Requirement: 1.2 - Read domestic packages from domestic_packages.json
 */
export function loadDomesticPackages(): Package[] {
  const data = loadJSONFile<DomesticPackagesData>('packages/domestic_packages.json');
  return data.domestic_packages;
}

/**
 * Load international packages
 * Requirement: 1.3 - Read international packages from international_packages.json
 */
export function loadInternationalPackages(): Package[] {
  const data = loadJSONFile<InternationalPackagesData>('packages/international_packages.json');
  return data.international_packages;
}

/**
 * Load all packages (domestic + international)
 * Combines both domestic and international packages into a single array
 */
export function loadAllPackages(): Package[] {
  return [...loadDomesticPackages(), ...loadInternationalPackages()];
}

// ============================================================================
// Destinations
// ============================================================================

// Note: The destinations JSON structure is hierarchical (state/country -> cities)
// These functions return the raw data structure as-is
// Components may need to flatten or transform this data as needed

export interface CityDestination {
  name: string;
  type: string;
  highlights: string[];
}

export interface DomesticDestinationGroup {
  state: string;
  description: string;
  cities: CityDestination[];
}

export interface InternationalDestinationGroup {
  country: string;
  description: string;
  cities: CityDestination[];
}

interface DomesticDestinationsData {
  domestic_destinations: DomesticDestinationGroup[];
}

interface InternationalDestinationsData {
  international_destinations: InternationalDestinationGroup[];
}

/**
 * Load domestic destinations (grouped by state)
 * Requirement: 1.4 - Read domestic destinations from domestic_destinations.json
 */
export function loadDomesticDestinations(): DomesticDestinationGroup[] {
  const data = loadJSONFile<DomesticDestinationsData>('destinations/domestic_destinations.json');
  return data.domestic_destinations;
}

/**
 * Load international destinations (grouped by country)
 * Requirement: 1.5 - Read international destinations from international_destinations.json
 */
export function loadInternationalDestinations(): InternationalDestinationGroup[] {
  const data = loadJSONFile<InternationalDestinationsData>(
    'destinations/international_destinations.json'
  );
  return data.international_destinations;
}

// ============================================================================
// Services
// ============================================================================

interface ServicesData {
  services: Service[];
}

/**
 * Load services
 * Requirement: 1.6 - Read services from services.json
 */
export function loadServices(): Service[] {
  const data = loadJSONFile<ServicesData>('services/services.json');
  return data.services;
}

// ============================================================================
// Testimonials
// ============================================================================

// Note: The testimonials JSON structure differs from the Testimonial type
// The JSON uses 'trip' and 'text' while the type expects 'trip_name' and 'review_text'
// This interface matches the actual JSON structure

export interface TestimonialData {
  id: string;
  rating: number;
  trip: string;
  text: string;
  highlights?: string[];
}

interface TestimonialsData {
  testimonials: TestimonialData[];
  aggregate?: {
    average_rating: number;
    total_reviews_shown: number;
    key_praise_themes: string[];
  };
}

/**
 * Load testimonials
 * Requirement: 1.7 - Read testimonials from testimonials.json
 *
 * Note: Returns the raw JSON structure which uses 'trip' and 'text' fields
 */
export function loadTestimonials(): TestimonialData[] {
  const data = loadJSONFile<TestimonialsData>('testimonials/testimonials.json');
  return data.testimonials;
}

// ============================================================================
// Contact Information
// ============================================================================

export interface ContactOffice {
  area: string;
  city: string;
  state: string;
  country: string;
  full_address: string;
}

export interface ContactBusinessHours {
  weekdays: string;
  saturday: string;
  sunday: string;
  note: string;
}

export interface ContactCTAButton {
  label: string;
  type: string;
  number?: string;
  link?: string;
  address?: string;
}

export interface ContactInfo {
  contact: {
    primary_phone: string;
    secondary_phone: string;
    whatsapp: string;
    email: string;
    website: string;
    support: string;
    office: ContactOffice;
    social_media: {
      note: string;
    };
    business_hours: ContactBusinessHours;
    cta_buttons: ContactCTAButton[];
  };
}

/**
 * Load contact information
 * Requirement: 1.8 - Read contact information from contact.json
 */
export function loadContactInfo(): ContactInfo {
  return loadJSONFile<ContactInfo>('contact/contact.json');
}

// ============================================================================
// SEO Metadata
// ============================================================================

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
}

interface PageTitlesData {
  page_titles: Record<string, string>;
}

interface MetaDescriptionsData {
  meta_descriptions: Record<string, string>;
}

interface KeywordsData {
  primary_keywords: string[];
  domestic_keywords: string[];
  international_keywords: string[];
  service_keywords: string[];
  long_tail_keywords: string[];
}

/**
 * Load SEO metadata for a specific page
 * Requirements: 1.9, 1.10, 1.11 - Read SEO page titles, meta descriptions, and keywords
 *
 * Note: The keywords.json file contains keyword categories (primary, domestic, etc.)
 * not page-specific keywords. This function returns all relevant keywords combined.
 *
 * @param page - The page identifier (e.g., 'home', 'about', 'packages')
 * @returns SEO metadata object with title, description, and keywords
 */
export function loadSEOMetadata(page: string): SEOMetadata {
  const titlesData = loadJSONFile<PageTitlesData>('seo/page_titles.json');
  const descriptionsData = loadJSONFile<MetaDescriptionsData>('seo/meta_descriptions.json');
  const keywordsData = loadJSONFile<KeywordsData>('seo/keywords.json');

  // Combine all keyword categories for comprehensive SEO coverage
  const allKeywords = [
    ...keywordsData.primary_keywords,
    ...keywordsData.domestic_keywords,
    ...keywordsData.international_keywords,
    ...keywordsData.service_keywords,
    ...keywordsData.long_tail_keywords,
  ];

  return {
    title: titlesData.page_titles[page] || 'Shanvi Hospitality',
    description: descriptionsData.meta_descriptions[page] || '',
    keywords: allKeywords,
  };
}

/**
 * Load all keyword categories separately
 * Useful for targeted SEO optimization on specific pages
 */
export function loadKeywordsByCategory(): KeywordsData {
  return loadJSONFile<KeywordsData>('seo/keywords.json');
}
