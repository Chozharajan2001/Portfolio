import React from 'react';
import { motion } from 'framer-motion';

interface KineticHeadingProps {
  text: string;
  className?: string;
  accentWord?: string;
  as?: 'h1' | 'h2' | 'h3';
  delayOffset?: number;
}

/**
 * Staggered word-by-word kinetic reveal for vivid editorial typography.
 */
export const KineticHeading: React.FC<KineticHeadingProps> = ({
  text,
  className = '',
  accentWord,
  as = 'h2',
  delayOffset = 0,
}) => {
  const words = text.split(' ');
  const Tag = motion[as];

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
    >
      {words.map((word, idx) => {
        const isAccent = accentWord && word.toLowerCase().includes(accentWord.toLowerCase());
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] mr-[0.26em] last:mr-0 align-bottom"
          >
            <motion.span
              variants={{
                hidden: { y: '108%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: {
                    duration: 0.55,
                    delay: delayOffset + idx * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              className={`inline-block ${isAccent ? 'text-aurora' : ''}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
};
