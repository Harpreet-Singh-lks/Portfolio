'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  /** Element to render. Use "li" when the item sits directly inside a list. */
  as?: 'div' | 'li';
}

// Fades and lifts its children into view the first time they enter the viewport.
// Items already on screen at load (like the hero) animate immediately. Honors the
// user's reduced-motion setting through <MotionProvider />.
export const ScrollFadeIn = ({ children, delay = 0, className = '', as = 'div' }: Props) => {
  const Tag = as === 'li' ? motion.li : motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </Tag>
  );
};
