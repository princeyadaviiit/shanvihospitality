import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-white px-4">
      <div className="text-center max-w-md">
        <h1 className="text-8xl font-playfair font-bold text-deep-saffron mb-2">404</h1>
        <h2 className="text-2xl md:text-3xl font-playfair font-bold text-royal-navy mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 font-inter mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let us help you find your way.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="bg-deep-saffron hover:bg-deep-saffron/90 text-white px-6 py-3 rounded-md font-montserrat font-bold text-sm transition-all min-h-[44px]"
          >
            Go Home
          </Link>
          <Link
            href="/packages"
            className="border-2 border-royal-navy text-royal-navy hover:bg-royal-navy hover:text-white px-6 py-3 rounded-md font-montserrat font-bold text-sm transition-all min-h-[44px]"
          >
            Browse Packages
          </Link>
        </div>
      </div>
    </div>
  );
}
