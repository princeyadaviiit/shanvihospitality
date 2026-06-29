/**
 * Image Utility Functions
 * Provides Unsplash placeholder image URL generation
 */

/**
 * Generate an Unsplash placeholder image URL for a given keyword
 * @param keyword - Search keyword for the image (e.g., "uttarakhand mountains")
 * @param width - Desired image width in pixels
 * @param height - Desired image height in pixels
 * @returns A formatted Unsplash URL
 */
export function getUnsplashImage(
  keyword: string,
  width: number = 1200,
  height: number = 800
): string {
  return `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=${width}&h=${height}&fit=crop&q=80`;
}

/**
 * Predefined hero images for the home page slider
 */
export const heroImages = [
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&q=80',
    alt: 'Majestic Himalayan mountains at sunrise',
    title: 'Your Journey, Our Expertise',
    subtitle: 'Discover the best of India and beyond with Shanvi Hospitality',
  },
  {
    src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920&h=1080&fit=crop&q=80',
    alt: 'Taj Mahal at golden hour',
    title: 'Explore India\'s Heritage',
    subtitle: 'Handcrafted tour packages to India\'s most iconic destinations',
  },
  {
    src: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1920&h=1080&fit=crop&q=80',
    alt: 'Tropical beach paradise in Thailand',
    title: 'International Adventures',
    subtitle: 'Thailand, Vietnam, Nepal — expertly curated packages starting ₹25,000',
  },
  {
    src: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1920&h=1080&fit=crop&q=80',
    alt: 'Serene lake surrounded by mountains',
    title: 'Unforgettable Experiences',
    subtitle: '24/7 support, transparent pricing, and personalized service',
  },
];

/**
 * Predefined destination images mapped by destination name
 */
export const destinationImages: Record<string, string> = {
  uttarakhand:
    'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=400&fit=crop&q=80',
  delhi:
    'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop&q=80',
  rajasthan:
    'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&h=400&fit=crop&q=80',
  'uttar pradesh':
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop&q=80',
  'himachal pradesh':
    'https://images.unsplash.com/photo-1597074866923-dc0589150458?w=600&h=400&fit=crop&q=80',
  kerala:
    'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&h=400&fit=crop&q=80',
  thailand:
    'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&h=400&fit=crop&q=80',
  vietnam:
    'https://images.unsplash.com/photo-1528127269322-539801943592?w=600&h=400&fit=crop&q=80',
  nepal:
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&h=400&fit=crop&q=80',
};

/**
 * Get an image URL for a destination by name
 */
export function getDestinationImage(name: string): string {
  const key = name.toLowerCase();
  return (
    destinationImages[key] ||
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop&q=80'
  );
}

/**
 * Get a package image by destination or country
 */
export function getPackageImage(destinationOrCountry: string): string {
  return getDestinationImage(destinationOrCountry);
}
