import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { FullPageHero } from '../components/ui/HeroVideo';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { EASE_EDITORIAL } from '../components/ui/MotionPrimitives';

export default function GalleryPage() {
  const [galleryCat, setGalleryCat] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const galleryCategories = [
    'All',
    'Signature Dishes',
    'Tandoor',
    'Starters',
    'Ambiance',
    'Desserts',
  ];

  const filteredGallery =
    galleryCat === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === galleryCat);

  const activeItem = activeIndex !== null ? filteredGallery[activeIndex] : null;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredGallery.length) % filteredGallery.length
    );
  }, [filteredGallery.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredGallery.length
    );
  }, [filteredGallery.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, goPrev, goNext]);

  return (
    <div className="bg-[#F6F1E9] min-h-screen">
      <FullPageHero
        videoSrc="/videos/hero-gallery.mp4"
        poster="/images/hero-biryani-full.jpg"
        pageLabel="Gallery"
        eyebrow="Visual Archive"
        titlePrefix="Kitchen &"
        titleHighlight="Table Gallery"
        subtitle="Copper handis, live clay-tandoor plates, golden starters, and coastal banquet presentations captured fresh from service."
      />

      {/* Sticky Filter Bar */}
      <div className="sticky top-[56px] sm:top-[60px] z-30 bg-[#F6F1E9]/95 backdrop-blur-md border-b border-[#18120F]/14">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar">
          {galleryCategories.map((c) => {
            const active = galleryCat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setGalleryCat(c);
                  setActiveIndex(null);
                }}
                className={`relative shrink-0 py-4 text-[11px] sm:text-[12px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                  active ? 'text-[#8C1D22]' : 'text-[#5A4E44] hover:text-[#18120F]'
                }`}
              >
                {c}
                {active && (
                  <motion.span
                    layoutId="activeGalleryUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#8C1D22]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Editorial Masonry Grid */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[230px] sm:auto-rows-[260px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, idx) => (
              <motion.button
                layout
                type="button"
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.48, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden bg-[#E8E0D2] cursor-pointer text-left ${item.span}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120D0A]/80 via-[#120D0A]/10 to-transparent opacity-65 group-hover:opacity-95 transition-opacity duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-400">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#D6B87A]">
                    {item.category}
                  </span>
                  <div className="font-serif-display text-xl sm:text-2xl text-[#F6F1E9] leading-tight mt-0.5">
                    {item.title}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox with Keyboard + Prev/Next + Mobile Touch Swipe */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#0D0907]/95 backdrop-blur-md flex flex-col justify-between p-5 sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between text-[#F6F1E9]"
            >
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#D6B87A] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredGallery.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="p-2 border border-[#F6F1E9]/20 hover:border-[#D6B87A] hover:text-[#D6B87A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Swipeable Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 flex items-center justify-center my-6 overflow-hidden"
            >
              {filteredGallery.length > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="hidden sm:flex absolute left-2 z-10 w-12 h-12 border border-[#F6F1E9]/25 hover:bg-[#F6F1E9] hover:text-[#120D0A] text-[#F6F1E9] items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
                </button>
              )}

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.title}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) goNext();
                    if (info.offset.x > 60) goPrev();
                  }}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="max-h-[72vh] max-w-full object-contain cursor-grab active:cursor-grabbing select-none"
                />
              </AnimatePresence>

              {filteredGallery.length > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="hidden sm:flex absolute right-2 z-10 w-12 h-12 border border-[#F6F1E9]/25 hover:bg-[#F6F1E9] hover:text-[#120D0A] text-[#F6F1E9] items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
                </button>
              )}
            </div>

            {/* Bottom Caption + Mobile Prev/Next */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-end justify-between gap-4 border-t border-[#F6F1E9]/14 pt-4 text-[#F6F1E9]"
            >
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-[#D6B87A]">
                  {activeItem.category}
                </div>
                <div className="font-serif-display text-2xl sm:text-3xl mt-0.5">
                  {activeItem.title}
                </div>
              </div>
              {filteredGallery.length > 1 && (
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous image"
                    className="w-10 h-10 border border-[#F6F1E9]/25 flex items-center justify-center"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next image"
                    className="w-10 h-10 border border-[#F6F1E9]/25 flex items-center justify-center"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] text-stone-400">
                Use arrows or swipe · Esc to close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
