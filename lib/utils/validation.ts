/**
 * Form Validation Utilities
 * Provides validation functions for contact forms and other user inputs
 */

import { ContactFormData } from '@/types/contact';

/**
 * Validates contact form data against defined rules
 *
 * Validation Rules:
 * - Name: Minimum 2 characters
 * - Email: Valid email format (user@domain.ext)
 * - Phone: Exactly 10 digits
 * - Destination: Not empty
 *
 * @param data - Contact form data to validate
 * @returns Object containing field-specific error messages (empty if valid)
 */
export function validateContactForm(data: ContactFormData): Partial<ContactFormData> {
  const errors: Partial<ContactFormData> = {};

  // Name validation - minimum 2 characters
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  // Email validation - standard email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Phone validation - exactly 10 digits
  const phoneRegex = /^\d{10}$/;
  const cleanPhone = data.phone.replace(/\D/g, '');
  if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
    errors.phone = 'Phone must be 10 digits';
  }

  // Destination validation - not empty
  if (!data.destination || data.destination.trim().length === 0) {
    errors.destination = 'Please enter a destination';
  }

  return errors;
}
