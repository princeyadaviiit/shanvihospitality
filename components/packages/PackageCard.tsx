'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';
import { getPackageImage } from '@/lib/utils/images';
import type { Package } from '@/types/package';

interface PackageCardProps {
  package: Package;
}

export const PackageCard = React.memo(function PackageCard({ package: pkg }: PackageCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        href={`/packages/${pkg.slug}`}
        className="group block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white h-full"
      >
        <div className="relative h-52 overflow-hidden">
          <Image
            src={getPackageImage(pkg.destination || pkg.country || '')}
            alt={pkg.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          {pkg.price_from && (
            <div className="absolute top-4 right-4 bg-deep-saffron text-white px-3 py-1 rounded-full text-xs font-montserrat font-bold shadow-lg">
              From {pkg.price_from}
            </div>
          )}
        </div>

        <div className="p-5">
          {/* Category Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {pkg.category.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className="px-2 py-0.5 bg-royal-navy/5 text-royal-navy text-xs font-inter font-medium rounded-full"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-lg font-playfair font-bold text-royal-navy mb-2 group-hover:text-deep-saffron transition-colors line-clamp-2">
            {pkg.title}
          </h3>

          {/* Meta info */}
          <div className="flex items-center space-x-4 text-gray-500 text-sm font-inter mb-3">
            <span className="flex items-center space-x-1">
              <Clock size={14} />
              <span>{pkg.duration}</span>
            </span>
            <span className="flex items-center space-x-1">
              <MapPin size={14} />
              <span>{pkg.destination || pkg.country}</span>
            </span>
          </div>

          {/* Highlights */}
          <ul className="text-sm text-gray-600 font-inter space-y-1 mb-4">
            {pkg.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="flex items-start">
                <span className="text-emerald-green mr-2 mt-0.5 flex-shrink-0">✓</span>
                <span className="line-clamp-1">{h}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex items-center text-deep-saffron font-montserrat font-bold text-sm group-hover:translate-x-1 transition-transform">
            View Details →
          </div>
        </div>
      </Link>
    </motion.div>
  );
});
