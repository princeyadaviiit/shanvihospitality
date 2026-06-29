import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { loadAllPackages } from '@/lib/data/loadContent';
import { PackageDetailClient } from './PackageDetailClient';
import { getPackageImage } from '@/lib/utils/images';
import { Clock, MapPin } from 'lucide-react';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const packages = loadAllPackages();
  return packages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const packages = loadAllPackages();
  const pkg = packages.find((p) => p.slug === params.slug);

  if (!pkg) {
    return { title: 'Package Not Found' };
  }

  return {
    title: `${pkg.title} | Shanvi Hospitality`,
    description: pkg.description || pkg.highlights.join(', '),
    keywords: [...pkg.category, pkg.destination || pkg.country || ''].filter(Boolean).join(', '),
  };
}

export default function PackageDetailPage({ params }: PageProps) {
  const packages = loadAllPackages();
  const pkg = packages.find((p) => p.slug === params.slug);

  if (!pkg) {
    notFound();
  }

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={getPackageImage(pkg.destination || pkg.country || '')}
          alt={pkg.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-4">
              {pkg.category.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 bg-deep-saffron text-white text-xs font-montserrat font-bold rounded-full"
                >
                  {cat}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white mb-4">
              {pkg.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/80 font-inter">
              <span className="flex items-center space-x-2">
                <Clock size={18} />
                <span>{pkg.duration}</span>
              </span>
              <span className="flex items-center space-x-2">
                <MapPin size={18} />
                <span>{pkg.destination || pkg.country}</span>
              </span>
              {pkg.price_from && (
                <span className="bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-white font-montserrat font-bold">
                  From {pkg.price_from}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Package Content - delegated to client component for interactivity */}
      <PackageDetailClient pkg={pkg} allPackages={packages} />
    </div>
  );
}
