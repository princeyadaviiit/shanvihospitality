import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Globe, Clock } from 'lucide-react';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/packages', label: 'Tour Packages' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/services', label: 'Services' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
];

const popularPackages = [
  { href: '/packages/haridwar-corbett-nainital-tour-package-6days-5nights', label: 'Uttarakhand Tour' },
  { href: '/packages/chardham-yatra-tour-package', label: 'Chardham Yatra' },
  { href: '/packages/golden-triangle-tour-delhi-agra-jaipur', label: 'Golden Triangle' },
  { href: '/packages/phuket-pattaya-bangkok-7-days', label: 'Thailand Tour' },
  { href: '/packages/vietnam-discovery-tour-package', label: 'Vietnam Tour' },
  { href: '/packages/nepal-tour-package', label: 'Nepal Tour' },
];

export function Footer() {
  return (
    <footer role="contentinfo" className="bg-royal-navy text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-playfair font-bold text-white">
                Shanvi
              </span>
              <span className="ml-2 text-sm font-inter text-deep-saffron">
                Hospitality
              </span>
            </Link>
            <p className="text-white/70 font-inter text-sm leading-relaxed mb-4">
              Your trusted travel partner for domestic and international tour packages.
              Experience excellence, reliability, and transparency in every journey.
            </p>
            <div className="flex items-start space-x-2 text-white/60 text-sm">
              <MapPin size={16} className="flex-shrink-0 mt-0.5" />
              <span>Sector 18, Noida, Uttar Pradesh, India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-playfair font-bold mb-4 text-golden-yellow">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white font-inter text-sm transition-colors duration-200 hover:pl-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Packages */}
          <div>
            <h3 className="text-lg font-playfair font-bold mb-4 text-golden-yellow">
              Popular Packages
            </h3>
            <ul className="space-y-2">
              {popularPackages.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white font-inter text-sm transition-colors duration-200 hover:pl-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-playfair font-bold mb-4 text-golden-yellow">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+919999885087"
                  className="flex items-center space-x-2 text-white/70 hover:text-white font-inter text-sm transition-colors"
                >
                  <Phone size={16} className="flex-shrink-0" />
                  <span>+91 9999885087</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919355141058"
                  className="flex items-center space-x-2 text-white/70 hover:text-white font-inter text-sm transition-colors"
                >
                  <Phone size={16} className="flex-shrink-0" />
                  <span>+91 9355141058</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:enquiry@shanvihospitality.in"
                  className="flex items-center space-x-2 text-white/70 hover:text-white font-inter text-sm transition-colors"
                >
                  <Mail size={16} className="flex-shrink-0" />
                  <span>enquiry@shanvihospitality.in</span>
                </a>
              </li>
              <li>
                <a
                  href="https://shanvihospitality.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-white/70 hover:text-white font-inter text-sm transition-colors"
                >
                  <Globe size={16} className="flex-shrink-0" />
                  <span>shanvihospitality.in</span>
                </a>
              </li>
              <li className="flex items-start space-x-2 text-white/60 text-sm pt-2">
                <Clock size={16} className="flex-shrink-0 mt-0.5" />
                <div>
                  <p>Mon–Fri: 9:00 AM – 7:00 PM</p>
                  <p>Sat: 10:00 AM – 5:00 PM</p>
                  <p>Sun: WhatsApp Support</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50 font-inter">
          <p>
            © {new Date().getFullYear()} Shanvi Hospitality. All rights reserved.
          </p>
          <p>GST: 09AEKFS1932F1ZX</p>
        </div>
      </div>
    </footer>
  );
}
