import { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { EASE_EDITORIAL } from './ui/MotionPrimitives';

const HERO_SLIDES = [
  {
    id: 'biryani',
    src: '/images/hero-biryani-full.jpg',
    alt: 'Steaming authentic chicken biryani in a hammered copper handi',
    objectPosition: 'center center',
    eyebrow: 'Ocean City, Maryland · Coastal Highway',
    headline: ['Saffron Dum', 'Biryani & Fire.'],
    tagline:
      'Slow-simmered Indian classics, hand-roasted whole spices, and clay-tandoor craft prepared fresh daily.',
    ctaLabel: 'Explore Menu',
    steam: true,
  },
  {
    id: 'makhani',
    src: '/images/hero-butter-full.jpg',
    alt: 'Velvety butter chicken in a hammered copper kadai with garlic naan',
    objectPosition: 'center 42%',
    eyebrow: 'House Signature · Slow-Simmered',
    headline: ['Velvety Makhani,', 'Warm Naan.'],
    tagline:
      'Char-grilled chicken folded into heirloom tomato-butter cream scented with toasted kasuri methi.',
    ctaLabel: 'Order Curries',
    steam: true,
  },
  {
    id: 'catering',
    src: '/images/hero-catering-full.jpg',
    alt: 'Royal brass chafing dish Indian catering buffet display',
    objectPosition: 'center 45%',
    eyebrow: 'Weddings · Corporate · Private Dining',
    headline: ['Feasts Styled', 'for Gatherings.'],
    tagline:
      'Curated coastal catering spreads presented in glowing brass chafing trays for every celebration.',
    ctaLabel: 'Plan Catering',
    steam: false,
  },
  {
    id: 'palak',
    src: '/images/palak-paneer.jpg',
    alt: 'Rich green spinach Palak Paneer in a traditional iron kadai',
    objectPosition: 'center 48%',
    eyebrow: 'Garden Vegetarian · House Classic',
    headline: ['Vibrant Spinach,', 'Seared Paneer.'],
    tagline:
      'Silky garden greens tempered with golden garlic, roasted cumin, and delicate house-made cheese.',
    ctaLabel: 'View Veg Plates',
    steam: false,
  },
  {
    id: 'lamb',
    src: '/images/lamb-goan-curry.jpg',
    alt: 'Slow-braised crimson Lamb Goan Curry in a ceramic bowl',
    objectPosition: 'center center',
    eyebrow: 'Coastal Spice · Chef’s Selection',
    headline: ['Bold Goan Heat,', 'Deep Aroma.'],
    tagline:
      'Tender slow-braised lamb finished with Kashmiri chili, tamarind tang, and fragrant curry leaves.',
    ctaLabel: 'Taste Specials',
    steam: false,
  },
];

const SLIDE_DURATION = 4400;

export default function HeroSection({ onOrderOnline, onReserveTable }) {
  const sectionRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#120D0A] h-[100svh] min-h-[620px] max-h-[900px] flex flex-col justify-between pt-20 sm:pt-24"
    >
      {/* Full-Bleed Cinematic Photography Slider */}
      <motion.div
        style={{ y: bgScrollY }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <AnimatePresence initial={false} mode="sync">
          <motion.img
            key={slide.id}
            src={slide.src}
            alt={slide.alt}
            fetchPriority={activeSlide === 0 ? 'high' : 'auto'}
            loading="eager"
            decoding="async"
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{
              opacity: { duration: 1.05, ease: 'easeInOut' },
              scale: { duration: 5.2, ease: 'easeOut' },
            }}
            style={{ objectPosition: slide.objectPosition }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
      </motion.div>

      {/* Restrained Cinematic Scrim — keeps food crisp and warm while securing typography */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(92deg, rgba(14,9,6,0.88) 0%, rgba(14,9,6,0.62) 42%, rgba(14,9,6,0.22) 74%, rgba(14,9,6,0.16) 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,9,6,0.45) 0%, transparent 28%, transparent 62%, rgba(14,9,6,0.88) 100%)',
        }}
      />

      {/* Subtle Steam Wisps on Handi Slides */}
      {slide.steam && (
        <div className="hidden lg:block absolute right-[25%] top-[22%] w-40 h-40 pointer-events-none z-10 opacity-70">
          <div className="animate-steam-1 absolute bottom-0 left-8 w-16 h-32 rounded-full bg-white/25 blur-2xl" />
          <div className="animate-steam-2 absolute bottom-2 left-20 w-16 h-36 rounded-full bg-white/20 blur-2xl" />
        </div>
      )}

      {/* Center Editorial Content */}
      <div className="relative z-20 flex-1 flex items-center w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="max-w-2xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                className="flex items-center gap-3 mb-5"
              >
                <span className="w-8 h-px bg-[#B58E46]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D6B87A]">
                  {slide.eyebrow}
                </span>
              </motion.div>

              {/* Masked Staggered Display Headline */}
              <h1 className="font-serif-display font-normal text-[#F6F1E9] tracking-[-0.02em] leading-[0.98]">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
                    className="block text-[3.1rem] sm:text-[4.6rem] lg:text-[5.5rem]"
                  >
                    {slide.headline[0]}
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.72, delay: 0.09, ease: EASE_EDITORIAL }}
                    className="block italic text-[#E7CFA0] text-[3.1rem] sm:text-[4.6rem] lg:text-[5.5rem]"
                  >
                    {slide.headline[1]}
                  </motion.span>
                </span>
              </h1>

              {/* Subcopy */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease: EASE_EDITORIAL }}
                className="mt-6 text-[15px] sm:text-[17px] text-[#E6DED3]/90 leading-relaxed max-w-lg font-normal"
              >
                {slide.tagline}
              </motion.p>

              {/* Primary Actions synced with slide */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: EASE_EDITORIAL }}
                className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <button
                  type="button"
                  onClick={onOrderOnline}
                  className="group relative overflow-hidden inline-flex items-center gap-3 px-5 sm:px-7 py-3.5 sm:py-4 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] border border-[#B58E46]/35 text-[11px] sm:text-[12px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 cursor-pointer"
                >
                  <span className="relative z-10">{slide.ctaLabel}</span>
                  <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/18 to-transparent"
                  />
                </button>

                <button
                  type="button"
                  onClick={onReserveTable}
                  className="inline-flex items-center gap-2.5 px-5 sm:px-7 py-3.5 sm:py-4 bg-transparent hover:bg-[#F6F1E9] text-[#F6F1E9] hover:text-[#18120F] border border-[#F6F1E9]/45 text-[11px] sm:text-[12px] uppercase tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer"
                >
                  <span>Reserve a Table</span>
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Architectural Bottom Hero Anchor Strip */}
      <div className="relative z-20 w-full border-t border-[#F6F1E9]/14 bg-[#120D0A]/35 backdrop-blur-[2px]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 sm:pr-48 lg:pr-52 py-4 flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#E6DED3]/85">
          {/* Location & Hours */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 uppercase tracking-[0.16em]">
            <span>{RESTAURANT_INFO.shortAddress}</span>
            <span className="hidden sm:inline text-[#B58E46]">·</span>
            <span className="tabular-nums">
              {RESTAURANT_INFO.rating} ★ ({RESTAURANT_INFO.reviewCount}+ Reviews)
            </span>
            <span className="hidden md:inline text-[#B58E46]">·</span>
            <span className="hidden md:inline">Mon–Tue &amp; Thu–Sun, 12–8:45 PM · Wed Closed</span>
          </div>

          {/* Slide Progress & Scroll Cue */}
          <div className="flex items-center gap-5 ml-auto">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              <span className="text-[11px] tabular-nums text-[#D6B87A] mr-1">
                {String(activeSlide + 1).padStart(2, '0')}
              </span>
              {HERO_SLIDES.map((s, i) => {
                const isAct = i === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isAct}
                    aria-label={`Slide ${i + 1}: ${s.headline.join(' ')}`}
                    onClick={() => setActiveSlide(i)}
                    className="py-2 cursor-pointer group"
                  >
                    <span
                      className={`block h-[1.5px] transition-all duration-500 ${
                        isAct ? 'w-8 bg-[#D6B87A]' : 'w-3 bg-[#F6F1E9]/35 group-hover:bg-[#F6F1E9]/70'
                      }`}
                    />
                  </button>
                );
              })}
              <span className="text-[11px] tabular-nums text-stone-400 ml-1">
                0{HERO_SLIDES.length}
              </span>
            </div>

            <a
              href="#explore-menu"
              aria-label="Scroll to explore menu"
              className="hidden sm:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#D6B87A] hover:text-[#F6F1E9] transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
