import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Disabled full-screen splash so the hero renders immediately for optimal LCP / Core Web Vitals.
 */
export function BrandLoader() {
  return null;
}

/**
 * Crisp SVG stroke-drawn confirmation checkmark.
 */
export function AnimatedCheckmark({ size = 72 }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
        <motion.circle
          cx="32"
          cy="32"
          r="28"
          fill="#3E6B24"
          fillOpacity="0.08"
          stroke="#3E6B24"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M21 33 L28.5 40.5 L44 25"
          stroke="#3E6B24"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.36, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * Rolling numeric stepper display for cart & modal quantity controls.
 */
export function AnimatedQty({ value }) {
  return (
    <span className="relative inline-flex items-center justify-center w-6 h-5 overflow-hidden font-medium text-sm tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="absolute"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Minimal hairline spinner for inline loading states.
 */
export function PlateSpinner({ label = 'Preparing...' }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#8C1D22]">
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        className="w-3.5 h-3.5 rounded-full border border-[#8C1D22]/25 border-t-[#8C1D22]"
      />
      <span>{label}</span>
    </span>
  );
}

/**
 * Quiet top brass progress line on route transition (editorial, subtle, zero gimmick).
 */
export function PageCurtain({ triggerKey }) {
  const [active, setActive] = useState(false);
  const [isFirst, setIsFirst] = useState(true);

  useEffect(() => {
    if (isFirst) {
      setIsFirst(false);
      return;
    }
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return;

    setActive(true);
    const t = setTimeout(() => setActive(false), 540);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerKey]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={`progress-${triggerKey}`}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: [1, 1, 0] }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '0%' }}
          className="fixed top-0 inset-x-0 h-[2px] z-[90] pointer-events-none bg-[#B58E46]"
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}

/**
 * Calm editorial modal entrance (smooth scale & rise, no flashy sheen).
 */
export function PaperUnfoldCard({ children, className = '', onClick }) {
  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.97, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{
        opacity: 0,
        scale: 0.98,
        y: 12,
        transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
      }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
}
