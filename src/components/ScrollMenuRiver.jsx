import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Plus, ArrowRight, Sliders } from 'lucide-react';
import { DietaryDot, SpiceFlames } from './ui/MotionPrimitives';

const RIVER_COURSES = [
  {
    id: 'chicken-momo',
    label: 'Starter',
    title: 'Himalayan Momo',
    image: '/images/chicken-momo.jpg',
    side: 'left',
    dustAngle: 'top-right',
  },
  {
    id: 'chicken-biryani',
    label: 'Signature Main',
    title: 'Saffron Biryani',
    image: '/images/hero-biryani-full.jpg',
    side: 'right',
    dustAngle: 'bottom-left',
  },
  {
    id: 'lamb-goan-curry',
    label: 'Coastal Curry',
    title: 'Lamb Goan Curry',
    image: '/images/lamb-goan-curry.jpg',
    side: 'left',
    dustAngle: 'top-right',
  },
  {
    id: 'gulab-jamun',
    label: 'Dessert',
    title: 'Warm Gulab Jamun',
    image: '/images/gulab-jamun.jpg',
    side: 'right',
    dustAngle: 'top-left',
  },
];

function SpiceDustCluster({ angle }) {
  const pos =
    angle === 'top-right'
      ? '-top-6 -right-8 sm:-right-12'
      : angle === 'bottom-left'
      ? '-bottom-6 -left-8 sm:-left-12'
      : '-top-6 -left-8 sm:-left-12';

  const dots = [
    { x: 18, y: 24, s: 2.5, o: 0.65 },
    { x: 46, y: 12, s: 2, o: 0.42 },
    { x: 64, y: 38, s: 3, o: 0.5 },
    { x: 28, y: 58, s: 1.5, o: 0.55 },
    { x: 82, y: 22, s: 2, o: 0.35 },
    { x: 96, y: 54, s: 2.5, o: 0.48 },
    { x: 52, y: 74, s: 2, o: 0.4 },
    { x: 108, y: 34, s: 1.5, o: 0.32 },
    { x: 74, y: 84, s: 2.5, o: 0.36 },
    { x: 38, y: 40, s: 3.5, o: 0.3 },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${pos} w-32 h-28 hidden sm:block`}
    >
      <div className="absolute inset-0 rounded-full bg-[#D4AF37]/16 blur-2xl" />
      {dots.map((d, i) => (
        <span
          key={i}
          style={{
            left: `${d.x}px`,
            top: `${d.y}px`,
            width: `${d.s}px`,
            height: `${d.s}px`,
            opacity: d.o,
          }}
          className="absolute rounded-full bg-[#F8E28E]"
        />
      ))}
    </div>
  );
}

function AlternatingCourseRow({ dish, meta, onOpenFoodModal, onQuickAdd }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  const isLeft = meta.side === 'left';
  // Video 1 signature scroll-linked rotation + vertical counter-parallax
  const plateRotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    isLeft ? [-26, 0, 18] : [26, 0, -18]
  );
  const plateY = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const plateScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.9, 1.0, 0.96]);
  const textY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const isVeg = dish.dietary.includes('Vegetarian');

  return (
    <div
      ref={rowRef}
      className="relative grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center py-12 sm:py-16 lg:py-20"
    >
      {/* Overhead Circular Plate with Scroll-Linked Rotation & Parallax */}
      <div
        className={`md:col-span-6 flex justify-center ${
          isLeft ? 'md:order-1 md:justify-end md:pr-6' : 'md:order-2 md:justify-start md:pl-6'
        }`}
      >
        <motion.div
          style={{ rotate: plateRotate, y: plateY, scale: plateScale }}
          className="relative will-change-transform"
        >
          <SpiceDustCluster angle={meta.dustAngle} />

          {/* Ambient golden glow & floor shadow */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#D4AF37]/15 via-black/45 to-[#C4161C]/15 blur-2xl pointer-events-none"
          />

          <button
            type="button"
            onClick={() => onOpenFoodModal(dish)}
            className="relative block w-56 h-56 sm:w-76 sm:h-76 lg:w-[360px] lg:h-[360px] rounded-full p-2.5 bg-gradient-to-br from-[#F3C969]/35 via-[#1C1613] to-[#C4161C]/35 ring-1 ring-[#D4AF37]/40 shadow-[0_32px_70px_rgba(0,0,0,0.62)] overflow-hidden group cursor-pointer"
            aria-label={`Inspect ${dish.name}`}
          >
            <img
              src={meta.image}
              alt={dish.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-full transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </button>

          {/* Price Pill tucked crisply outside the circle */}
          <span className="absolute top-1 right-1 sm:top-3 sm:right-3 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#C4161C] text-white text-xs sm:text-sm font-extrabold shadow-xl ring-2 ring-[#F8E28E]/60">
            ${dish.price.toFixed(2)}
          </span>
        </motion.div>
      </div>

      {/* Copy Column with Opposing Vertical Parallax (Previous Great Vibes + Playfair Design) */}
      <motion.div
        style={{ y: textY }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className={`md:col-span-6 text-center md:text-left ${
          isLeft ? 'md:order-2 md:pl-4 lg:pl-8' : 'md:order-1 md:pr-4 lg:pr-8'
        }`}
      >
        <div className="space-y-3 max-w-md mx-auto md:mx-0">
          <span className="font-script text-3xl sm:text-4xl text-[#F8E28E] block leading-none">
            {meta.label}
          </span>

          <h3 className="font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.08]">
            <button
              type="button"
              onClick={() => onOpenFoodModal(dish)}
              className="hover:text-[#F3C969] transition-colors cursor-pointer text-center md:text-left"
            >
              {dish.name}
            </button>
          </h3>

          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs text-stone-300 justify-center md:justify-start">
            <DietaryDot isVeg={isVeg} />
            <SpiceFlames level={dish.spiceDefault} />
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[#F8E28E] font-semibold">
              {dish.prepTime}
            </span>
          </div>

          <p className="text-sm text-stone-300/90 leading-relaxed pt-1">
            {dish.description}
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => onQuickAdd(dish)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#DC2626] via-[#C4161C] to-[#991B1B] text-white text-xs font-bold shadow-[0_10px_26px_rgba(220,38,38,0.4)] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add to Cart
            </motion.button>
            <button
              type="button"
              onClick={() => onOpenFoodModal(dish)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#1A1412] text-xs font-semibold border border-white/25 backdrop-blur-md transition-colors cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" /> Customize
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Video 1-inspired scrolling showcase styled in The Curry Culture's
 * original warm crimson, gold, Playfair Display & Great Vibes luxury design.
 */
export default function ScrollMenuRiver({
  menuItems,
  onOpenFoodModal,
  onQuickAdd,
  onExploreAll,
}) {
  const courses = RIVER_COURSES.map((meta) => {
    const dish = menuItems.find((m) => m.id === meta.id);
    return dish ? { meta, dish } : null;
  }).filter(Boolean);

  return (
    <section className="relative bg-dark-luxury text-white py-14 sm:py-24 overflow-x-clip border-y border-[#D4AF37]/25">
      <div className="h-[2px] w-full gold-shimmer absolute top-0 inset-x-0" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-end pb-8 mb-4 border-b border-white/12 text-center md:text-left"
        >
          <div className="md:col-span-6">
            <span className="font-script text-3xl sm:text-4xl text-[#F8E28E] block leading-none mb-1">
              Discover
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold leading-tight">
              Chef’s <span className="italic text-[#EF3B2D]">Signature</span> Courses
            </h2>
          </div>
          <div className="md:col-span-6 flex flex-col sm:flex-row md:items-end justify-between items-center gap-4">
            <p className="text-sm text-stone-300 leading-relaxed max-w-sm mx-auto md:mx-0">
              Scroll through four guest favorites gliding straight from our clay oven and copper handis — customized to your exact spice level.
            </p>
            <button
              type="button"
              onClick={onExploreAll}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#C4161C] text-[#F8E28E] hover:text-white border border-[#D4AF37]/40 text-xs font-bold transition-all cursor-pointer"
            >
              Full Menu <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

        <div className="divide-y divide-white/10">
          {courses.map(({ meta, dish }) => (
            <AlternatingCourseRow
              key={dish.id}
              dish={dish}
              meta={meta}
              onOpenFoodModal={onOpenFoodModal}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </div>
      <div className="h-[2px] w-full gold-shimmer absolute bottom-0 inset-x-0" />
    </section>
  );
}
