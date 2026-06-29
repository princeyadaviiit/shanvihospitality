import type { Metadata } from 'next';
import { loadCompanyInfo, loadSEOMetadata } from '@/lib/data/loadContent';
import { SlideIn } from '@/components/animations/SlideIn';
import { FadeIn } from '@/components/animations/FadeIn';
import { StaggerChildren, StaggerItem } from '@/components/animations/StaggerChildren';
import { Award, Users, Heart, Shield, Clock, Sparkles, MapPin, Calendar, Building2 } from 'lucide-react';

const usps = [
  { icon: Award, title: 'Complete Travel Services', desc: 'Hotel bookings, transportation, tour management, sightseeing — all under one roof.' },
  { icon: Users, title: 'Experienced Planners', desc: 'Our travel planners have years of hands-on experience in India and abroad.' },
  { icon: Heart, title: 'Personalized Packages', desc: 'Every package is tailored to your preferences, interests, and budget.' },
  { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock support, tailored suggestions, and responsive communication.' },
  { icon: Shield, title: 'Transparent Pricing', desc: 'No hidden fees. Only honest deals with clear, upfront pricing.' },
  { icon: Sparkles, title: 'Strong Network', desc: 'Premium connections with hotels, transport operators, and destination experts.' },
];

export async function generateMetadata(): Promise<Metadata> {
  const seo = loadSEOMetadata('about');
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default function AboutPage() {
  const companyInfo = loadCompanyInfo();
  const company = companyInfo.company;

  return (
    <div className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="bg-royal-navy py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="up" className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white mb-6">
              About Shanvi Hospitality
            </h1>
            <p className="text-white/80 font-inter text-lg leading-relaxed">
              A trusted Destination Management Company based in Noida, India.
              We are a popular choice among both domestic and foreign travelers,
              offering complete travel solutions tailored to every budget and interest.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <FadeIn>
              <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
                <Calendar size={32} className="text-deep-saffron mx-auto mb-3" />
                <p className="text-sm text-gray-500 font-inter">Established</p>
                <p className="text-2xl font-playfair font-bold text-royal-navy">{company.established}</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
                <Building2 size={32} className="text-deep-saffron mx-auto mb-3" />
                <p className="text-sm text-gray-500 font-inter">GST Registered</p>
                <p className="text-lg font-montserrat font-bold text-royal-navy">{company.gst_number}</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
                <MapPin size={32} className="text-deep-saffron mx-auto mb-3" />
                <p className="text-sm text-gray-500 font-inter">Office</p>
                <p className="text-lg font-inter font-semibold text-royal-navy">
                  {company.address.area}, {company.address.city}
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <SlideIn direction="left">
              <div>
                <h2 className="text-2xl md:text-3xl font-playfair font-bold text-royal-navy mb-4">
                  Our Mission
                </h2>
                <p className="text-gray-700 font-inter leading-relaxed mb-6">
                  To make every journey — whether a leisure getaway or a corporate retreat — enjoyable,
                  meaningful, and cost-effective for every traveler we serve.
                </p>

                <h2 className="text-2xl md:text-3xl font-playfair font-bold text-royal-navy mb-4">
                  What Makes Us Different
                </h2>
                <p className="text-gray-700 font-inter leading-relaxed">
                  We are more than a booking platform. We are your travel companions — operators who
                  live in India and understand every detail of the destinations we send you to. From
                  the first inquiry call to the last drop, the Shanvi Hospitality team is by your side.
                </p>
              </div>
            </SlideIn>

            <SlideIn direction="right">
              <div>
                <h2 className="text-2xl md:text-3xl font-playfair font-bold text-royal-navy mb-4">
                  Our Reach
                </h2>
                <div className="space-y-4">
                  <div className="bg-cream-white rounded-lg p-4">
                    <h3 className="font-montserrat font-bold text-royal-navy mb-2">🇮🇳 India</h3>
                    <p className="text-gray-600 font-inter text-sm">
                      Delhi/NCR, Uttarakhand, Madhya Pradesh, Gujarat, Rajasthan, Himachal Pradesh, Kerala, and more
                    </p>
                  </div>
                  <div className="bg-cream-white rounded-lg p-4">
                    <h3 className="font-montserrat font-bold text-royal-navy mb-2">🌏 International</h3>
                    <p className="text-gray-600 font-inter text-sm">
                      Thailand, Vietnam, Nepal, and other popular global destinations
                    </p>
                  </div>
                  <div className="bg-cream-white rounded-lg p-4">
                    <h3 className="font-montserrat font-bold text-royal-navy mb-2">🏢 Corporate</h3>
                    <p className="text-gray-600 font-inter text-sm">
                      Conferences, incentive travel, training programs, education groups
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs text-gray-400 font-inter uppercase tracking-wide mb-2">Markets Served</p>
                  <div className="flex flex-wrap gap-2">
                    {company.markets_served.map((market) => (
                      <span key={market} className="px-3 py-1 bg-royal-navy/5 text-royal-navy text-sm font-inter rounded-full">
                        {market}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="up" className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-royal-navy">
              Why Choose Us
            </h2>
          </SlideIn>

          <StaggerChildren staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {usps.map((usp, index) => {
              const IconComponent = usp.icon;
              return (
                <StaggerItem key={index}>
                  <div className="bg-cream-white rounded-lg p-6 hover:shadow-md transition-shadow duration-300 group">
                    <IconComponent size={28} className="text-deep-saffron mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="text-lg font-playfair font-bold text-royal-navy mb-2">{usp.title}</h3>
                    <p className="text-gray-600 font-inter text-sm">{usp.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>
    </div>
  );
}
