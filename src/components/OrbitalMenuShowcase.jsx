import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Heart,
  SlidersHorizontal,
  Clock,
  Check,
} from 'lucide-react';
import { DietaryDot, SpiceFlames, EASE_EDITORIAL } from './ui/MotionPrimitives';

const ORBITAL_DISHES = [
  {
    id: 'chicken-biryani',
    rank: '#1 Most loved dish',
    titleLines: ['CHICKEN', 'BIRYANI'],
    chef: 'Chef Suresh Nair',
    chefRole: 'Head Dum & Rice Master',
    chefNote:
      'Long-grain aged basmati sealed beneath saffron steam, caramelized shallots, and tender bone-in spiced chicken.',
    ingredients: ['Aged Basmati', 'Kashmiri Saffron', 'Fresh Mint', 'Crispy Shallots', 'Whole Cardamom'],
    arcColor: '#ECCDB6',
    badgeBg: '#E69F59',
    badgeText: '#1A120D',
    image: '/images/hero-biryani-full.jpg',
    likes: 320,
  },
  {
    id: 'butter-chicken',
    rank: '#2 Signature classic',
    titleLines: ['BUTTER', 'CHICKEN'],
    chef: 'Chef Ravi Patel',
    chefRole: 'Culinary Director',
    chefNote:
      'Char-grilled chicken tikka folded gently into a velvety heirloom tomato-butter makhani reduction with kasuri methi.',
    ingredients: ['Char-Grilled Tikka', 'Heirloom Tomato', 'Cultured Butter', 'Kasuri Methi', 'Green Cardamom'],
    arcColor: '#E9C8C7',
    badgeBg: '#E88B98',
    badgeText: '#1A120D',
    image: '/images/hero-butter-full.jpg',
    likes: 274,
  },
  {
    id: 'palak-paneer',
    rank: '#3 Garden vegetarian',
    titleLines: ['PALAK', 'PANEER'],
    chef: 'Chef Meera Singh',
    chefRole: 'Vegetarian Kitchen Lead',
    chefNote:
      'Blanched garden spinach tempered with golden garlic and cumin, studded with delicate house-seared paneer cubes.',
    ingredients: ['Garden Spinach', 'House Paneer', 'Roasted Garlic', 'Toasted Cumin', 'Light Cream'],
    arcColor: '#CFE0CC',
    badgeBg: '#99C78F',
    badgeText: '#141A12',
    image: '/images/palak-paneer.jpg',
    likes: 215,
  },
  {
    id: 'lamb-goan-curry',
    rank: '#4 Coastal spice favorite',
    titleLines: ['LAMB GOAN', 'CURRY'],
    chef: 'Chef Suresh Nair',
    chefRole: 'Head Dum & Spice Master',
    chefNote:
      'Slow-braised tender lamb simmered in roasted Kashmiri chili, tangy coastal tamarind, and aromatic curry leaves.',
    ingredients: ['Tender Lamb', 'Kashmiri Chili', 'Tamarind Pulp', 'Curry Leaves', 'Roasted Coriander'],
    arcColor: '#EAD7B5',
    badgeBg: '#E0AC52',
    badgeText: '#1A120D',
    image: '/images/lamb-goan-curry.jpg',
    likes: 184,
  },
  {
    id: 'chicken-momo',
    rank: '#5 Guest-favorite starter',
    titleLines: ['CHICKEN', 'MOMO'],
    chef: 'Chef Meera Singh',
    chefRole: 'Starter & Tandoor Specialist',
    chefNote:
      'Hand-pleated Himalayan dumplings steamed to order with spiced chicken, ginger, and scallions beside twin house chutneys.',
    ingredients: ['Hand-Pleated Dough', 'Spiced Chicken', 'Fresh Ginger', 'Scallions', 'Roasted Tomato Chutney'],
    arcColor: '#D6D9E4',
    badgeBg: '#9CAAD0',
    badgeText: '#14161A',
    image: '/images/chicken-momo.jpg',
    likes: 262,
  },
];

/**
 * Video 2-inspired interactive radial orbital dish switcher:
 * - Morphing curved orbital color arc behind the top-left overhead plate
 * - Smooth rotational arc entrance/exit when switching dishes
 * - Stacked masked display title + Customize & Add actions
 * - Floating layoutId thumbnail selector strip
 * - Glass right card with Overview / Ingredients tabs & morphing rating badge
 */
export default function OrbitalMenuShowcase({
  menuItems,
  onOpenFoodModal,
  onQuickAdd,
  compact = false,
}) {
  const slides = ORBITAL_DISHES.map((meta) => {
    const dish = menuItems.find((m) => m.id === meta.id);
    return dish ? { meta, dish } : null;
  }).filter(Boolean);

  const [[activeIdx, direction], setActive] = useState([0, 1]);
  const [cardTab, setCardTab] = useState('overview');
  const [likedIds, setLikedIds] = useState({});
  const [justAdded, setJustAdded] = useState(false);

  if (!slides.length) return null;

  const current = slides[activeIdx];
  const { meta, dish } = current;
  const isVeg = dish.dietary.includes('Vegetarian');
  const isLiked = !!likedIds[dish.id];

  const selectSlide = (nextIdx) => {
    const wrapped = (nextIdx + slides.length) % slides.length;
    if (wrapped === activeIdx) return;
    setActive([wrapped, wrapped > activeIdx ? 1 : -1]);
  };

  const handleAdd = () => {
    onQuickAdd(dish);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <section
      className={`relative overflow-hidden bg-[#F2EFEA] text-[#18120F] border-y border-[#18120F]/10 ${
        compact ? 'pt-24 sm:pt-28 pb-14 sm:pb-16' : 'py-16 sm:py-24'
      }`}
    >
      {/* Giant Morphing Orbital Curved Arc (Video 2 signature background!) */}
      <motion.div
        aria-hidden="true"
        animate={{ borderColor: meta.arcColor }}
        transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
        className="pointer-events-none absolute -top-[42%] -left-[22%] sm:-left-[10%] w-[640px] h-[640px] sm:w-[920px] sm:h-[920px] rounded-full border-[52px] sm:border-[76px] opacity-85"
      />
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: meta.arcColor }}
        transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
        className="pointer-events-none absolute -bottom-28 right-[-8%] w-[420px] h-[420px] rounded-full opacity-22 blur-3xl"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT: Rotating Arc-Sweep Overhead Plate */}
          <div className="lg:col-span-4 flex items-center justify-center relative min-h-[290px] sm:min-h-[380px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.button
                key={dish.id}
                type="button"
                custom={direction}
                onClick={() => onOpenFoodModal(dish)}
                initial={{
                  opacity: 0,
                  rotate: direction > 0 ? -75 : 75,
                  x: direction > 0 ? -70 : 70,
                  y: -40,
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
                  rotate: direction > 0 ? 75 : -75,
                  x: direction > 0 ? -60 : 60,
                  y: 50,
                  scale: 0.76,
                }}
                transition={{ duration: 0.68, ease: EASE_EDITORIAL }}
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[345px] lg:h-[345px] rounded-full p-2.5 bg-white shadow-[0_32px_68px_rgba(24,18,15,0.22)] ring-1 ring-black/5 overflow-hidden cursor-pointer group"
                aria-label={`Customize ${dish.name}`}
              >
                <img
                  src={meta.image}
                  alt={dish.name}
                  className="w-full h-full object-cover rounded-full transition-transform duration-700 group-hover:scale-108"
                />
              </motion.button>
            </AnimatePresence>
          </div>

          {/* CENTER: Stacked Display Title + Actions + Sliding Thumbnail Strip */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${dish.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                className="space-y-3"
              >
                <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.14em] text-[#5A4E44]">
                  <DietaryDot isVeg={isVeg} />
                  <span>{meta.rank}</span>
                </div>

                <h2 className="font-sans font-extrabold uppercase tracking-[-0.03em] leading-[0.94] text-[#18120F]">
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
                      className="block text-4xl sm:text-5xl lg:text-[3.4rem]"
                    >
                      {meta.titleLines[0]}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.52, delay: 0.06, ease: EASE_EDITORIAL }}
                      className="block text-4xl sm:text-5xl lg:text-[3.4rem]"
                    >
                      {meta.titleLines[1]}
                    </motion.span>
                  </span>
                </h2>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenFoodModal(dish)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#18120F] hover:text-[#8C1D22] transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Customize</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      justAdded
                        ? 'bg-[#3E6B24] text-[#F6F1E9]'
                        : 'bg-[#18120F] hover:bg-[#8C1D22] text-[#F6F1E9]'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> Order · ${dish.price.toFixed(2)}
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Sliding Dish Thumbnail Selector Strip with Floating layoutId Card */}
            <div className="pt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectSlide(activeIdx - 1)}
                aria-label="Previous dish"
                className="shrink-0 w-8 h-8 rounded-full bg-white/80 hover:bg-[#18120F] hover:text-white border border-black/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex-1 grid grid-cols-5 gap-1.5 sm:gap-2">
                {slides.map((s, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={s.dish.id}
                      type="button"
                      onClick={() => selectSlide(idx)}
                      className="relative flex flex-col items-center py-2.5 px-1 rounded-2xl cursor-pointer group focus:outline-none"
                    >
                      {active && (
                        <motion.span
                          layoutId="orbitalActiveThumb"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-2xl bg-white shadow-[0_12px_28px_rgba(24,18,15,0.12)] ring-1 ring-black/6"
                        />
                      )}
                      <span className="relative z-10 w-11 h-11 sm:w-13 sm:h-13 rounded-full overflow-hidden shadow-md ring-1 ring-black/10">
                        <img
                          src={s.meta.image}
                          alt={s.dish.name}
                          className={`w-full h-full object-cover transition-transform duration-300 ${
                            active ? 'scale-105' : 'opacity-80 group-hover:opacity-100 group-hover:scale-105'
                          }`}
                        />
                      </span>
                      <span
                        className={`relative z-10 mt-2 text-[9px] sm:text-[10px] font-semibold leading-tight text-center line-clamp-2 ${
                          active ? 'text-[#18120F]' : 'text-[#6A5C52]'
                        }`}
                      >
                        {s.dish.name.split(' ').slice(0, 2).join(' ')}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => selectSlide(activeIdx + 1)}
                aria-label="Next dish"
                className="shrink-0 w-8 h-8 rounded-full bg-white/80 hover:bg-[#18120F] hover:text-white border border-black/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT: Glass Overview / Ingredients Panel with Morphing Rating Badge */}
          <div className="lg:col-span-3">
            <div className="bg-white/78 backdrop-blur-xl rounded-[26px] p-5 sm:p-6 shadow-[0_24px_56px_rgba(24,18,15,0.10)] ring-1 ring-black/6">
              {/* Animated Underline Tabs */}
              <div className="flex items-center gap-6 border-b border-black/8 pb-3 mb-5">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'ingredients', label: 'Ingredients' },
                ].map((t) => {
                  const active = cardTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setCardTab(t.id)}
                      className={`relative text-xs font-semibold pb-3 -mb-[13px] transition-colors cursor-pointer ${
                        active ? 'text-[#18120F]' : 'text-[#8C7E73] hover:text-[#18120F]'
                      }`}
                    >
                      {t.label}
                      {active && (
                        <motion.span
                          layoutId="orbitalCardTab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#18120F]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {cardTab === 'overview' ? (
                  <motion.div
                    key={`ov-${dish.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="space-y-4"
                  >
                    {/* Morphing Color Rating Square Badge (Video 2 signature detail!) */}
                    <motion.div
                      animate={{ backgroundColor: meta.badgeBg, color: meta.badgeText }}
                      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                      className="inline-flex items-baseline gap-1 px-4 py-2.5 rounded-2xl shadow-sm"
                    >
                      <span className="font-sans text-3xl font-extrabold tabular-nums leading-none">
                        {dish.rating.toFixed(1)}
                      </span>
                      <span className="text-[11px] font-semibold opacity-75">/5</span>
                    </motion.div>

                    <div>
                      <div className="font-sans font-bold text-base text-[#18120F]">
                        {meta.chef}
                      </div>
                      <div className="text-[11px] text-[#75685D]">{meta.chefRole}</div>
                    </div>

                    <p className="text-xs text-[#4A3F37] leading-relaxed">
                      {meta.chefNote}
                    </p>

                    <div className="pt-3 border-t border-black/8 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          setLikedIds((prev) => ({ ...prev, [dish.id]: !prev[dish.id] }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A3F37] hover:text-[#8C1D22] transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isLiked ? 'fill-[#8C1D22] text-[#8C1D22]' : ''
                          }`}
                        />
                        <span className="tabular-nums">
                          {meta.likes + (isLiked ? 1 : 0)} likes
                        </span>
                      </button>

                      <span className="inline-flex items-center gap-1 text-[11px] text-[#75685D]">
                        <Clock className="w-3.5 h-3.5" /> {dish.prepTime}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`ing-${dish.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#75685D]">
                        Spice Level
                      </span>
                      <SpiceFlames level={dish.spiceDefault} showLabel />
                    </div>

                    <ul className="space-y-2 border-t border-black/8 pt-3">
                      {meta.ingredients.map((ing) => (
                        <li
                          key={ing}
                          className="flex items-center gap-2.5 text-xs font-medium text-[#2A211B]"
                        >
                          <motion.span
                            animate={{ backgroundColor: meta.badgeBg }}
                            className="w-2 h-2 rounded-full shrink-0"
                          />
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onOpenFoodModal(dish)}
                      className="w-full py-2.5 rounded-xl bg-[#18120F] hover:bg-[#8C1D22] text-[#F6F1E9] text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                    >
                      Customize Spice &amp; Add-ons
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
