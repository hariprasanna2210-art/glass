import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: RevealProps) {
  const initialState =
    direction === 'left'
      ? { opacity: 0, x: -24 }
      : direction === 'right'
        ? { opacity: 0, x: 24 }
        : direction === 'scale'
          ? { opacity: 0, scale: 0.96, y: 16 }
          : { opacity: 0, y: 26 };

  return (
    <motion.div
      initial={initialState}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.62, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GlowingDivider() {
  return <div aria-hidden="true" className="w-full h-px optical-rule opacity-80" />;
}
