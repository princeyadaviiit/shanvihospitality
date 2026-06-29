import type { Metadata } from 'next';
import './globals.css';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { ScrollProgress } from '@/components/layout/ScrollProgress';

export const metadata: Metadata = {
  metadataBase: new URL('https://shanvihospitality.in'),
  title: {
    default: 'Shanvi Hospitality | Best Tour Packages in India | Travel Agency Noida',
    template: '%s | Shanvi Hospitality',
  },
  description:
    'Shanvi Hospitality offers the best tour packages in India — Uttarakhand, Rajasthan, Himachal Pradesh, Kerala & international destinations. 24/7 support. No hidden fees. Call +91 9999885087.',
  keywords: [
    'best tour packages in India',
    'travel agency Noida',
    'tour operator Delhi NCR',
    'holiday packages India',
    'Uttarakhand tour packages',
    'Thailand tour package from India',
    'international holiday packages',
  ],
  authors: [{ name: 'Shanvi Hospitality' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://shanvihospitality.in',
    siteName: 'Shanvi Hospitality',
    title: 'Shanvi Hospitality | Best Tour Packages in India',
    description:
      'Leading travel agency offering customized domestic and international tour packages. Experience Uttarakhand, Rajasthan, Thailand, Vietnam, and more.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shanvi Hospitality - Best Tour Packages in India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@shanvihospitality',
  },
  alternates: {
    canonical: 'https://shanvihospitality.in',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-inter bg-cream-white text-royal-navy antialiased">
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:rounded focus:text-royal-navy focus:shadow-lg focus:ring-2 focus:ring-deep-saffron"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <Navigation />

        <main id="main-content" role="main">
          {children}
        </main>

        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
