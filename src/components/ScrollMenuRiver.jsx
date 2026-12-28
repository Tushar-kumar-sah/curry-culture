import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { DietaryDot, SpiceFlames, EASE_EDITORIAL } from './ui/MotionPrimitives';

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
    { x: 18, y: 24, s: 2.5, o: 0.55 },
    { x: 46, y: 12, s: 2, o: 0.35 },
    { x: 64, y: 38, s: 3, o: 0.45 },
    { x: 28, y: 58, s: 1.5, o: 0.5 },
    { x: 82, y: 22, s: 2, o: 0.3 },
    { x: 96, y: 54, s: 2.5, o: 0.42 },
    { x: 52, y: 74, s: 2, o: 0.38 },
    { x: 108, y: 34, s: 1.5, o: 0.28 },
    { x: 74, y: 84, s: 2.5, o: 0.32 },
    { x: 38, y: 40, s: 3.5, o: 0.25 },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${pos} w-32 h-28 hidden sm:block`}
    >
      <div className="absolute inset-0 rounded-full bg-[#F6F1E9]/10 blur-2xl" />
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
          className="absolute rounded-full bg-[#E9DEC8]"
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
  // Video 1 signature scroll-linked orbital glide + gentle counter-rotation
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

          {/* Ambient contact shadow */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-black/55 blur-2xl pointer-events-none"
          />

          <button
            type="button"
            onClick={() => onOpenFoodModal(dish)}
            className="relative block w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] rounded-full p-2.5 bg-[#1C1917] ring-1 ring-[#F6F1E9]/14 shadow-[0_32px_70px_rgba(0,0,0,0.65)] overflow-hidden group cursor-pointer"
            aria-label={`Inspect ${dish.name}`}
          >
            <img
              src={meta.image}
              alt={dish.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-full transition-transform duration-700 ease-out group-hover:scale-108"
            />
          </button>
        </motion.div>
      </div>

      {/* Editorial Copy Column with Opposing Vertical Parallax */}
      <motion.div
        style={{ y: textY }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
        className={`md:col-span-6 text-center md:text-left ${
          isLeft ? 'md:order-2 md:pl-4 lg:pl-8' : 'md:order-1 md:pr-4 lg:pr-8 md:text-right'
        }`}
      >
        <div className="space-y-3 max-w-md mx-auto md:mx-0 inline-block text-left md:text-inherit">
          <div
            className={`inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.26em] text-[#D6B87A] ${
              isLeft ? '' : 'md:flex-row-reverse'
            }`}
          >
            <span className="w-6 h-px bg-[#B58E46]" aria-hidden="true" />
            <span className="font-serif-display italic normal-case tracking-normal text-2xl sm:text-[1.7rem] text-[#D6B87A]">
              {meta.label}
            </span>
          </div>

          <h3 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.2rem] font-normal text-[#F6F1E9] leading-[1.03] tracking-[-0.015em]">
            <button
              type="button"
              onClick={() => onOpenFoodModal(dish)}
              className="hover:text-[#D6B87A] transition-colors cursor-pointer"
            >
              {dish.name}
            </button>
          </h3>

          <div
            className={`flex flex-wrap items-center gap-3 pt-1 text-xs text-stone-400 justify-center md:justify-start ${
              isLeft ? '' : 'md:justify-end'
            }`}
          >
            <DietaryDot isVeg={isVeg} />
            <SpiceFlames level={dish.spiceDefault} showLabel />
            <span>·</span>
            <span className="font-serif-display text-xl text-[#F6F1E9] tabular-nums">
              ${dish.price.toFixed(2)}
            </span>
          </div>

          <p className="text-sm text-stone-300/80 leading-relaxed pt-1">
            {dish.description}
          </p>

          <div
            className={`pt-4 flex flex-wrap items-center gap-4 justify-center md:justify-start ${
              isLeft ? '' : 'md:justify-end'
            }`}
          >
            <button
              type="button"
              onClick={() => onQuickAdd(dish)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] border border-[#B58E46]/30 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add to Bag
            </button>
            <button
              type="button"
              onClick={() => onOpenFoodModal(dish)}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-stone-300 hover:text-[#D6B87A] border-b border-stone-600 hover:border-[#D6B87A] pb-0.5 transition-colors cursor-pointer"
            >
              Customize <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Video 1-inspired dark editorial scrolling showcase:
 * overhead plated dishes alternating left/right with scroll-linked rotation,
 * counter-parallax copy, and subtle spice dust accents.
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
    <section className="relative bg-[#131110] text-[#F6F1E9] py-20 sm:py-28 overflow-x-clip">
      {/* Subtle diagonal atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 20% 25%, rgba(181,142,70,0.06), transparent 65%), radial-gradient(ellipse 55% 38% at 85% 75%, rgba(140,29,34,0.08), transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header Row inspired by "Discover Our Menu" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pb-10 mb-6 border-b border-[#F6F1E9]/10"
        >
          <div className="md:col-span-6">
            <span className="font-serif-display italic text-2xl sm:text-3xl text-[#D6B87A] block mb-1">
              Discover
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.6rem] font-normal leading-none tracking-[-0.015em]">
              Our <span className="italic">Menu</span>
            </h2>
          </div>
          <div className="md:col-span-6 md:pl-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              Scroll to explore four courses gliding straight from our clay oven and copper handis — each crafted to your exact heat preference.
            </p>
            <button
              type="button"
              onClick={onExploreAll}
              className="shrink-0 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#D6B87A] hover:text-[#F6F1E9] border-b border-[#D6B87A]/40 pb-1 transition-colors cursor-pointer self-start sm:self-end"
            >
              Full Menu <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

        {/* Alternating Scroll-Parallax Plates */}
        <div className="divide-y divide-[#F6F1E9]/8">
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
    </section>
  );
}
