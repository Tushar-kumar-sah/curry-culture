import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { FullPageHero } from '../components/ui/HeroVideo';
import { GALLERY_ITEMS } from '../data/restaurantData';

export default function GalleryPage() {
  const [galleryCat, setGalleryCat] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const galleryCategories = ['All', 'Signature Dishes', 'Tandoor', 'Starters', 'Ambiance', 'Desserts'];
  const filteredGallery =
    galleryCat === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === galleryCat);

  return (
    <div className="bg-[#F8F3EA] min-h-screen">
      <FullPageHero
        videoSrc="/videos/hero-gallery.mp4"
        poster="/images/hero-biryani.jpg"
        pageLabel="Gallery"
        eyebrow="Visual Showcase"
        badgeText="Food Reel"
        titlePrefix="Feast Your Eyes"
        titleHighlight="Gallery"
        subtitle="Explore our handcrafted copper handis, sizzling clay-oven specialties, golden samosas, and elegant catering presentations."
      />

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {galleryCategories.map((c) => (
            <button
              key={c}
              onClick={() => setGalleryCat(c)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                galleryCat === c
                  ? 'bg-[#C4161C] text-white border-[#C4161C] shadow-md'
                  : 'bg-white text-[#3F342D] border-[#E4D8C7] hover:border-[#C4161C]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 auto-rows-[190px] sm:auto-rows-[230px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => (
              <motion.button
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightboxImg(item)}
                className={`group relative rounded-[24px] overflow-hidden bg-stone-200 shadow-[0_10px_28px_rgba(26,20,18,0.1)] cursor-pointer text-left ${item.span}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120E0C]/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#E8C96A]">
                    {item.category}
                  </span>
                  <div className="font-serif-display text-base sm:text-lg font-bold text-white leading-tight">
                    {item.title}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#16100D] shadow-2xl border border-white/15"
            >
              <button
                onClick={() => setLightboxImg(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#C4161C] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxImg.image}
                alt={lightboxImg.title}
                className="w-full max-h-[75vh] object-contain bg-black"
              />
              <div className="p-5 text-white">
                <div className="text-xs font-semibold text-[#E8C96A] uppercase tracking-wider">
                  {lightboxImg.category}
                </div>
                <div className="font-serif-display text-xl font-bold">{lightboxImg.title}</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
