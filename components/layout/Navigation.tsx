'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { generateWhatsAppURL, WHATSAPP_MESSAGES } from '@/lib/utils/whatsapp';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/packages', label: 'Packages' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/services', label: 'Services' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const whatsappURL = generateWhatsAppURL('+919999885087', WHATSAPP_MESSAGES.general);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-white shadow-md'
          : 'bg-white shadow-md'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center group"
          >
            <Image
              src="/images/logo.png"
              alt="Shanvi Hospitality"
              width={160}
              height={56}
              className="h-10 md:h-12 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 lg:px-4 py-2 text-sm font-inter font-semibold rounded-md transition-all duration-200 ${
                  pathname === link.href
                    ? 'text-deep-saffron bg-royal-navy/5'
                    : 'text-royal-navy hover:text-deep-saffron hover:bg-royal-navy/5'
                }`}
                aria-current={pathname === link.href ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href="tel:+919999885087"
              className="flex items-center space-x-1 text-royal-navy hover:text-deep-saffron text-sm font-inter transition-colors font-semibold"
            >
              <Phone size={16} />
              <span className="hidden lg:inline">+91 99998 85087</span>
            </a>
            <a
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-emerald-green hover:bg-emerald-green/90 text-white px-4 py-2 rounded-md font-montserrat font-bold text-sm transition-all duration-200 hover:shadow-lg min-h-[44px]"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-royal-navy p-2 min-h-[44px] min-w-[44px] flex items-center justify-center hover:bg-royal-navy/5 rounded-md"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden bg-white"
            >
              <div className="py-4 space-y-1 border-t border-gray-100">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-4 py-3 text-base font-inter font-semibold rounded-md transition-colors min-h-[44px] ${
                      pathname === link.href
                        ? 'text-deep-saffron bg-royal-navy/5'
                        : 'text-royal-navy hover:text-deep-saffron hover:bg-royal-navy/5'
                    }`}
                    aria-current={pathname === link.href ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="pt-4 border-t border-gray-100 space-y-3 px-4">
                  <a
                    href="tel:+919999885087"
                    className="flex items-center space-x-3 text-royal-navy font-inter font-semibold py-2 min-h-[44px]"
                  >
                    <Phone size={18} />
                    <span>+91 99998 85087</span>
                  </a>
                  <a
                    href={whatsappURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-emerald-green text-white px-4 py-3 rounded-md font-montserrat font-bold text-sm min-h-[44px]"
                  >
                    <MessageCircle size={18} />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
