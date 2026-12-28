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
  Sparkles,
} from 'lucide-react';
import { DietaryDot, SpiceFlames } from './ui/MotionPrimitives';

const ORBITAL_DISHES = [
  {
    id: 'chicken-biryani',
    rank: '#1 Most loved dish',
    titleLines: ['Chicken', 'Biryani'],
    chef: 'Chef Suresh Nair',
    chefRole: 'Head Dum & Rice Master',
    chefNote:
      'Long-grain aged basmati sealed beneath saffron steam, caramelized shallots, and tender bone-in spiced chicken.',
    ingredients: ['Aged Basmati', 'Kashmiri Saffron', 'Fresh Mint', 'Crispy Shallots', 'Whole Cardamom'],
    arcColor: '#F3D6AE',
    badgeBg: '#E6A13C',
    badgeText: '#1A120D',
    image: '/images/hero-biryani-full.jpg',
    likes: 320,
  },
  {
    id: 'butter-chicken',
    rank: '#2 Signature classic',
    titleLines: ['Butter', 'Chicken'],
    chef: 'Chef Ravi Patel',
    chefRole: 'Culinary Director',
    chefNote:
      'Char-grilled chicken tikka folded gently into a velvety heirloom tomato-butter makhani reduction with kasuri methi.',
    ingredients: ['Char-Grilled Tikka', 'Heirloom Tomato', 'Cultured Butter', 'Kasuri Methi', 'Green Cardamom'],
    arcColor: '#F3C5C6',
    badgeBg: '#DC2626',
    badgeText: '#FFFFFF',
    image: '/images/hero-butter-full.jpg',
    likes: 274,
  },
  {
    id: 'palak-paneer',
    rank: '#3 Garden vegetarian',
    titleLines: ['Palak', 'Paneer'],
    chef: 'Chef Meera Singh',
    chefRole: 'Vegetarian Kitchen Lead',
    chefNote:
      'Blanched garden spinach tempered with golden garlic and cumin, studded with delicate house-seared paneer cubes.',
    ingredients: ['Garden Spinach', 'House Paneer', 'Roasted Garlic', 'Toasted Cumin', 'Light Cream'],
    arcColor: '#CFE5C4',
    badgeBg: '#4D8C22',
    badgeText: '#FFFFFF',
    image: '/images/palak-paneer.jpg',
    likes: 215,
  },
  {
    id: 'lamb-goan-curry',
    rank: '#4 Coastal spice favorite',
    titleLines: ['Lamb Goan', 'Curry'],
    chef: 'Chef Suresh Nair',
    chefRole: 'Head Dum & Spice Master',
    chefNote:
      'Slow-braised tender lamb simmered in roasted Kashmiri chili, tangy coastal tamarind, and aromatic curry leaves.',
    ingredients: ['Tender Lamb', 'Kashmiri Chili', 'Tamarind Pulp', 'Curry Leaves', 'Roasted Coriander'],
    arcColor: '#F4DFB4',
    badgeBg: '#D4AF37',
    badgeText: '#1A120D',
    image: '/images/lamb-goan-curry.jpg',
    likes: 184,
  },
  {
    id: 'chicken-momo',
    rank: '#5 Guest-favorite starter',
    titleLines: ['Chicken', 'Momo'],
    chef: 'Chef Meera Singh',
    chefRole: 'Starter & Tandoor Specialist',
    chefNote:
      'Hand-pleated Himalayan dumplings steamed to order with spiced chicken, ginger, and scallions beside twin house chutneys.',
    ingredients: ['Hand-Pleated Dough', 'Spiced Chicken', 'Fresh Ginger', 'Scallions', 'Roasted Tomato Chutney'],
    arcColor: '#DFD8CC',
    badgeBg: '#A9831C',
    badgeText: '#FFFFFF',
    image: '/images/chicken-momo.jpg',
    likes: 262,
  },
];

/**
 * Video 2-inspired interactive radial orbital dish switcher,
 * styled in The Curry Culture's original warm cream, crimson, gold,
 * Playfair Display & Great Vibes luxury design.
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
      className={`relative overflow-hidden bg-[#FDFBF7] text-[#1A1412] border-y border-[#ECE2D4] ${
        compact ? 'pt-24 sm:pt-28 pb-14 sm:pb-16' : 'py-16 sm:py-24'
      }`}
    >
      {/* Morphing Curved Orbital Arc (Video 2 signature background!) */}
      <motion.div
        aria-hidden="true"
        animate={{ borderColor: meta.arcColor }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -top-[22%] sm:-top-[42%] -left-[34%] sm:-left-[10%] w-[520px] h-[520px] sm:w-[920px] sm:h-[920px] rounded-full border-[34px] sm:border-[76px] opacity-40 sm:opacity-80"
      />
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: meta.arcColor }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -bottom-28 right-[-8%] w-[420px] h-[420px] rounded-full opacity-25 blur-3xl"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT: Rotating Arc-Sweep Overhead Plate */}
          <div className="lg:col-span-4 flex items-center justify-center relative min-h-[290px] sm:min-h-[380px]">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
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
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-56 h-56 sm:w-76 sm:h-76 lg:w-[345px] lg:h-[345px] rounded-full p-2.5 bg-white shadow-[0_28px_65px_rgba(26,20,18,0.18)] ring-2 ring-[#E7DAC6] hover:ring-[#D4AF37] overflow-hidden cursor-pointer group transition-colors"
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

          {/* CENTER: Stacked Playfair Title + Actions + Floating layoutId Thumbnails */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`copy-${dish.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2.5"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E7DAC6] shadow-sm text-xs font-bold text-[#A9831C]">
                  <DietaryDot isVeg={isVeg} />
                  <Sparkles className="w-3 h-3 text-[#C4161C]" />
                  <span>{meta.rank}</span>
                </div>

                <h2 className="font-serif-display font-extrabold tracking-tight leading-[0.98] text-[#1A1412]">
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                      className="block text-4xl sm:text-5xl lg:text-[3.7rem]"
                    >
                      {meta.titleLines[0]}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.52, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="block italic text-[#C4161C] text-4xl sm:text-5xl lg:text-[3.7rem]"
                    >
                      {meta.titleLines[1]}
                    </motion.span>
                  </span>
                </h2>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={handleAdd}
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold shadow-[0_10px_24px_rgba(196,22,28,0.28)] transition-colors cursor-pointer ${
                      justAdded
                        ? 'bg-[#4D8C22] text-white'
                        : 'bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" /> Added to Cart
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" /> Order · ${dish.price.toFixed(2)}
                      </>
                    )}
                  </motion.button>

                  <button
                    type="button"
                    onClick={() => onOpenFoodModal(dish)}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white hover:bg-[#FAF5EC] border border-[#E4D8C7] text-xs font-bold text-[#1A1412] transition-colors cursor-pointer shadow-sm"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#C4161C]" />
                    <span>Customize</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Sliding Dish Thumbnail Selector Strip with Floating layoutId Card */}
            <div className="pt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectSlide(activeIdx - 1)}
                aria-label="Previous dish"
                className="shrink-0 w-9 h-9 rounded-full bg-white hover:bg-[#C4161C] hover:text-white border border-[#E4D8C7] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex-1 flex sm:grid sm:grid-cols-5 gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory py-1">
                {slides.map((s, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={s.dish.id}
                      type="button"
                      onClick={() => selectSlide(idx)}
                      className="relative shrink-0 w-[72px] sm:w-auto snap-center flex flex-col items-center py-2.5 px-1 rounded-2xl cursor-pointer group focus:outline-none"
                    >
                      {active && (
                        <motion.span
                          layoutId="orbitalActiveThumb"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-2xl bg-white shadow-[0_12px_28px_rgba(26,20,18,0.12)] ring-1 ring-[#D4AF37]/60"
                        />
                      )}
                      <span className="relative z-10 w-11 h-11 sm:w-13 sm:h-13 rounded-full overflow-hidden shadow-md ring-1 ring-[#E7DAC6]">
                        <img
                          src={s.meta.image}
                          alt={s.dish.name}
                          className={`w-full h-full object-cover transition-transform duration-300 ${
                            active ? 'scale-108' : 'opacity-80 group-hover:opacity-100 group-hover:scale-105'
                          }`}
                        />
                      </span>
                      <span
                        className={`relative z-10 mt-2 text-[9px] sm:text-[10px] font-bold leading-tight text-center line-clamp-2 ${
                          active ? 'text-[#C4161C]' : 'text-[#665B53]'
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
                className="shrink-0 w-9 h-9 rounded-full bg-white hover:bg-[#C4161C] hover:text-white border border-[#E4D8C7] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT: Glass Overview / Ingredients Card with Morphing Rating Badge */}
          <div className="lg:col-span-3">
            <div className="bg-white/92 backdrop-blur-xl rounded-[28px] p-5 sm:p-6 shadow-[0_22px_54px_rgba(26,20,18,0.10)] border border-[#ECE2D4]">
              <div className="flex items-center gap-6 border-b border-[#F2E9DD] pb-3 mb-5">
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
                      className={`relative text-xs font-bold pb-3 -mb-[13px] transition-colors cursor-pointer ${
                        active ? 'text-[#C4161C]' : 'text-[#8A7B6E] hover:text-[#1A1412]'
                      }`}
                    >
                      {t.label}
                      {active && (
                        <motion.span
                          layoutId="orbitalCardTab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C4161C]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence initial={false} mode="wait">
                {cardTab === 'overview' ? (
                  <motion.div
                    key={`ov-${dish.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    <motion.div
                      animate={{ backgroundColor: meta.badgeBg, color: meta.badgeText }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-baseline gap-1 px-4 py-2.5 rounded-2xl shadow-md"
                    >
                      <span className="font-manrope text-3xl font-extrabold tabular-nums leading-none">
                        {dish.rating.toFixed(1)}
                      </span>
                      <span className="text-[11px] font-bold opacity-80">/5</span>
                    </motion.div>

                    <div>
                      <div className="font-serif-display font-bold text-lg text-[#1A1412]">
                        {meta.chef}
                      </div>
                      <div className="text-[11px] font-medium text-[#7A6B5F]">{meta.chefRole}</div>
                    </div>

                    <p className="text-xs text-[#5C4E43] leading-relaxed">
                      {meta.chefNote}
                    </p>

                    <div className="pt-3 border-t border-[#F2E9DD] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          setLikedIds((prev) => ({ ...prev, [dish.id]: !prev[dish.id] }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4E4239] hover:text-[#C4161C] transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isLiked ? 'fill-[#C4161C] text-[#C4161C]' : ''
                          }`}
                        />
                        <span className="tabular-nums">
                          {meta.likes + (isLiked ? 1 : 0)} likes
                        </span>
                      </button>

                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A6B5F]">
                        <Clock className="w-3.5 h-3.5 text-[#C4161C]" /> {dish.prepTime}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`ing-${dish.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#7A6B5F]">Spice Level</span>
                      <SpiceFlames level={dish.spiceDefault} />
                    </div>

                    <ul className="space-y-2 border-t border-[#F2E9DD] pt-3">
                      {meta.ingredients.map((ing) => (
                        <li
                          key={ing}
                          className="flex items-center gap-2.5 text-xs font-semibold text-[#2C221C]"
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
                      className="w-full py-2.5 rounded-full bg-[#16100D] hover:bg-[#C4161C] text-white text-xs font-bold transition-colors cursor-pointer"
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
