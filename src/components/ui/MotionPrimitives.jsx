import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Restrained hairline botanical divider (replaces loud decorative SVG leaves).
 */
export const LeafAccent = ({ className = '' }) => (
  <span
    aria-hidden="true"
    className={`inline-block h-px w-8 bg-[#B58E46]/70 align-middle shrink-0 ${className}`}
  />
);

/**
 * Art-directed editorial section heading with tracked eyebrow,
 * generous Cormorant Garamond typography, and clean alignment.
 */
export const SectionHeading = ({
  eyebrow,
  prefix,
  highlight,
  suffix,
  subtitle,
  light = false,
  center = true,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
    className={`mb-12 sm:mb-14 ${center ? 'text-center' : 'text-left'} ${className}`}
  >
    {eyebrow && (
      <div
        className={`inline-flex items-center gap-3 mb-3 ${center ? 'justify-center' : ''}`}
      >
        {center && <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />}
        <span
          className={`text-[11px] font-medium uppercase tracking-[0.26em] ${
            light ? 'text-[#D6B87A]' : 'text-[#8A6A2E]'
          }`}
        >
          {eyebrow}
        </span>
        <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />
      </div>
    )}
    <h2
      className={`font-serif-display text-4xl sm:text-5xl md:text-[3.35rem] font-medium tracking-[-0.015em] leading-[1.04] ${
        light ? 'text-[#F6F1E9]' : 'text-[#18120F]'
      }`}
    >
      {prefix}{' '}
      {highlight && (
        <span
          className={`italic font-normal ${light ? 'text-[#D6B87A]' : 'text-[#8C1D22]'}`}
        >
          {highlight}
        </span>
      )}
      {suffix ? ` ${suffix}` : ''}
    </h2>
    {subtitle && (
      <p
        className={`mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed ${
          center ? 'mx-auto' : ''
        } ${light ? 'text-stone-300/85' : 'text-[#5A4E44]'}`}
      >
        {subtitle}
      </p>
    )}
  </motion.div>
);

export const Reveal = ({ children, delay = 0, y = 20, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.68, delay, ease: EASE_EDITORIAL }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Editorial masked image reveal (subtle clip-path wipe + gentle settle).
 */
export const MaskedImageReveal = ({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}) => {
  const initialClip =
    direction === 'left'
      ? 'inset(0% 0% 0% 10%)'
      : direction === 'right'
      ? 'inset(0% 10% 0% 0%)'
      : 'inset(10% 0% 0% 0%)';
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: initialClip, scale: 1.03 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ParallaxWrap = ({ children, offset = 32, className = '' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};

/**
 * Refined typographic spice indicator (small filled pips instead of cartoon emojis).
 */
export const SpiceFlames = ({ level = 'Medium', showLabel = false }) => {
  const count =
    level === 'Mild' ? 1 : level === 'Medium' ? 2 : level === 'Spicy' ? 3 : 4;
  return (
    <span
      className="inline-flex items-center gap-1.5"
      title={`Spice level: ${level}`}
    >
      <span className="inline-flex items-center gap-[3px]" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-[6px] h-[6px] rounded-full transition-colors ${
              i < Math.min(count, 3) ? 'bg-[#8C1D22]' : 'bg-[#18120F]/15'
            }`}
          />
        ))}
      </span>
      {showLabel && (
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#75685D]">
          {level}
        </span>
      )}
    </span>
  );
};

export const DietaryDot = ({ isVeg }) => (
  <span
    className={`inline-flex items-center justify-center w-3.5 h-3.5 border shrink-0 ${
      isVeg ? 'border-[#3E6B24]' : 'border-[#8C1D22]'
    }`}
    title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
  >
    <span
      className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-[#3E6B24]' : 'bg-[#8C1D22]'}`}
    />
  </span>
);
