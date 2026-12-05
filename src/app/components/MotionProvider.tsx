'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';

// With reducedMotion="user", visitors who prefer reduced motion get a plain fade
// with no sliding; everyone else gets the full fade-and-rise.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
