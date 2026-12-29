import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { REVIEWS, RESTAURANT_INFO } from '../data/restaurantData';
import { LeafAccent } from './ui/MotionPrimitives';

export default function RotatingReviewShowcase() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Smooth scroll-linked Ken Burns zoom + arch parallax (no plate spinning)
  const archScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1.0]);
  const archY = useTransform(scrollYProgress, [0, 1], [32, -26]);
  const herbFloatTop = useTransform(scrollYProgress, [0, 1], [-24, 30]);
  const herbFloatBot = useTransform(scrollYProgress, [0, 1], [28, -26]);

  const current = REVIEWS[activeIdx];
  const plateImages = [
    '/images/hero-butter-full.jpg',
    '/images/hero-biryani-full.jpg',
    '/images/palak-paneer.jpg',
    '/images/paneer-tikka.jpg',
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-14 sm:py-24 bg-gradient-to-b from-[#FDFBF7] via-[#F9F4EA] to-[#FDFBF7]"
    >
      {/* Floating Parallax Botanical Leaves */}
      <motion.div
        style={{ y: herbFloatTop }}
        className="pointer-events-none absolute top-10 right-6 sm:right-14 opacity-80"
      >
        <LeafAccent className="w-16 sm:w-22 h-8 sm:h-10 rotate-12" flip />
      </motion.div>
      <motion.div
        style={{ y: herbFloatBot }}
        className="pointer-events-none absolute bottom-10 left-4 sm:left-12 opacity-75"
      >
        <LeafAccent className="w-14 sm:w-20 h-7 sm:h-9 -rotate-12" />
      </motion.div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Luxury Arch-Framed Ken Burns Dish Showcase */}
          <div className="lg:col-span-6 flex items-center justify-center relative">
            <div className="absolute w-[280px] h-[340px] sm:w-[370px] sm:h-[430px] rounded-t-[200px] rounded-b-[32px] bg-[#D4AF37]/14 blur-2xl pointer-events-none" />
            <motion.div
              style={{ y: archY }}
              className="relative w-[250px] h-[310px] sm:w-[350px] sm:h-[420px] lg:w-[390px] lg:h-[465px] rounded-t-[210px] rounded-b-[32px] p-2.5 bg-white shadow-[0_32px_70px_rgba(26,20,18,0.16)] ring-1 ring-[#E7DAC6]"
            >
              <div className="w-full h-full rounded-t-[200px] rounded-b-[24px] overflow-hidden bg-[#F6F0E4] relative">
                <AnimatePresence initial={false} mode="wait">
                  <motion.img
                    key={plateImages[activeIdx % plateImages.length]}
                    src={plateImages[activeIdx % plateImages.length]}
                    alt={current.dish}
                    style={{ scale: archScale }}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Floating Rating Pill */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-14 lg:bottom-2 bg-white px-4 py-2 rounded-full shadow-xl border border-[#E7DAC6] flex items-center gap-1.5 whitespace-nowrap"
            >
              <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="font-extrabold text-sm text-[#1A1412]">{RESTAURANT_INFO.rating}</span>
              <span className="text-[11px] text-[#7A6B5F]">({RESTAURANT_INFO.reviewCount}+)</span>
            </motion.div>
          </div>

          {/* Right: Editorial Review Switcher */}
          <div className="lg:col-span-6 space-y-5 mt-4 lg:mt-0">
            <div className="text-center lg:text-left">
              <span className="font-script text-3xl sm:text-4xl text-[#C4161C] block">
                Guest Stories
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#1A1412] leading-tight">
                Let’s See What{' '}
                <span className="italic text-[#C4161C]">Ocean City</span> Says
              </h2>
            </div>

            <div className="relative bg-white rounded-[28px] p-6 sm:p-8 border border-[#ECE2D4] shadow-[0_14px_40px_rgba(26,20,18,0.08)] min-h-[210px] flex flex-col justify-between">
              <Quote className="w-10 h-10 text-[#D4AF37]/30 absolute top-5 right-6" />

              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="font-serif-display italic text-base sm:text-lg text-[#2C221C] leading-relaxed">
                    “{current.comment}”
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#F2E9DD] flex items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-sm text-[#1A1412]">{current.name}</div>
                      <div className="text-xs text-[#7A6B5F]">{current.source} • {current.date}</div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#FDF3E3] text-[#8F6512] text-[11px] font-bold">
                      {current.dish}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Circular Selector Dots / Guest Avatars */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
              {REVIEWS.map((r, i) => {
                const isAct = i === activeIdx;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`transition-all duration-300 cursor-pointer rounded-full flex items-center justify-center font-bold text-xs ${
                      isAct
                        ? 'w-12 h-12 bg-[#C4161C] text-white ring-4 ring-[#C4161C]/20 shadow-lg scale-105'
                        : 'w-10 h-10 bg-white text-[#5C4E43] border border-[#E4D8C7] hover:border-[#C4161C]'
                    }`}
                  >
                    {r.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                  </button>
                );
              })}
              <span className="text-xs text-[#7A6B5F] ml-2 font-medium">
                Tap to reveal guest story & dish
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
