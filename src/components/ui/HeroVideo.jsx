import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LeafAccent } from './MotionPrimitives';

const DEFAULT_SLIDES = [
  '/images/butter-chicken.jpg',
  '/images/hero-biryani.jpg',
  '/images/catering-buffet.jpg',
];

const SLIDE_DECKS = {
  '/videos/hero-menu.mp4': ['/images/butter-chicken.jpg', '/images/hero-biryani.jpg', '/images/catering-buffet.jpg'],
  '/videos/hero-catering.mp4': ['/images/catering-buffet.jpg', '/images/butter-chicken.jpg', '/images/hero-biryani.jpg'],
  '/videos/hero-ecosystem.mp4': ['/images/butter-chicken.jpg', '/images/hero-biryani.jpg', '/images/catering-buffet.jpg'],
  '/videos/hero-about.mp4': ['/images/catering-buffet.jpg', '/images/hero-biryani.jpg', '/images/butter-chicken.jpg'],
  '/videos/hero-gallery.mp4': ['/images/hero-biryani.jpg', '/images/butter-chicken.jpg', '/images/catering-buffet.jpg'],
  '/videos/hero-contact.mp4': ['/images/catering-buffet.jpg', '/images/hero-biryani.jpg', '/images/butter-chicken.jpg'],
};

/**
 * Smooth image-slider background (replaces looping video).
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
    : SLIDE_DECKS[src] || (poster ? [poster, ...DEFAULT_SLIDES.filter((s) => s !== poster)] : DEFAULT_SLIDES);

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
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute inset-0 w-full h-full object-cover ${className}`}
          style={{ objectPosition }}
        />
      </AnimatePresence>

      {showControl && imageList.length > 1 && (
        <div className="absolute bottom-3 left-3 z-30 flex items-center gap-1.5 bg-[#120E0C]/55 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
          {imageList.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
              }}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === index ? 'w-5 bg-[#F3C969]' : 'w-1.5 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}

/**
 * Full-bleed page hero header with smooth auto-advancing image slider
 * used at the top of every dedicated route page (/menu, /catering, /apps, /about, /gallery, /contact).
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
    : SLIDE_DECKS[videoSrc] || (poster ? [poster, ...DEFAULT_SLIDES.filter((s) => s !== poster)] : DEFAULT_SLIDES);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || imageList.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % imageList.length);
    }, 4500);
    return () => clearInterval(id);
  }, [paused, imageList.length]);

  const prev = () => setIndex((i) => (i - 1 + imageList.length) % imageList.length);
  const next = () => setIndex((i) => (i + 1) % imageList.length);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full min-h-[340px] sm:min-h-[390px] lg:min-h-[430px] pt-20 sm:pt-24 flex items-center overflow-hidden bg-[#120E0C] group/pghero"
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={imageList[index]}
          src={imageList[index]}
          alt={`${pageLabel} slide ${index + 1}`}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition }}
        />
      </AnimatePresence>

      {/* Rich cinematic left-weighted gradient */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(16,11,9,0.92) 0%, rgba(16,11,9,0.72) 48%, rgba(16,11,9,0.28) 100%)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-20 z-10 pointer-events-none bg-gradient-to-t from-black/50 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-[2.5px] z-20 gold-shimmer opacity-90" />

      {/* Prev / Next Controls */}
      {imageList.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/45 hover:bg-[#C4161C] text-white border border-white/20 backdrop-blur-md items-center justify-center opacity-0 group-hover/pghero:opacity-100 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/45 hover:bg-[#C4161C] text-white border border-white/20 backdrop-blur-md items-center justify-center opacity-0 group-hover/pghero:opacity-100 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Slide Dots */}
      {imageList.length > 1 && (
        <div className="absolute bottom-5 right-5 z-30 flex items-center gap-1.5 bg-[#120E0C]/55 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
          {imageList.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === index ? 'w-6 bg-gradient-to-r from-[#EF2323] to-[#F3C969]' : 'w-1.5 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      )}

      <div className="relative z-20 w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-stone-300">
          <Link to="/" className="hover:text-[#F3C969] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
          <span className="text-[#F3C969] font-semibold">{pageLabel}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <div className="mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-wider text-[#F3D87D]">
                <LeafAccent className="w-5 h-2.5" />
                {eyebrow}
              </span>
            </div>
          )}

          <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.06] tracking-tight drop-shadow">
            {titlePrefix}{' '}
            <span className="italic font-semibold text-[#F3C969]">{titleHighlight}</span>{' '}
            {titleSuffix}
          </h1>

          {subtitle && (
            <p className="mt-4 text-sm sm:text-base lg:text-[1.05rem] text-stone-200 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}

          {children && <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Compact rounded hero banner variant with image slider.
 */
export function PageHeroBanner({
  videoSrc,
  poster,
  slides,
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix = '',
  subtitle,
  objectPosition = 'center',
  heightClass = 'min-h-[210px] sm:min-h-[250px] lg:min-h-[280px]',
  children,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`relative rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-[0_22px_55px_rgba(18,14,12,0.18)] border border-[#D4AF37]/30 mb-10 sm:mb-12 flex items-center ${heightClass}`}
    >
      <BackgroundVideo
        src={videoSrc}
        poster={poster}
        slides={slides}
        objectPosition={objectPosition}
        showControl
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(16,11,9,0.90) 0%, rgba(16,11,9,0.68) 52%, rgba(16,11,9,0.28) 100%)',
        }}
      />
      <div className="absolute bottom-0 inset-x-0 h-[2px] z-20 gold-shimmer opacity-80" />
      <div className="relative z-20 w-full px-6 sm:px-10 lg:px-12 py-10 sm:py-12 max-w-3xl">
        {eyebrow && (
          <div className="mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-wider text-[#F3D87D]">
              <LeafAccent className="w-5 h-2.5" />
              {eyebrow}
            </span>
          </div>
        )}
        <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.1] tracking-tight drop-shadow">
          {titlePrefix}{' '}
          <span className="italic text-[#F3C969] font-semibold">{titleHighlight}</span>{' '}
          {titleSuffix}
        </h2>
        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-stone-200/95 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-5 flex flex-wrap items-center gap-3">{children}</div>}
      </div>
    </motion.div>
  );
}
