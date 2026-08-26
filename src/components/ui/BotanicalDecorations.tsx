import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface FloatingPetalProps {
  className?: string;
  delay?: number;
  duration?: number;
}

export const FloatingPetal: React.FC<FloatingPetalProps> = ({
  className = "w-6 h-6",
  delay = 0,
  duration = 6,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={`pointer-events-none opacity-30 ${className}`}>
        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
          <path
            d="M12 2C8 6 4 12 6 18C8 22 16 22 18 18C20 12 16 6 12 2Z"
            fill="#FFD4D4"
            stroke="#AACB73"
            strokeWidth="0.75"
          />
        </svg>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ y: 0, rotate: 0 }}
      animate={{
        y: [-6, 6, -6],
        rotate: [-8, 8, -8],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className={`pointer-events-none opacity-40 select-none ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <path
          d="M12 2C8 6 4 12 6 18C8 22 16 22 18 18C20 12 16 6 12 2Z"
          fill="#FFD4D4"
          stroke="#AACB73"
          strokeWidth="0.75"
        />
      </svg>
    </motion.div>
  );
};

export const FadeInView: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = "" }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
