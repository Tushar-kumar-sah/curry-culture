import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { MENU_CATEGORIES } from '../data/restaurantData';
import { SectionHeading } from './ui/MotionPrimitives';

const CATEGORY_META = {
  starters: {
    rank: 'Chapter 01 · Crispy Beginnings',
    arcColor: '#F3D6AE',
    badgeBg: '#E69F45',
    badgeText: '#1A120D',
    tagline: 'Hand-pleated Himalayan momos, flaky potato samosas & garlic-glazed cauliflower.',
  },
  tandoor: {
    rank: 'Chapter 02 · 700°F Clay Oven',
    arcColor: '#F2C4C4',
    badgeBg: '#DC2626',
    badgeText: '#FFFFFF',
    tagline: 'Overnight yogurt-marinated meats and artisanal paneer seared over live embers.',
  },
  vegetarian: {
    rank: 'Chapter 03 · Garden Harvest',
    arcColor: '#CDE4C2',
    badgeBg: '#4D8C22',
    badgeText: '#FFFFFF',
    tagline: 'Velvety spinach curries, smoky roasted eggplant & heirloom chickpea masala.',
  },
  curries: {
    rank: 'Chapter 04 · Slow-Simmered',
    arcColor: '#F4CEBC',
    badgeBg: '#C4161C',
    badgeText: '#FFFFFF',
    tagline: 'Silky makhani, fiery coastal Goan lamb, and aromatic bone-in slow-braised classics.',
  },
  biryani: {
    rank: 'Chapter 05 · Dum Handi Crown',
    arcColor: '#F5DFB0',
    badgeBg: '#D4AF37',
    badgeText: '#1A120D',
    tagline: 'Aged basmati sealed under saffron steam with caramelized shallots, mint & tender meat.',
  },
  breads: {
    rank: 'Chapter 06 · Blistered Fresh',
    arcColor: '#E8D9C5',
    badgeBg: '#A9831C',
    badgeText: '#FFFFFF',
    tagline: 'Hand-stretched flatbreads slapped onto scorching clay walls and brushed with ghee.',
  },
  rice: {
    rank: 'Chapter 07 · Aromatic Accompaniments',
    arcColor: '#EDE1B8',
    badgeBg: '#C99A2E',
    badgeText: '#1A120D',
    tagline: 'Fluffy saffron-kissed jeera pulao cooked with whole cumin, sweet peas & toasted nuts.',
  },
  desserts: {
    rank: 'Chapter 08 · Sweet Finale',
    arcColor: '#F1CDD2',
    badgeBg: '#B91C4A',
    badgeText: '#FFFFFF',
    tagline: 'Warm khoya gulab jamun steeped in fragrant green cardamom and rosewater syrup.',
  },
  beverages: {
    rank: 'Chapter 09 · Chilled & Lush',
    arcColor: '#F8DF9E',
    badgeBg: '#D98E04',
    badgeText: '#1A120D',
    tagline: 'House-churned Alphonso mango lassi crafted from ripe fruit and cool creamy yogurt.',
  },
};

/**
 * Interactive orbital-arc category explorer (Video 2 motion)
 * styled in The Curry Culture's warm cream, crimson & gold design.
 */
export default function OrbitalCategoryExplorer({
  menuItems,
  onNavigateCategory,
  onOpenFoodModal,
}) {
  const categories = MENU_CATEGORIES.filter((c) => c.id !== 'all');
  const [[activeIdx, direction], setActive] = useState([4, 1]); // Start on Biryani (center showcase)
  const [panelTab, setPanelTab] = useState('overview');
  const stripRef = useRef(null);

  const current = categories[activeIdx] || categories[0];
  const meta = CATEGORY_META[current.id] || CATEGORY_META.curries;
  const catDishes = menuItems.filter((m) => m.category === current.id);
  const avgRating = catDishes.length
    ? (catDishes.reduce((sum, d) => sum + d.rating, 0) / catDishes.length).toFixed(1)
    : '4.8';

  const centerBowl = (idx, behavior = 'smooth') => {
    const container = stripRef.current;
    const btn = container?.children?.[idx];
    if (!container || !btn) return;
    const targetLeft = btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
    try {
      container.scrollTo({ left: Math.max(0, targetLeft), behavior });
    } catch {
      container.scrollLeft = Math.max(0, targetLeft);
    }
  };

  useEffect(() => {
    centerBowl(activeIdx, 'auto');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectCategory = (nextIdx) => {
    const wrapped = (nextIdx + categories.length) % categories.length;
    if (wrapped === activeIdx) return;
    setActive([wrapped, wrapped > activeIdx ? 1 : -1]);
    centerBowl(wrapped, 'smooth');
  };

  return (
    <section className="relative overflow-hidden bg-[#FDFBF7] pt-16 sm:pt-20 pb-14 sm:pb-18">
      {/* Giant Morphing Orbital Curved Arc (Video 2 signature background!) */}
      <motion.div
        aria-hidden="true"
        animate={{ borderColor: meta.arcColor }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -top-[18%] sm:-top-[36%] -left-[35%] sm:-left-[12%] w-[520px] h-[520px] sm:w-[880px] sm:h-[880px] rounded-full border-[34px] sm:border-[72px] opacity-35 sm:opacity-75"
      />
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: meta.arcColor }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -bottom-24 right-[-6%] w-[360px] h-[360px] rounded-full opacity-22 blur-3xl"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          prefix="Explore Our"
          highlight="Menu"
          subtitle="Click any rotating bowl category to preview signature dishes, ratings, and jump straight to the menu."
        />

        {/* Main Orbital Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* LEFT: Arc-Sweeping Rotating Overhead Category Bowl */}
          <div className="lg:col-span-4 flex items-center justify-center relative min-h-[250px] sm:min-h-[320px]">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.button
                key={current.id}
                type="button"
                custom={direction}
                onClick={() => onNavigateCategory(current.id)}
                initial={{
                  opacity: 0,
                  rotate: direction > 0 ? -75 : 75,
                  x: direction > 0 ? -64 : 64,
                  y: -36,
                  scale: 0.78,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  x: 0,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: direction > 0 ? 35 : -35,
                  scale: 0.88,
                  transition: { duration: 0.18, ease: [0.4, 0, 1, 1] },
                }}
                transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-[300px] lg:h-[300px] rounded-full p-2.5 bg-white shadow-[0_26px_60px_rgba(26,20,18,0.18)] ring-2 ring-[#E7DAC6] hover:ring-[#D4AF37] overflow-hidden cursor-pointer group transition-colors"
                aria-label={`Open ${current.name} menu`}
              >
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-full h-full object-cover rounded-full transition-transform duration-700 group-hover:scale-110"
                />
              </motion.button>
            </AnimatePresence>
          </div>

          {/* CENTER: Masked Stacked Category Headline + CTA */}
          <div className="lg:col-span-5 text-center lg:text-left space-y-4">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`cat-head-${current.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.14 } }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#E7DAC6] shadow-sm text-[11px] font-bold text-[#A9831C]">
                  <Sparkles className="w-3 h-3 text-[#C4161C]" />
                  <span>{meta.rank}</span>
                </span>

                <h3 className="font-serif-display font-extrabold tracking-tight leading-[1.0] text-[#1A1412]">
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                      className="block text-4xl sm:text-5xl lg:text-[3.35rem]"
                    >
                      {current.name.split(' ')[0]}
                    </motion.span>
                  </span>
                  {current.name.includes(' ') && (
                    <span className="block overflow-hidden">
                      <motion.span
                        initial={{ y: '100%' }}
                        animate={{ y: '0%' }}
                        transition={{ duration: 0.48, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                        className="block italic text-[#C4161C] text-4xl sm:text-5xl lg:text-[3.35rem]"
                      >
                        {current.name.split(' ').slice(1).join(' ')}
                      </motion.span>
                    </span>
                  )}
                </h3>

                <p className="text-sm text-[#5C4E43] leading-relaxed max-w-md mx-auto lg:mx-0">
                  {meta.tagline}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => onNavigateCategory(current.id)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white text-xs sm:text-sm font-bold shadow-[0_10px_24px_rgba(196,22,28,0.28)] cursor-pointer group"
                  >
                    <span>Explore {current.shortName}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                  <span className="text-xs font-semibold text-[#7A6B5F] inline-flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5 text-[#C4161C]" />
                    {catDishes.length} {catDishes.length === 1 ? 'dish' : 'dishes'} available
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Glass Overview / Top Dishes Card with Morphing Rating Badge */}
          <div className="lg:col-span-3">
            <div className="bg-white/94 backdrop-blur-xl rounded-[28px] p-5 shadow-[0_20px_50px_rgba(26,20,18,0.10)] border border-[#ECE2D4]">
              <div className="flex items-center gap-5 border-b border-[#F2E9DD] pb-3 mb-4">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'dishes', label: 'Top Dishes' },
                ].map((t) => {
                  const active = panelTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPanelTab(t.id)}
                      className={`relative text-xs font-bold pb-3 -mb-[13px] transition-colors cursor-pointer ${
                        active ? 'text-[#C4161C]' : 'text-[#8A7B6E] hover:text-[#1A1412]'
                      }`}
                    >
                      {t.label}
                      {active && (
                        <motion.span
                          layoutId="catExplorerTab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C4161C]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence initial={false} mode="wait">
                {panelTab === 'overview' ? (
                  <motion.div
                    key={`cat-ov-${current.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28 }}
                    className="space-y-3.5"
                  >
                    <motion.div
                      animate={{ backgroundColor: meta.badgeBg, color: meta.badgeText }}
                      transition={{ duration: 0.5 }}
                      className="inline-flex items-baseline gap-1 px-4 py-2 rounded-2xl shadow-md"
                    >
                      <span className="font-manrope text-3xl font-extrabold tabular-nums leading-none">
                        {avgRating}
                      </span>
                      <span className="text-[11px] font-bold opacity-85">/5 avg</span>
                    </motion.div>

                    <p className="text-xs text-[#5C4E43] leading-relaxed">
                      {meta.tagline}
                    </p>

                    <div className="pt-2 border-t border-[#F2E9DD] space-y-1.5">
                      {catDishes.slice(0, 2).map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => onOpenFoodModal(d)}
                          className="w-full flex items-center justify-between text-xs py-1 text-left hover:text-[#C4161C] transition-colors cursor-pointer"
                        >
                          <span className="font-semibold text-[#1A1412] truncate pr-2">
                            {d.name}
                          </span>
                          <span className="font-bold text-[#C4161C] tabular-nums shrink-0">
                            ${d.price.toFixed(2)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`cat-dishes-${current.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28 }}
                    className="space-y-2.5"
                  >
                    {catDishes.slice(0, 3).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => onOpenFoodModal(d)}
                        className="w-full flex items-center gap-3 p-1.5 rounded-xl hover:bg-[#FAF5EC] transition-colors text-left cursor-pointer group"
                      >
                        <img
                          src={d.image}
                          alt={d.name}
                          className="w-10 h-10 rounded-full object-cover ring-1 ring-[#E7DAC6] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-[#1A1412] group-hover:text-[#C4161C] truncate">
                            {d.name}
                          </div>
                          <div className="text-[10px] text-[#7A6B5F]">
                            {d.prepTime} · {d.spiceDefault}
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-[#C4161C] tabular-nums shrink-0">
                          ${d.price.toFixed(2)}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Circular Bowls Strip with Floating layoutId Active Selector Card */}
        <div className="mt-10 relative flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => selectCategory(activeIdx - 1)}
            aria-label="Previous category"
            className="shrink-0 w-10 h-10 rounded-full bg-white shadow-lg border border-[#E7DAC6] flex items-center justify-center text-[#1A1412] hover:bg-[#C4161C] hover:text-white transition-all cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={stripRef}
            className="flex-1 flex items-stretch gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-3 px-1 snap-x snap-mandatory"
          >
            {categories.map((cat, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectCategory(idx)}
                  className="snap-center shrink-0 relative w-[92px] sm:w-[122px] flex flex-col items-center py-2.5 sm:py-3 px-1.5 sm:px-2 rounded-2xl cursor-pointer group focus:outline-none"
                >
                  {active && (
                    <motion.span
                      layoutId="exploreActiveBowlCard"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-2xl bg-white shadow-[0_14px_34px_rgba(26,20,18,0.12)] ring-2 ring-[#D4AF37]/70"
                    />
                  )}
                  <span
                    className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-white shadow-md ring-1 overflow-hidden transition-all duration-300 ${
                      active
                        ? 'ring-[#C4161C] scale-105'
                        : 'ring-[#ECE2D4] group-hover:ring-[#D4AF37]'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
                    />
                  </span>
                  <span
                    className={`relative z-10 mt-2.5 text-xs font-bold text-center leading-tight transition-colors ${
                      active ? 'text-[#C4161C]' : 'text-[#241C18] group-hover:text-[#C4161C]'
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => selectCategory(activeIdx + 1)}
            aria-label="Next category"
            className="shrink-0 w-10 h-10 rounded-full bg-white shadow-lg border border-[#E7DAC6] flex items-center justify-center text-[#1A1412] hover:bg-[#C4161C] hover:text-white transition-all cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
