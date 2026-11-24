'use client';

import { motion } from 'framer-motion';
import { waLink } from '@/lib/site';
import { WhatsAppIcon } from './Icons';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={waLink('Hello R A Industries, I have a question about your products.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.6, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-xl shadow-[#1fa855]/40"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#1fa855]/40 [animation-duration:2.5s]" />
      <WhatsAppIcon width={28} height={28} className="relative" />
    </motion.a>
  );
}
