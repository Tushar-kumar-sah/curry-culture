import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Clock,
  Plus,
  Check,
  Tag,
} from 'lucide-react';
import { MENU_CATEGORIES } from '../data/restaurantData';
import { FullPageHero } from '../components/ui/HeroVideo';
import { SpiceFlames, DietaryDot } from '../components/ui/MotionPrimitives';

export default function MenuPage({
  menuItems,
  selectedCategory,
  onSelectCategory,
  onOpenFoodModal,
  onQuickAdd,
  promos,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState('All');
  const [justAddedId, setJustAddedId] = useState(null);

  const handleQuickAddFeedback = (dish) => {
    onQuickAdd(dish);
    setJustAddedId(dish.id);
    setTimeout(() => setJustAddedId((curr) => (curr === dish.id ? null : curr)), 950);
  };

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && MENU_CATEGORIES.some((c) => c.id === paramCat)) {
      onSelectCategory(paramCat);
    }
  }, [searchParams, onSelectCategory]);

  const handleCategoryChange = (catId) => {
    onSelectCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (dietFilter === 'Vegetarian' && !item.dietary.includes('Vegetarian')) return false;
      if (dietFilter === 'Vegan' && !item.dietary.includes('Vegan')) return false;
      if (dietFilter === 'Gluten-Free' && !item.dietary.includes('Gluten-Free')) return false;
      if (dietFilter === "Chef's Special" && !item.dietary.includes("Chef's Special")) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [menuItems, selectedCategory, dietFilter, searchQuery]);

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* 1. HD Slider Page Hero */}
      <FullPageHero
        videoSrc="/videos/hero-menu.mp4"
        poster="/images/butter-chicken.jpg"
        pageLabel="Menu"
        eyebrow="Ocean City Kitchen • Fresh Daily"
        titlePrefix="Explore Our"
        titleHighlight="Menu"
        subtitle="From smoky clay-oven tandoor skewers to slow-simmered coastal curries and saffron biryanis — customize your exact spice level and add to cart in one tap."
      >
        <div className="flex flex-wrap gap-2">
          {promos.slice(0, 3).map((p) => (
            <span
              key={p.code}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-[#F3C969]/40 text-xs font-semibold text-[#F8E28E]"
            >
              <Tag className="w-3 h-3" /> {p.code}
            </span>
          ))}
        </div>
      </FullPageHero>

      {/* 2. Full Filterable Menu Grid */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        {/* Search + Dietary Filter Row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#7D6E62] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search biryani, tikka, momo, naan..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E2D6C5] text-sm text-[#1A1412] placeholder-[#8A7B6E] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C4161C]/30 focus:border-[#C4161C]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <SlidersHorizontal className="w-4 h-4 text-[#7D6E62] shrink-0 mr-1" />
            {['All', 'Vegetarian', 'Vegan', 'Gluten-Free', "Chef's Special"].map((tag) => {
              const active = dietFilter === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setDietFilter(tag)}
                  className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#16100D] text-[#E8C96A] border-[#16100D] shadow'
                      : 'bg-white text-[#4E4239] border-[#E4D8C7] hover:border-[#C4161C] hover:text-[#C4161C]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8">
          {MENU_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`relative shrink-0 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-[#3A2F28] hover:text-[#C4161C] bg-white border border-[#E7DAC8]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeMenuPageTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9E1116] shadow-[0_8px_20px_rgba(196,22,28,0.28)]"
                  />
                )}
                <span className="relative z-10">{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Floating Circular-Accent Dish Grid with Staggered Scroll Entrance */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((dish, idx) => {
              const isVeg = dish.dietary.includes('Vegetarian');
              const isSoldOut = !dish.active;
              return (
                <motion.div
                  layout
                  key={dish.id}
                  initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
                  transition={{
                    duration: 0.48,
                    delay: (idx % 4) * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={isSoldOut ? undefined : { y: -8 }}
                  onClick={() => !isSoldOut && onOpenFoodModal(dish)}
                  className={`relative group bg-white rounded-[28px] overflow-hidden border border-[#ECE2D4] shadow-[0_10px_30px_rgba(26,20,18,0.06)] p-4 flex flex-col transition-shadow ${
                    isSoldOut
                      ? 'opacity-60 grayscale cursor-not-allowed'
                      : 'hover:shadow-[0_22px_48px_rgba(26,20,18,0.14)] cursor-pointer'
                  }`}
                >
                  {/* Diagonal light sheen sweep on hover */}
                  {!isSoldOut && (
                    <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-12 z-10" />
                  )}

                  {/* Crisp Elevated Dish Image (smooth zoom, zero spin) */}
                  <div className="relative flex justify-center pt-1 pb-3">
                    <div className="relative w-44 h-44 rounded-full p-2 bg-gradient-to-br from-[#FBF6EC] to-[#EFE5D5] shadow-[0_14px_30px_rgba(26,20,18,0.13)] ring-1 ring-[#E7DAC6] group-hover:ring-[#D4AF37] overflow-hidden transition-all duration-300">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        loading="lazy"
                        className="w-full h-full object-cover rounded-full group-hover:scale-112 transition-transform duration-700 ease-out"
                      />
                      {isSoldOut && (
                        <div className="absolute inset-0 rounded-full bg-black/55 flex items-center justify-center">
                          <span className="px-3 py-1 rounded-full bg-white text-[#1A1412] text-[10px] font-bold uppercase">
                            Unavailable
                          </span>
                        </div>
                      )}
                    </div>

                    {dish.dietary.includes("Chef's Special") && (
                      <span className="absolute top-1 left-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#16100D]/90 text-[#E8C96A] text-[10px] font-bold uppercase tracking-wider shadow">
                        <Sparkles className="w-3 h-3" /> Chef’s
                      </span>
                    )}

                    <span className="absolute top-1 right-1 px-2.5 py-1 rounded-full bg-white text-[11px] font-bold text-[#1A1412] shadow border border-[#ECE2D4] inline-flex items-center gap-1">
                      <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                      {dish.rating.toFixed(1)}
                    </span>
                  </div>

                  <div className="flex flex-col flex-1 text-center pt-1">
                    <div className="flex items-center justify-center gap-2">
                      <DietaryDot isVeg={isVeg} />
                      <h3 className="font-serif-display text-lg font-bold text-[#1A1412] truncate group-hover:text-[#C4161C] transition-colors">
                        {dish.name}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs text-[#665B53] leading-relaxed line-clamp-2 flex-1">
                      {dish.description}
                    </p>

                    <div className="mt-3 flex items-center justify-center gap-2.5 text-[11px] text-[#7A6B5F] font-medium">
                      <SpiceFlames level={dish.spiceDefault} />
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {dish.prepTime}
                      </span>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F2E9DD] flex items-center justify-between gap-2">
                      <span className="font-extrabold text-base text-[#C4161C]">
                        ${dish.price.toFixed(2)}
                      </span>

                      <motion.button
                        whileHover={isSoldOut ? undefined : { scale: 1.05 }}
                        whileTap={isSoldOut ? undefined : { scale: 0.92 }}
                        disabled={isSoldOut}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickAddFeedback(dish);
                        }}
                        className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold transition-all min-w-[78px] justify-center ${
                          isSoldOut
                            ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                            : justAddedId === dish.id
                            ? 'bg-[#4D8C22] text-white cursor-pointer shadow-md'
                            : 'bg-[#16100D] hover:bg-[#C4161C] text-white cursor-pointer shadow-sm'
                        }`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {justAddedId === dish.id ? (
                            <motion.span
                              key="added"
                              initial={{ scale: 0.7, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.7, opacity: 0 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" /> Added
                            </motion.span>
                          ) : (
                            <motion.span
                              key="add"
                              initial={{ scale: 0.85, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.85, opacity: 0 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Plus className="w-3.5 h-3.5" /> Add
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#ECE2D4]">
            <p className="font-serif-display text-xl text-[#1A1412] font-semibold">
              No dishes match that filter
            </p>
            <button
              onClick={() => {
                handleCategoryChange('all');
                setDietFilter('All');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#C4161C] text-white text-sm font-semibold cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
