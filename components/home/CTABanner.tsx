'use client';

import React from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { MessageCircle, Phone } from 'lucide-react';
import { generateWhatsAppURL, WHATSAPP_MESSAGES } from '@/lib/utils/whatsapp';

export function CTABanner() {
  const whatsappURL = generateWhatsAppURL('+919999885087', WHATSAPP_MESSAGES.general);

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-deep-saffron via-deep-saffron to-golden-yellow relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white/10 rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/90 font-inter text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Get in touch with our travel experts and let us plan your perfect trip.
            No hidden charges — just honest, personalized service.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-white text-deep-saffron hover:bg-cream-white px-8 py-4 rounded-md font-montserrat font-bold text-base transition-all duration-300 hover:shadow-xl min-h-[48px]"
            >
              <MessageCircle size={20} />
              <span>WhatsApp Us</span>
            </a>
            <a
              href="tel:+919999885087"
              className="flex items-center space-x-2 bg-transparent border-2 border-white text-white hover:bg-white hover:text-deep-saffron px-8 py-4 rounded-md font-montserrat font-bold text-base transition-all duration-300 min-h-[48px]"
            >
              <Phone size={20} />
              <span>Call +91 99998 85087</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
