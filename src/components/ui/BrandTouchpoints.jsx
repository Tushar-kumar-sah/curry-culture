import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils } from 'lucide-react';

/**
 * Brief (~0.85s) lightweight culinary brand splash shown once on initial load.
 */
export function BrandLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), 850);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] bg-[#120C09] flex flex-col items-center justify-center gap-4 pointer-events-none"
          aria-hidden="true"
        >
          <div className="relative flex items-center justify-center w-24 h-24">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1.0, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/20 border-t-[#F3C969] border-r-[#DC2626]"
            />
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-18 h-18 rounded-full bg-[#FDFBF7] p-2 shadow-2xl flex items-center justify-center"
            >
              <img src="/images/logo-transparent.png" alt="" className="w-full h-full object-contain" />
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="flex items-center gap-2 text-[#F3C969] text-xs font-semibold tracking-[0.22em] uppercase"
          >
            <Utensils className="w-3.5 h-3.5 animate-pulse" />
            <span>The Curry Culture</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Crisp SVG stroke-drawn confirmation checkmark.
 */
export function AnimatedCheckmark({ size = 76 }) {
  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className="mx-auto flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
        <motion.circle
          cx="32"
          cy="32"
          r="28"
          fill="#4D8C22"
          fillOpacity="0.14"
          stroke="#4D8C22"
          strokeWidth="3.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M20 33 L28.5 41.5 L45 24"
          stroke="#4D8C22"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.38, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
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
    <span className="relative inline-flex items-center justify-center w-6 h-5 overflow-hidden font-bold text-sm tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 12, opacity: 0, scale: 0.85 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -12, opacity: 0, scale: 0.85 }}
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
 * Subtle brief plate spinner for small inline loading states.
 */
export function PlateSpinner({ label = 'Preparing...' }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#C4161C]">
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        className="w-4 h-4 rounded-full border-2 border-[#C4161C]/25 border-t-[#C4161C]"
      />
      <span>{label}</span>
    </span>
  );
}

/**
 * Sleek diagonal satin-gold silk wipe on page navigation.
 * Crisp, luxury editorial feel (0.56s, GPU-accelerated, non-blocking).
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
    const t = setTimeout(() => setActive(false), 620);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerKey]);

  return (
    <AnimatePresence>
      {active && (
        <div
          key={`sweep-${triggerKey}`}
          className="fixed inset-0 z-[90] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Thin leading crimson-gold accent stripe */}
          <motion.div
            initial={{ x: '-125%' }}
            animate={{ x: '135%' }}
            transition={{ duration: 0.56, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 -left-1/4 w-[15%] -skew-x-12 bg-gradient-to-r from-transparent via-[#D4AF37]/55 to-transparent"
          />
          {/* Silky warm cream translucent veil */}
          <motion.div
            initial={{ x: '-120%' }}
            animate={{ x: '125%' }}
            transition={{ duration: 0.58, delay: 0.04, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 -left-1/4 w-[48%] -skew-x-12 bg-gradient-to-r from-transparent via-[#FAF3E6]/75 to-transparent backdrop-blur-[3px]"
          />
          {/* Top gold hairline progress sweep */}
          <motion.div
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: [1, 1, 0] }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '0%' }}
            className="fixed top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C4161C] via-[#F3C969] to-[#4D8C22]"
          />
        </div>
      )}
    </AnimatePresence>
  );
}

/**
 * Refined spring-lift card entrance with a subtle one-shot satin light sheen
 * for food detail modals and booking dialogs.
 */
export function PaperUnfoldCard({ children, className = '', onClick }) {
  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.92, y: 26, filter: 'blur(6px)' }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      exit={{
        opacity: 0,
        scale: 0.95,
        y: 16,
        filter: 'blur(4px)',
        transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
      }}
      transition={{ type: 'spring', stiffness: 280, damping: 24, mass: 0.85 }}
      className={`relative ${className}`}
    >
      {children}

      {/* One-shot satin sheen glide */}
      <motion.span
        initial={{ x: '-120%', opacity: 0.7 }}
        animate={{ x: '220%', opacity: 0 }}
        transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/38 to-transparent z-40"
        aria-hidden="true"
      />
    </motion.div>
  );
}
