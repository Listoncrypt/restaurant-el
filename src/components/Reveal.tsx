import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

export const RESTAURANT_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  yOffset = 14,
  className = '',
  ...rest
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.3,
        delay,
        ease: RESTAURANT_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
