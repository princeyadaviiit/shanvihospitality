'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-white px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-deep-saffron/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">⚠️</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-playfair font-bold text-royal-navy mb-4">
          Something went wrong
        </h1>
        <p className="text-gray-600 font-inter mb-8">
          We&apos;re sorry, but something unexpected happened. Please try again or contact us for help.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={reset}
            className="bg-deep-saffron hover:bg-deep-saffron/90 text-white px-6 py-3 rounded-md font-montserrat font-bold text-sm transition-all min-h-[44px]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="text-royal-navy hover:text-deep-saffron font-montserrat font-bold text-sm transition-colors min-h-[44px] flex items-center"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
