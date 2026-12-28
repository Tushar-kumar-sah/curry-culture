import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EASE_EDITORIAL } from './MotionPrimitives';

const DEFAULT_SLIDES = [
  '/images/hero-butter-full.jpg',
  '/images/hero-biryani-full.jpg',
  '/images/hero-catering-full.jpg',
];

const SLIDE_DECKS = {
  '/videos/hero-menu.mp4': ['/images/hero-butter-full.jpg', '/images/hero-biryani-full.jpg', '/images/lamb-seekh-kebab.jpg'],
  '/videos/hero-catering.mp4': ['/images/hero-catering-full.jpg', '/images/hero-biryani-full.jpg', '/images/hero-butter-full.jpg'],
  '/videos/hero-about.mp4': ['/images/hero-catering-full.jpg', '/images/hero-biryani-full.jpg', '/images/lamb-seekh-kebab.jpg'],
  '/videos/hero-gallery.mp4': ['/images/hero-biryani-full.jpg', '/images/hero-butter-full.jpg', '/images/palak-paneer.jpg'],
  '/videos/hero-contact.mp4': ['/images/hero-catering-full.jpg', '/images/hero-butter-full.jpg', '/images/hero-biryani-full.jpg'],
};

/**
 * Smooth image-slider background with slow Ken Burns drift.
 */
export function BackgroundVideo({
  src,
  poster,
  slides,
  className = '',
  objectPosition = 'center',
  showControl = false,
}) {
  const imageList = slides?.length
    ? slides
    : SLIDE_DECKS[src] ||
      (poster ? [poster, ...DEFAULT_SLIDES.filter((s) => s !== poster)] : DEFAULT_SLIDES);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (imageList.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % imageList.length);
    }, 4500);
    return () => clearInterval(id);
  }, [imageList.length]);

  const current = imageList[index];

  return (
    <>
      <AnimatePresence mode="sync">
        <motion.img
          key={current}
          src={current}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0, ease: EASE_EDITORIAL }}
          className={`absolute inset-0 w-full h-full object-cover ${className}`}
          style={{ objectPosition }}
        />
      </AnimatePresence>

      {showControl && imageList.length > 1 && (
        <div className="absolute bottom-4 left-5 z-30 flex items-center gap-2">
          {imageList.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
              }}
              aria-label={`Slide ${i + 1}`}
              className="py-1.5 cursor-pointer"
            >
              <span
                className={`block h-[1.5px] transition-all duration-400 ${
                  i === index ? 'w-7 bg-[#D6B87A]' : 'w-3 bg-[#F6F1E9]/45 hover:bg-[#F6F1E9]'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </>
  );
}

/**
 * Full-bleed editorial page hero for sub-pages (/menu, /catering, /about, /gallery, /contact).
 */
export function FullPageHero({
  videoSrc,
  poster,
  slides,
  pageLabel,
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix = '',
  subtitle,
  objectPosition = 'center',
  children,
}) {
  const imageList = slides?.length
    ? slides
    : SLIDE_DECKS[videoSrc] ||
      (poster ? [poster, ...DEFAULT_SLIDES.filter((s) => s !== poster)] : DEFAULT_SLIDES);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (imageList.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % imageList.length);
    }, 4800);
    return () => clearInterval(id);
  }, [imageList.length]);

  return (
    <section className="relative w-full min-h-[380px] sm:min-h-[430px] lg:min-h-[470px] pt-24 flex items-end overflow-hidden bg-[#120D0A]">
      <AnimatePresence mode="sync">
        <motion.img
          key={imageList[index]}
          src={imageList[index]}
          alt={`${pageLabel} showcase`}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          decoding="async"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0, ease: EASE_EDITORIAL }}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition }}
        />
      </AnimatePresence>

      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(92deg, rgba(14,9,6,0.90) 0%, rgba(14,9,6,0.65) 48%, rgba(14,9,6,0.28) 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,9,6,0.45) 0%, transparent 45%, rgba(14,9,6,0.72) 100%)',
        }}
      />

      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-16 pt-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-stone-300/80"
        >
          <Link to="/" className="hover:text-[#D6B87A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-stone-500" />
          <span className="text-[#D6B87A]">{pageLabel}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
            className="max-w-2xl"
          >
            {eyebrow && (
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D6B87A]">
                  {eyebrow}
                </span>
              </div>
            )}

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[4rem] font-normal text-[#F6F1E9] leading-[1.02] tracking-[-0.015em]">
              {titlePrefix}{' '}
              <span className="italic text-[#E7CFA0]">{titleHighlight}</span>{' '}
              {titleSuffix}
            </h1>

            {subtitle && (
              <p className="mt-4 text-sm sm:text-[15px] text-[#E6DED3]/88 leading-relaxed max-w-xl">
                {subtitle}
              </p>
            )}

            {children && <div className="mt-7 flex flex-wrap items-center gap-3">{children}</div>}
          </motion.div>

          {imageList.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              {imageList.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Slide ${i + 1}`}
                  className="py-2 cursor-pointer"
                >
                  <span
                    className={`block h-[1.5px] transition-all duration-400 ${
                      i === index ? 'w-8 bg-[#D6B87A]' : 'w-3 bg-[#F6F1E9]/38 hover:bg-[#F6F1E9]'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
