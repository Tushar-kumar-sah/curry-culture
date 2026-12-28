import { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  Star,
  MapPin,
  Flame,
  Sparkles,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const HERO_SLIDES = [
  {
    id: 'biryani',
    src: '/images/hero-biryani-full.jpg',
    alt: 'Steaming authentic chicken biryani in a hammered copper handi',
    objectPosition: 'center center',
    badge: 'Ocean City’s Premier Indian Kitchen',
    titleLine1: 'Welcome to',
    titleLine2: 'The Curry',
    titleLine3: 'Culture',
    tagline: 'Saffron-layered dum biryani & slow-simmered recipes crafted with love.',
    ctaLabel: 'Order Biryani',
    steam: true,
  },
  {
    id: 'makhani',
    src: '/images/hero-butter-full.jpg',
    alt: 'Velvety butter chicken in a hammered copper kadai with garlic naan',
    objectPosition: 'center 42%',
    badge: 'Slow-Simmered House Classic',
    titleLine1: 'Taste the Royal',
    titleLine2: 'Velvety',
    titleLine3: 'Makhani',
    tagline: 'Char-grilled chicken folded in tomato-butter cream with blistered garlic naan.',
    ctaLabel: 'Order Curries',
    steam: true,
  },
  {
    id: 'catering',
    src: '/images/hero-catering-full.jpg',
    alt: 'Royal brass chafing dish Indian catering buffet display',
    objectPosition: 'center 45%',
    badge: 'Weddings • Corporate • Celebrations',
    titleLine1: 'Catering for',
    titleLine2: 'Every',
    titleLine3: 'Occasion',
    tagline: 'Gleaming brass trays, fresh tandoori platters & tailored coastal event menus.',
    ctaLabel: 'Explore Menu',
    steam: false,
  },
  {
    id: 'palak',
    src: '/images/palak-paneer.jpg',
    alt: 'Rich green spinach Palak Paneer in a traditional iron kadai',
    objectPosition: 'center 48%',
    badge: 'Vegetarian House Favorite',
    titleLine1: 'Fresh & Vibrant',
    titleLine2: 'Palak',
    titleLine3: 'Paneer',
    tagline: 'Velvety garden spinach tempered with roasted garlic, cumin & house-seared paneer.',
    ctaLabel: 'View Veg Menu',
    steam: false,
  },
  {
    id: 'lamb',
    src: '/images/lamb-goan-curry.jpg',
    alt: 'Slow-braised crimson Lamb Goan Curry in a white ceramic bowl',
    objectPosition: 'center center',
    badge: 'Bold Coastal Spice',
    titleLine1: 'Slow-Braised',
    titleLine2: 'Lamb Goan',
    titleLine3: 'Curry',
    tagline: 'Tender bone-in lamb simmered in Kashmiri chili, tamarind & aromatic spices.',
    ctaLabel: 'Order Spicy',
    steam: false,
  },
];

const SLIDE_DURATION = 3500;

export default function HeroSection({ onOrderOnline, onReserveTable }) {
  const sectionRef = useRef(null);
  const [[activeSlide, direction], setSlide] = useState([0, 1]);

  // Smooth mouse-driven depth parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [14, -14]), {
    stiffness: 90,
    damping: 20,
  });
  const parallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 90,
    damping: 20,
  });
  const bokehX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-22, 22]), {
    stiffness: 70,
    damping: 18,
  });
  const bokehY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-16, 16]), {
    stiffness: 70,
    damping: 18,
  });

  // Scroll-linked subtle depth zoom
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.15]);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  useEffect(() => {
    const id = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % HERO_SLIDES.length, 1]);
    }, SLIDE_DURATION);
    return () => clearInterval(id);
  }, []);

  const goTo = (i) => {
    setSlide(([prev]) => [i, i >= prev ? 1 : -1]);
  };

  const slide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      className="relative overflow-hidden bg-[#120C09] min-h-[540px] sm:min-h-[650px] lg:min-h-[730px] pt-20 sm:pt-24 pb-10 sm:pb-0 flex items-center"
    >
      {/* 1. Full-Bleed Edge-to-Edge Auto-Sliding Ken Burns Images */}
      <motion.div
        style={{ y: bgScrollY, x: parallaxX }}
        className="absolute -inset-6 z-0 pointer-events-none"
      >
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={slide.id}
            custom={direction}
            initial={{
              opacity: 0,
              x: direction > 0 ? '6%' : '-6%',
              scale: 1.09,
            }}
            animate={{
              opacity: 1,
              x: '0%',
              scale: 1.01,
            }}
            exit={{
              opacity: 0,
              x: direction > 0 ? '-4%' : '4%',
              scale: 1.0,
            }}
            transition={{
              opacity: { duration: 0.75, ease: 'easeInOut' },
              x: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 3.8, ease: 'easeOut' },
            }}
            style={{ y: parallaxY }}
            className="absolute inset-0"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover"
              style={{ objectPosition: slide.objectPosition }}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* 2. Rich Editorial Scrims (Crystal-clear food on right, ultra-legible headline on left!) */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(16,10,7,0.92) 0%, rgba(18,12,8,0.78) 38%, rgba(18,12,8,0.34) 66%, rgba(18,12,8,0.18) 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,10,7,0.55) 0%, rgba(16,10,7,0.72) 55%, rgba(16,10,7,0.90) 100%)',
        }}
      />
      {/* Top hairline warmth & bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-28 z-10 pointer-events-none bg-gradient-to-t from-[#16100D] via-[#16100D]/35 to-transparent" />

      {/* 3. Ambient Floating Golden Spice Bokeh Orbs */}
      <motion.div
        style={{ x: bokehX, y: bokehY }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {[
          { left: '12%', top: '20%', size: 'w-2 h-2', delay: 0 },
          { left: '42%', top: '16%', size: 'w-3 h-3', delay: 0.9 },
          { left: '54%', top: '76%', size: 'w-2.5 h-2.5', delay: 1.4 },
          { left: '84%', top: '24%', size: 'w-2 h-2', delay: 0.4 },
          { left: '72%', top: '62%', size: 'w-1.5 h-1.5', delay: 1.9 },
        ].map((p, i) => (
          <motion.span
            key={i}
            style={{ left: p.left, top: p.top }}
            animate={{ y: [0, -22, 0], opacity: [0.22, 0.72, 0.22], scale: [1, 1.4, 1] }}
            transition={{ duration: 4.5 + i * 0.8, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            className={`absolute ${p.size} rounded-full bg-[#F8CE6B] blur-[1px] shadow-[0_0_12px_rgba(248,206,107,0.8)]`}
          />
        ))}
      </motion.div>

      {/* Subtle Rising Steam Wisps on Biryani Slide */}
      {slide.steam && (
        <div className="hidden lg:block absolute right-[24%] top-[18%] w-44 h-44 pointer-events-none z-10">
          <div className="animate-steam-1 absolute bottom-0 left-8 w-16 h-32 rounded-full bg-white/30 blur-2xl" />
          <div className="animate-steam-2 absolute bottom-2 left-20 w-18 h-36 rounded-full bg-white/25 blur-2xl" />
        </div>
      )}

      {/* 4. Main Content Stage */}
      <div className="relative z-20 w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          {/* Left Editorial Headline */}
          <motion.div style={{ y: textScrollY, opacity: textOpacity }}>
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`badge-${slide.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.38 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#F3C969]/40 shadow-lg mb-5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F3C969]" />
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#F8E28E] uppercase">
                  {slide.badge}
                </span>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`head-${slide.id}`}
                initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-script text-3xl sm:text-5xl md:text-[3.5rem] text-[#F8E28E] leading-none mb-1 drop-shadow">
                  {slide.titleLine1}
                </p>

                <h1 className="font-serif-display font-extrabold tracking-tight leading-[1.0] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
                  <span className="block text-[2.35rem] sm:text-[3.9rem] lg:text-[5rem] text-white">
                    {slide.titleLine2}{' '}
                    <span className="italic font-semibold text-[#EF3B2D]">{slide.titleLine3}</span>
                  </span>
                </h1>

                <p className="mt-4 text-sm sm:text-base lg:text-lg text-stone-200/95 leading-relaxed max-w-xl font-normal">
                  {slide.tagline}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary CTA Buttons */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOrderOnline}
                className="relative overflow-hidden inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#DC2626] via-[#C4161C] to-[#991B1B] text-white font-bold text-xs sm:text-[15px] shadow-[0_12px_32px_rgba(220,38,38,0.45)] hover:shadow-[0_16px_42px_rgba(220,38,38,0.6)] transition-all cursor-pointer group"
              >
                <span className="relative z-10">{slide.ctaLabel}</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={onReserveTable}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/12 hover:bg-white text-white hover:text-[#1A1412] font-semibold text-xs sm:text-[15px] border border-white/35 backdrop-blur-md shadow-lg transition-all cursor-pointer"
              >
                <CalendarDays className="w-4 h-4 text-[#F3C969]" />
                <span>Reserve a Table</span>
              </motion.button>
            </div>

            {/* Clean Single-Row Proof Strip */}
            <div className="mt-6 sm:mt-8 pb-6 sm:pb-0 flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-stone-200 font-medium">
              <span className="inline-flex items-center gap-1.5 bg-black/35 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/15">
                <Star className="w-3.5 h-3.5 fill-[#F3C969] text-[#F3C969] shrink-0" />
                <strong className="text-white">{RESTAURANT_INFO.rating}</strong> ({RESTAURANT_INFO.reviewCount}+ Reviews)
              </span>
              <span className="inline-flex items-center gap-1.5 bg-black/35 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/15">
                <MapPin className="w-3.5 h-3.5 text-[#EF4444] shrink-0" />
                13707 Coastal Hwy, OC MD
              </span>
              <span className="inline-flex items-center gap-1.5 bg-black/35 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/15">
                <Flame className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                Clay Oven Fresh Daily
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Minimal Bottom Slide Dots */}
      <div className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {HERO_SLIDES.map((s, i) => {
          const isAct = i === activeSlide;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show slide ${i + 1}: ${s.titleLine2} ${s.titleLine3}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                isAct
                  ? 'w-7 bg-gradient-to-r from-[#EF3B2D] to-[#F3C969] shadow-[0_0_10px_rgba(243,201,105,0.6)]'
                  : 'w-2 bg-white/45 hover:bg-white/85'
              }`}
            />
          );
        })}
      </div>

      {/* Bottom Gold Shimmer Hairline merging into Spice Marquee */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] z-30 gold-shimmer" />
    </section>
  );
}
