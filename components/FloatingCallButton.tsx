'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { Phone, MessageCircle } from 'lucide-react';
import { useCms, formatPhoneHref, formatWhatsAppHref } from '@/cms/CmsContext';

/**
 * Floating WhatsApp (all viewports) + "Bel direct" (mobile) action buttons (bottom-right).
 */
export function FloatingCallButton() {
  const pathname = usePathname();
  const { settings, locale } = useCms();

  if (pathname?.startsWith('/admin') || !settings.phoneDisplay) {
    return null;
  }

  const waMessage =
    locale === 'en'
      ? 'Hello Atlas Holland B.V., I have a question about traffic management or cleaning services.'
      : 'Hallo Atlas Holland B.V., ik heb een vraag over verkeersregelaars, verkeersmaatregelen of schoonmaak.';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5"
    >
      <motion.a
        href={formatWhatsAppHref(settings.phoneDisplay, waMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${settings.phoneDisplay}`}
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.16 }}
        className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm px-4 py-3 rounded-full shadow-lg hover:shadow-xl border border-white/20"
      >
        <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
        <span>WhatsApp</span>
      </motion.a>

      <motion.a
        href={formatPhoneHref(settings.phoneDisplay)}
        aria-label={`${locale === 'en' ? 'Call now 24/7' : 'Bel direct 24/7'}: ${settings.phoneDisplay}`}
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.16 }}
        className="md:hidden inline-flex items-center gap-2 bg-atlas-orange hover:bg-atlas-orange-dark text-white font-bold text-sm px-4 py-3 rounded-full shadow-lg hover:shadow-xl border border-white/20"
      >
        <Phone className="w-4 h-4 shrink-0" strokeWidth={2} />
        <span>{settings.mobileCallLabel || (locale === 'en' ? 'Call now' : 'Bel direct')}</span>
      </motion.a>
    </motion.div>
  );
}
