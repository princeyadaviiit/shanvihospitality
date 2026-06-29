import type { Metadata } from 'next';
import { loadContactInfo, loadSEOMetadata } from '@/lib/data/loadContent';
import { ContactForm } from '@/components/contact/ContactForm';
import { SlideIn } from '@/components/animations/SlideIn';
import { FadeIn } from '@/components/animations/FadeIn';
import { Phone, Mail, MapPin, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { generateWhatsAppURL, WHATSAPP_MESSAGES } from '@/lib/utils/whatsapp';

export async function generateMetadata(): Promise<Metadata> {
  const seo = loadSEOMetadata('contact');
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
  };
}

export default function ContactPage() {
  const contactInfo = loadContactInfo();
  const contact = contactInfo.contact;
  const whatsappURL = generateWhatsAppURL(contact.whatsapp, WHATSAPP_MESSAGES.general);

  return (
    <div className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="bg-royal-navy py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SlideIn direction="up">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-white mb-4">
              Contact Us
            </h1>
            <p className="text-white/70 font-inter text-lg max-w-2xl mx-auto">
              Let&apos;s plan your perfect trip. Reach out via phone, WhatsApp, or fill out the form below.
            </p>
          </SlideIn>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <FadeIn>
                <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                  <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-6">
                    Send Us a Message
                  </h2>
                  <ContactForm />
                </div>
              </FadeIn>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <SlideIn direction="right">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-playfair font-bold text-royal-navy mb-5">
                    Get in Touch
                  </h2>

                  <div className="space-y-4">
                    <a
                      href={`tel:${contact.primary_phone.replace(/\s/g, '')}`}
                      className="flex items-center space-x-3 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-deep-saffron/10 flex items-center justify-center group-hover:bg-deep-saffron transition-colors">
                        <Phone size={18} className="text-deep-saffron group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-inter">Primary Phone</p>
                        <p className="text-royal-navy font-inter font-semibold">{contact.primary_phone}</p>
                      </div>
                    </a>

                    <a
                      href={`tel:${contact.secondary_phone.replace(/\s/g, '')}`}
                      className="flex items-center space-x-3 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-deep-saffron/10 flex items-center justify-center group-hover:bg-deep-saffron transition-colors">
                        <Phone size={18} className="text-deep-saffron group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-inter">Secondary Phone</p>
                        <p className="text-royal-navy font-inter font-semibold">{contact.secondary_phone}</p>
                      </div>
                    </a>

                    <a
                      href={whatsappURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-emerald-green/10 flex items-center justify-center group-hover:bg-emerald-green transition-colors">
                        <MessageCircle size={18} className="text-emerald-green group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-inter">WhatsApp</p>
                        <p className="text-royal-navy font-inter font-semibold">{contact.whatsapp}</p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${contact.email}`}
                      className="flex items-center space-x-3 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-deep-saffron/10 flex items-center justify-center group-hover:bg-deep-saffron transition-colors">
                        <Mail size={18} className="text-deep-saffron group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-inter">Email</p>
                        <p className="text-royal-navy font-inter font-semibold">{contact.email}</p>
                      </div>
                    </a>

                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-deep-saffron/10 flex items-center justify-center flex-shrink-0">
                        <MapPin size={18} className="text-deep-saffron" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-inter">Office</p>
                        <p className="text-royal-navy font-inter font-semibold">
                          {contact.office.full_address}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SlideIn>

              <SlideIn direction="right" delay={0.1}>
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-playfair font-bold text-royal-navy mb-3 flex items-center space-x-2">
                    <Clock size={18} className="text-deep-saffron" />
                    <span>Business Hours</span>
                  </h3>
                  <div className="space-y-2 text-sm font-inter">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Weekdays</span>
                      <span className="text-royal-navy font-semibold">{contact.business_hours.weekdays}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Saturday</span>
                      <span className="text-royal-navy font-semibold">{contact.business_hours.saturday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Sunday</span>
                      <span className="text-royal-navy font-semibold">{contact.business_hours.sunday}</span>
                    </div>
                    <p className="text-xs text-emerald-green mt-2">
                      {contact.business_hours.note}
                    </p>
                  </div>
                </div>
              </SlideIn>
            </div>
          </div>

          {/* Google Maps */}
          <FadeIn delay={0.2}>
            <div className="mt-12">
              <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
                Find Us
              </h2>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.4960879468256!2d77.32!3d28.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSector%2018%2C%20Noida!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Shanvi Hospitality Office Location - Sector 18, Noida"
                  className="w-full"
                />
              </div>
              <a
                href="https://www.google.com/maps/search/Sector+18+Noida+Uttar+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1 text-deep-saffron hover:text-deep-saffron/80 font-inter text-sm mt-3 transition-colors"
              >
                <ExternalLink size={14} />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
