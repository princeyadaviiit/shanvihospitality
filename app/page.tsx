import { HeroSlider } from '@/components/home/HeroSlider';
import { StatsBar } from '@/components/home/StatsBar';
import { PopularDestinations } from '@/components/home/PopularDestinations';
import { FeaturedPackages } from '@/components/home/FeaturedPackages';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { ServicesOverview } from '@/components/home/ServicesOverview';
import { TestimonialsCarousel } from '@/components/home/TestimonialsCarousel';
import { CTABanner } from '@/components/home/CTABanner';
import {
  loadAllPackages,
  loadDomesticDestinations,
  loadInternationalDestinations,
  loadServices,
  loadTestimonials,
} from '@/lib/data/loadContent';
import { heroImages } from '@/lib/utils/images';

export default function Home() {
  const packages = loadAllPackages();
  const domesticDestinations = loadDomesticDestinations();
  const internationalDestinations = loadInternationalDestinations();
  const services = loadServices();
  const testimonials = loadTestimonials();

  // Flatten destinations for PopularDestinations component
  const flatDestinations = [
    ...domesticDestinations.flatMap((group) =>
      group.cities.map((city) => ({
        name: city.name,
        state: group.state,
        type: city.type,
        highlights: city.highlights,
      }))
    ),
    ...internationalDestinations.flatMap((group) =>
      group.cities.slice(0, 2).map((city) => ({
        name: city.name,
        country: group.country,
        type: city.type,
        highlights: city.highlights,
      }))
    ),
  ];

  return (
    <>
      <HeroSlider slides={heroImages} />
      <StatsBar />
      <PopularDestinations destinations={flatDestinations} />
      <FeaturedPackages packages={packages} />
      <WhyChooseUs />
      <ServicesOverview services={services} />
      <TestimonialsCarousel testimonials={testimonials} />
      <CTABanner />
    </>
  );
}
