'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { validateContactForm } from '@/lib/utils/validation';
import type { ContactFormData } from '@/types/contact';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    destination: '',
    travel_dates: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', destination: '', travel_dates: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const inputClass = (field: keyof ContactFormData) =>
    `w-full px-4 py-3 border rounded-md font-inter text-sm bg-white text-royal-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-deep-saffron focus:border-transparent transition-all min-h-[48px] ${
      errors[field] ? 'border-red-400' : 'border-gray-200'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor="contact-name" className="block text-sm font-inter font-semibold text-royal-navy mb-1">
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClass('name')}
            aria-required="true"
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-red-500 text-xs mt-1 font-inter">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className="block text-sm font-inter font-semibold text-royal-navy mb-1">
            Email <span className="text-red-400">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={inputClass('email')}
            aria-required="true"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-red-500 text-xs mt-1 font-inter">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-inter font-semibold text-royal-navy mb-1">
            Phone <span className="text-red-400">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            className={inputClass('phone')}
            aria-required="true"
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="text-red-500 text-xs mt-1 font-inter">{errors.phone}</p>
          )}
        </div>

        {/* Destination */}
        <div>
          <label htmlFor="contact-destination" className="block text-sm font-inter font-semibold text-royal-navy mb-1">
            Destination <span className="text-red-400">*</span>
          </label>
          <input
            id="contact-destination"
            name="destination"
            type="text"
            value={formData.destination}
            onChange={handleChange}
            placeholder="Where do you want to go?"
            className={inputClass('destination')}
            aria-required="true"
            aria-invalid={errors.destination ? 'true' : 'false'}
            aria-describedby={errors.destination ? 'destination-error' : undefined}
          />
          {errors.destination && (
            <p id="destination-error" className="text-red-500 text-xs mt-1 font-inter">{errors.destination}</p>
          )}
        </div>
      </div>

      {/* Travel Dates */}
      <div>
        <label htmlFor="contact-dates" className="block text-sm font-inter font-semibold text-royal-navy mb-1">
          Travel Dates
        </label>
        <input
          id="contact-dates"
          name="travel_dates"
          type="text"
          value={formData.travel_dates}
          onChange={handleChange}
          placeholder="Preferred dates or month"
          className={inputClass('travel_dates')}
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-inter font-semibold text-royal-navy mb-1">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your travel plans..."
          rows={4}
          className="w-full px-4 py-3 border border-gray-200 rounded-md font-inter text-sm bg-white text-royal-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-deep-saffron focus:border-transparent transition-all resize-none"
        />
      </div>

      {/* Status Messages */}
      {status === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center space-x-2 bg-emerald-green/10 border border-emerald-green/30 text-emerald-green p-4 rounded-md"
        >
          <CheckCircle size={20} />
          <span className="font-inter text-sm">Thank you! We&apos;ll get back to you soon.</span>
        </motion.div>
      )}

      {status === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-600 p-4 rounded-md"
        >
          <AlertCircle size={20} />
          <span className="font-inter text-sm">
            Failed to send message. Please try WhatsApp or call us directly.
          </span>
        </motion.div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center space-x-2 bg-deep-saffron hover:bg-deep-saffron/90 text-white px-6 py-4 rounded-md font-montserrat font-bold text-base transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed min-h-[48px]"
        aria-busy={status === 'loading'}
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send size={20} />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
