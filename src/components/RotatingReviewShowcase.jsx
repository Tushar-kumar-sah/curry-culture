import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { REVIEWS, RESTAURANT_INFO } from '../data/restaurantData';
import { EASE_EDITORIAL } from './ui/MotionPrimitives';

const DISH_PHOTOS = [
  '/images/chicken-momo.jpg',
  '/images/goat-biryani.jpg',
  '/images/lasooni-gobi.jpg',
  '/images/hero-catering-full.jpg',
];

export default function RotatingReviewShowcase() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const prev = () => setActiveIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setActiveIdx((i) => (i + 1) % REVIEWS.length);

  const current = REVIEWS[activeIdx];
  const photo = DISH_PHOTOS[activeIdx % DISH_PHOTOS.length];

  return (
    <section
      ref={sectionRef}
      className="bg-[#EDE5D8] border-y border-[#18120F]/10 py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Architectural Food Portrait */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#18120F]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={photo}
                  src={photo}
                  alt={current.dish}
                  loading="lazy"
                  decoding="async"
                  style={{ y: imgY }}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1.02 }}
                  exit={{ opacity: 0, scale: 1.0 }}
                  transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#120D0A]/80 via-[#120D0A]/25 to-transparent">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#D6B87A]">
                  Featured in review
                </span>
                <p className="font-serif-display italic text-xl text-[#F6F1E9] mt-0.5">
                  {current.dish}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Quote Slider (Swipeable on Mobile) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#18120F]/14">
              <div className="flex items-center gap-3">
                <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8A6A2E]">
                  Voices of Ocean City
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#4A3F37] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#B58E46] text-[#B58E46]" />
                <span className="font-semibold text-[#18120F]">{RESTAURANT_INFO.rating}</span>
                <span>({RESTAURANT_INFO.reviewCount}+ reviews)</span>
              </div>
            </div>

            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) next();
                if (info.offset.x > 55) prev();
              }}
              className="py-10 sm:py-14 min-h-[250px] flex flex-col justify-center cursor-grab active:cursor-grabbing"
            >
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#B58E46] text-[#B58E46]" />
                    ))}
                  </div>
                  <p className="font-serif-display italic text-2xl sm:text-3xl lg:text-[2.35rem] font-normal text-[#18120F] leading-[1.28] tracking-[-0.01em]">
                    “{current.comment}”
                  </p>
                  <footer className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <cite className="not-italic font-medium text-sm uppercase tracking-[0.2em] text-[#18120F]">
                      {current.name}
                    </cite>
                    <span className="text-xs text-[#75685D]">
                      {current.source} · {current.date}
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </motion.div>

            {/* Controls & Hairline Index */}
            <div className="pt-6 border-t border-[#18120F]/14 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {REVIEWS.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    aria-label={`Read review ${i + 1} by ${r.name}`}
                    className={`py-2 cursor-pointer transition-all`}
                  >
                    <span
                      className={`block h-[2px] transition-all duration-400 ${
                        i === activeIdx
                          ? 'w-10 bg-[#8C1D22]'
                          : 'w-4 bg-[#18120F]/22 hover:bg-[#18120F]/55'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs text-[#75685D] tabular-nums ml-2">
                  {String(activeIdx + 1).padStart(2, '0')} / {String(REVIEWS.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous guest review"
                  className="w-10 h-10 border border-[#18120F]/22 hover:bg-[#18120F] hover:text-[#F6F1E9] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next guest review"
                  className="w-10 h-10 border border-[#18120F]/22 hover:bg-[#18120F] hover:text-[#F6F1E9] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
