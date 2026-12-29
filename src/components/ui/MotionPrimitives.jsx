import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useId } from 'react';

export const LeafAccent = ({ className = '', flip = false }) => {
  const uid = useId().replace(/:/g, '');
  const gradA = `leafGradA-${uid}`;
  const gradB = `leafGradB-${uid}`;
  return (
    <svg
      viewBox="0 0 64 28"
      fill="none"
      className={`${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <path d="M4 22C14 14 28 8 56 6C42 18 24 26 4 22Z" fill={`url(#${gradA})`} />
      <path
        d="M18 16C28 12 42 8 58 6"
        stroke="#365314"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path d="M2 18C8 10 18 5 30 4C22 12 12 18 2 18Z" fill={`url(#${gradB})`} opacity="0.88" />
      <defs>
        <linearGradient id={gradA} x1="4" y1="22" x2="56" y2="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4D8C22" />
          <stop offset="1" stopColor="#84CC16" />
        </linearGradient>
        <linearGradient id={gradB} x1="2" y1="18" x2="30" y2="4" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3F7D20" />
          <stop offset="1" stopColor="#65A30D" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const SectionHeading = ({ prefix, highlight, suffix, subtitle, light = false, center = true }) => (
  <motion.div
    initial={{ opacity: 0, y: 26 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className={`mb-7 sm:mb-10 px-1 ${center ? 'text-center' : 'text-left'}`}
  >
    <div className={`inline-flex items-center gap-2 sm:gap-3 md:gap-4 max-w-full ${center ? 'justify-center' : ''}`}>
      <LeafAccent className="w-5 sm:w-8 md:w-10 h-3 sm:h-4 shrink-0" />
      <h2
        className={`font-serif-display text-[1.85rem] sm:text-4xl md:text-[2.75rem] font-bold tracking-tight leading-tight ${
          light ? 'text-white' : 'text-[#1A1412]'
        }`}
      >
        {prefix}{' '}
        <span className="italic font-semibold text-[#C4161C] relative">
          {highlight}
        </span>{' '}
        {suffix}
      </h2>
      <LeafAccent className="w-5 sm:w-8 md:w-10 h-3 sm:h-4 shrink-0" flip />
    </div>
    {subtitle && (
      <p
        className={`mt-3 max-w-2xl text-sm sm:text-base leading-relaxed ${
          center ? 'mx-auto' : ''
        } ${light ? 'text-stone-300' : 'text-[#665B53]'}`}
      >
        {subtitle}
      </p>
    )}
  </motion.div>
);

export const Reveal = ({ children, delay = 0, y = 24, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const ParallaxWrap = ({ children, offset = 40, className = '' }) => {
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

export const BrushUnderline = ({ className = '' }) => (
  <svg
    viewBox="0 0 320 22"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <motion.path
      d="M4 16C74 4 198 3 316 14"
      stroke="url(#brushGrad)"
      strokeWidth="3.5"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.05, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
    />
    <defs>
      <linearGradient id="brushGrad" x1="4" y1="16" x2="316" y2="14" gradientUnits="userSpaceOnUse">
        <stop stopColor="#DC2626" />
        <stop offset="0.7" stopColor="#B91C1C" />
        <stop offset="1" stopColor="#B91C1C" stopOpacity="0.15" />
      </linearGradient>
    </defs>
  </svg>
);

export const SpiceFlames = ({ level = 'Medium' }) => {
  const count = level === 'Mild' ? 1 : level === 'Medium' ? 2 : level === 'Spicy' ? 3 : 4;
  return (
    <span className="inline-flex items-center gap-0.5" title={`Spice level: ${level}`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`text-[11px] leading-none ${
            i < count ? 'opacity-100' : 'opacity-20 grayscale'
          }`}
          aria-hidden="true"
        >
          🌶️
        </span>
      ))}
    </span>
  );
};

export const DietaryDot = ({ isVeg }) => (
  <span
    className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-2 ${
      isVeg ? 'border-[#3F7D20]' : 'border-[#B91C1C]'
    }`}
    title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
  >
    <span
      className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-[#3F7D20]' : 'bg-[#B91C1C]'}`}
    />
  </span>
);
