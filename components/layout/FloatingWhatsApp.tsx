'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { generateWhatsAppURL, WHATSAPP_MESSAGES } from '@/lib/utils/whatsapp';

export function FloatingWhatsApp() {
  const whatsappURL = generateWhatsAppURL('+919999885087', WHATSAPP_MESSAGES.general);

  return (
    <motion.a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 bg-emerald-green text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
    >
      <MessageCircle size={28} />
    </motion.a>
  );
}
