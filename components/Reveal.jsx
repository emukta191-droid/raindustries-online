'use client';

import { motion } from 'framer-motion';

export const ease = [0.22, 1, 0.36, 1];

/** Fades + lifts its children into view once, when scrolled to. */
export default function Reveal({ children, delay = 0, y = 28, x = 0, className = '', as = 'div' }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, ease, delay }}
    >
      {children}
    </Tag>
  );
}

export function SectionLabel({ children, light = false }) {
  return (
    <span
      className={
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ' +
        (light ? 'bg-white/10 text-white ring-1 ring-white/20' : 'bg-white text-berry ring-1 ring-berry/15')
      }
    >
      <span className={'h-1.5 w-1.5 rounded-full ' + (light ? 'bg-sun' : 'bg-berry')} />
      {children}
    </span>
  );
}
