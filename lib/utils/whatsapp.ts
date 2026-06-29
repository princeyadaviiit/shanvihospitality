/**
 * WhatsApp Integration Utility
 *
 * Provides functions for generating WhatsApp URLs and message templates
 * for customer inquiries about tour packages and destinations.
 */

/**
 * Generates a WhatsApp URL with a pre-filled message
 *
 * @param phoneNumber - The WhatsApp business phone number (can include spaces, dashes, or +)
 * @param message - The pre-filled message to send
 * @returns A formatted wa.me URL for cross-platform compatibility
 */
export function generateWhatsAppURL(phoneNumber: string, message: string): string {
  // Remove all non-numeric characters from phone number
  const cleanPhone = phoneNumber.replace(/\D/g, '');

  // URL encode the message for safe transmission
  const encodedMessage = encodeURIComponent(message);

  // Return wa.me URL format (works on all platforms)
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

/**
 * Predefined WhatsApp message templates for various inquiry types
 */
export const WHATSAPP_MESSAGES = {
  /**
   * General inquiry message for browsing customers
   */
  general: 'Hi, I would like to know more about your tour packages',

  /**
   * Package-specific inquiry message
   * @param packageName - The name of the tour package
   * @returns A formatted message for package inquiry
   */
  package: (packageName: string): string =>
    `Hi, I am interested in the ${packageName} package. Please share more details.`,

  /**
   * Destination-specific inquiry message
   * @param destination - The destination name
   * @returns A formatted message for destination inquiry
   */
  inquiry: (destination: string): string =>
    `Hi, I am planning a trip to ${destination}. Can you help me with package options?`,
};
