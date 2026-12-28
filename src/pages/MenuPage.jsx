import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Check, X } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/restaurantData';
import OrbitalMenuShowcase from '../components/OrbitalMenuShowcase';
import {
  SpiceFlames,
  DietaryDot,
  EASE_EDITORIAL,
} from '../components/ui/MotionPrimitives';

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

  const activeCategoryName =
    MENU_CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'All Dishes';

  return (
    <div className="bg-[#F6F1E9] min-h-screen">
      {/* 1. Video 2 Interactive Orbital Arc Menu Switcher */}
      <OrbitalMenuShowcase
        menuItems={menuItems}
        onOpenFoodModal={onOpenFoodModal}
        onQuickAdd={onQuickAdd}
        compact
      />

      {/* Quiet Promo Codes Strip */}
      <div className="bg-[#120D0A] text-[#D6B87A] py-3 border-b border-[#F6F1E9]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[10px] sm:text-[11px] uppercase tracking-[0.24em]">
          <span className="text-stone-400">Active Codes</span>
          {promos.slice(0, 3).map((p, idx) => (
            <span key={p.code} className="inline-flex items-center gap-5">
              <span>
                <strong className="text-[#F6F1E9] font-semibold">{p.code}</strong>
              </span>
              {idx < 2 && <span className="text-stone-600">·</span>}
            </span>
          ))}
        </div>
      </div>

      {/* 2. Sticky Hairline Category Navigation */}
      <div className="sticky top-[56px] sm:top-[60px] z-30 bg-[#F6F1E9]/95 backdrop-blur-md border-b border-[#18120F]/14">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar">
            {MENU_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative shrink-0 py-4 text-[11px] sm:text-[12px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-[#8C1D22]' : 'text-[#5A4E44] hover:text-[#18120F]'
                  }`}
                >
                  <span>{cat.shortName}</span>
                  {active && (
                    <motion.span
                      layoutId="activeMenuUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#8C1D22]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline-block text-[11px] uppercase tracking-[0.2em] text-[#75685D] shrink-0 tabular-nums">
            {filteredItems.length} {filteredItems.length === 1 ? 'Dish' : 'Dishes'}
          </span>
        </div>
      </div>

      {/* 3. Filter Row + Open-Canvas Editorial Dish Grid */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        {/* Minimal Search & Dietary Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-12 border-b border-[#18120F]/14">
          <div className="relative flex-1 max-w-md flex items-center border-b border-[#18120F]/25 focus-within:border-[#8C1D22] transition-colors">
            <Search className="w-4 h-4 text-[#75685D] shrink-0" strokeWidth={1.6} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search biryani, tikka, momo, naan..."
              aria-label="Search menu dishes"
              className="w-full px-3 py-2.5 bg-transparent text-sm text-[#18120F] placeholder-[#8A7C70] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="p-1 text-[#75685D] hover:text-[#18120F] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-1">
            {['All', 'Vegetarian', 'Vegan', 'Gluten-Free', "Chef's Special"].map((tag) => {
              const active = dietFilter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setDietFilter(tag)}
                  className={`shrink-0 text-[11px] uppercase tracking-[0.2em] pb-1 border-b transition-colors cursor-pointer ${
                    active
                      ? 'text-[#8C1D22] border-[#8C1D22] font-semibold'
                      : 'text-[#6A5C52] border-transparent hover:text-[#18120F]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Chapter Header */}
        <div className="mb-10 flex items-baseline justify-between gap-4">
          <h2 className="font-serif-display text-3xl sm:text-4xl font-normal text-[#18120F]">
            {activeCategoryName}
          </h2>
          <span className="md:hidden text-xs text-[#75685D] tabular-nums">
            {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
          </span>
        </div>

        {/* Editorial 3-Column Open-Canvas Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-14"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((dish, idx) => {
              const isVeg = dish.dietary.includes('Vegetarian');
              const isSoldOut = !dish.active;
              const added = justAddedId === dish.id;
              return (
                <motion.article
                  layout
                  key={dish.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{
                    duration: 0.44,
                    delay: Math.min((idx % 6) * 0.04, 0.2),
                    ease: EASE_EDITORIAL,
                  }}
                  onClick={() => !isSoldOut && onOpenFoodModal(dish)}
                  className={`group flex flex-col ${
                    isSoldOut ? 'opacity-55 grayscale cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  {/* Crisp Borderless Aspect 4:3 Photography */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8E0D2]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading={idx < 9 ? 'eager' : 'lazy'}
                      decoding="auto"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#120D0A]/0 group-hover:bg-[#120D0A]/14 transition-colors duration-500" />
                    {dish.dietary.includes("Chef's Special") && !isSoldOut && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#120D0A]/80 backdrop-blur-sm text-[#D6B87A] text-[10px] uppercase tracking-[0.2em]">
                        Chef’s Selection
                      </span>
                    )}
                    {isSoldOut && (
                      <div className="absolute inset-0 bg-[#120D0A]/60 flex items-center justify-center">
                        <span className="px-4 py-1.5 bg-[#F6F1E9] text-[#18120F] text-[10px] uppercase tracking-[0.24em] font-semibold">
                          Sold Out
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Editorial Ledger Body */}
                  <div className="pt-5 pb-4 border-b border-[#18120F]/14 flex flex-col flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <DietaryDot isVeg={isVeg} />
                        <h3 className="font-serif-display text-2xl font-medium text-[#18120F] group-hover:text-[#8C1D22] transition-colors truncate">
                          {dish.name}
                        </h3>
                      </div>
                      <span className="font-serif-display text-xl text-[#18120F] tabular-nums shrink-0">
                        ${dish.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[13px] text-[#5A4E44] leading-relaxed line-clamp-2 flex-1">
                      {dish.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#75685D]">
                        <SpiceFlames level={dish.spiceDefault} showLabel />
                        <span>·</span>
                        <span className="tabular-nums">{dish.prepTime}</span>
                      </div>

                      <button
                        type="button"
                        disabled={isSoldOut}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickAddFeedback(dish);
                        }}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-medium transition-colors min-w-[82px] justify-center ${
                          isSoldOut
                            ? 'bg-[#DDD5C8] text-[#75685D] cursor-not-allowed'
                            : added
                            ? 'bg-[#3E6B24] text-[#F6F1E9] cursor-pointer'
                            : 'bg-[#18120F] hover:bg-[#8C1D22] text-[#F6F1E9] cursor-pointer'
                        }`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {added ? (
                            <motion.span
                              key="added"
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" /> Added
                            </motion.span>
                          ) : (
                            <motion.span
                              key="add"
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Plus className="w-3.5 h-3.5" /> Add
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-24 border-y border-[#18120F]/14">
            <p className="font-serif-display text-3xl text-[#18120F]">
              No dishes match your selection
            </p>
            <p className="mt-2 text-sm text-[#6A5C52]">
              Try clearing your search or choosing another dietary filter.
            </p>
            <button
              type="button"
              onClick={() => {
                handleCategoryChange('all');
                setDietFilter('All');
                setSearchQuery('');
              }}
              className="mt-6 px-6 py-3 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] text-[11px] uppercase tracking-[0.2em] font-medium cursor-pointer transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
