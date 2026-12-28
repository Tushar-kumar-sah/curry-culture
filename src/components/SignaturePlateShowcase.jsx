import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Plus, Star, Clock, Sliders, ArrowUpRight } from 'lucide-react';
import { DietaryDot, SpiceFlames } from './ui/MotionPrimitives';

const CURATED_DISHES = [
  {
    id: 'chicken-biryani',
    number: '01',
    chapter: 'From the Dum Handi',
    subtitle: 'Saffron • Caramelized Shallots • Aged Basmati',
    image: '/images/hero-biryani-full.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'butter-chicken',
    number: '02',
    chapter: 'House Signature Curry',
    subtitle: 'Char-Grilled Tikka • Makhani Velvet • Kasuri Methi',
    image: '/images/hero-butter-full.jpg',
    objectPosition: 'center 42%',
  },
  {
    id: 'lamb-seekh-kebab',
    number: '03',
    chapter: '700°F Clay Tandoor',
    subtitle: 'Char-Grilled Skewers • Mint & Ginger • Roasted Cumin',
    image: '/images/lamb-seekh-kebab.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'palak-paneer',
    number: '04',
    chapter: 'Vegetarian Showpiece',
    subtitle: 'Garden Spinach • House Paneer • Garlic Tempering',
    image: '/images/palak-paneer.jpg',
    objectPosition: 'center center',
  },
];

function EditorialDishCard({ dish, meta, idx, onOpenFoodModal, onQuickAdd, cardRef }) {
  const innerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: innerRef,
    offset: ['start end', 'end start'],
  });

  // Smooth cinema window parallax inside each card frame as you scroll
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.05, 1.12]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.55, 1, 1, 0.75]);

  const isVeg = dish.dietary.includes('Vegetarian');

  return (
    <motion.article
      ref={(el) => {
        innerRef.current = el;
        cardRef(el);
      }}
      style={{ opacity: cardOpacity }}
      initial={{ y: 40 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white rounded-[28px] overflow-hidden border border-[#E8DDCC] shadow-[0_18px_50px_rgba(26,20,18,0.08)] hover:shadow-[0_28px_68px_rgba(26,20,18,0.14)] transition-shadow duration-500"
    >
      {/* Parallax Window Frame */}
      <div
        onClick={() => onOpenFoodModal(dish)}
        className="relative h-[260px] sm:h-[330px] lg:h-[360px] overflow-hidden cursor-pointer bg-[#1A1412]"
      >
        <motion.img
          src={meta.image}
          alt={dish.name}
          style={{ y: imgY, scale: imgScale, objectPosition: meta.objectPosition }}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />

        {/* Delicate bottom warm vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#16100D]/65 via-transparent to-[#16100D]/15 pointer-events-none" />

        {/* Number + Chapter pill */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-[#16100D]/80 backdrop-blur-md text-[#F3C969] font-mono text-xs font-bold flex items-center justify-center border border-[#F3C969]/35">
            {meta.number}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white/92 backdrop-blur-md text-[#1A1412] text-[11px] font-bold tracking-wider uppercase shadow">
            {meta.chapter}
          </span>
        </div>

        {/* Rating badge */}
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[#16100D]/80 backdrop-blur-md text-white text-xs font-bold inline-flex items-center gap-1 border border-white/15">
          <Star className="w-3.5 h-3.5 fill-[#F3C969] text-[#F3C969]" />
          {dish.rating.toFixed(1)}
        </div>

        {/* Subtle bottom-left culinary caption */}
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
          <span className="text-[11px] sm:text-xs font-medium tracking-wide text-[#F8E28E] drop-shadow">
            {meta.subtitle}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/25 group-hover:bg-[#C4161C] group-hover:border-[#C4161C] transition-colors">
            Inspect Dish <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Clean Light Editorial Details Footer */}
      <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-2 max-w-lg">
          <div className="flex flex-wrap items-center gap-2.5">
            <DietaryDot isVeg={isVeg} />
            <h3
              onClick={() => onOpenFoodModal(dish)}
              className="font-serif-display text-2xl sm:text-[1.75rem] font-bold text-[#1A1412] hover:text-[#C4161C] transition-colors cursor-pointer leading-tight"
            >
              {dish.name}
            </h3>
            <SpiceFlames level={dish.spiceDefault} />
            <span className="inline-flex items-center gap-1 text-xs text-[#7A6B5F] font-medium">
              <Clock className="w-3.5 h-3.5" /> {dish.prepTime}
            </span>
          </div>
          <p className="text-sm text-[#5C4E43] leading-relaxed">
            {dish.description}
          </p>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2.5 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#F0E7D8]">
          <div className="font-serif-display text-2xl font-extrabold text-[#C4161C]">
            ${dish.price.toFixed(2)}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenFoodModal(dish)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#FAF5EC] hover:bg-[#EDE2D0] text-[#1A1412] text-xs font-bold border border-[#E6DAC8] transition-colors cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" /> Customize
            </button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => onQuickAdd(dish)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white text-xs font-bold shadow-[0_8px_20px_rgba(196,22,28,0.28)] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function SignaturePlateShowcase({ menuItems, onOpenFoodModal, onQuickAdd }) {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(0);

  const items = CURATED_DISHES.map((meta) => {
    const dish = menuItems.find((m) => m.id === meta.id);
    return dish ? { meta, dish } : null;
  }).filter(Boolean);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  // Automatically highlight the active dish row in the sticky left index as you scroll!
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.floor(clamped * items.length);
    setActiveIdx(idx);
  });

  const scrollToDish = (idx) => {
    setActiveIdx(idx);
    cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      ref={containerRef}
      className="relative bg-[#F7F2E8] border-y border-[#E8DDCC] py-18 sm:py-24"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Sticky Editorial Tasting Menu Index + Scroll Progress Line */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <span className="font-script text-3xl sm:text-4xl text-[#C4161C] block">
                Chef’s Curated
              </span>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1A1412] tracking-tight leading-[1.06] mt-1">
                Signature <span className="italic text-[#C4161C]">Tasting</span>
                <br className="hidden sm:block" /> Showcase
              </h2>
              <p className="mt-3.5 text-sm sm:text-[15px] text-[#5C4E43] leading-relaxed max-w-md">
                Scroll through our four most-celebrated Ocean City plates — each framed with smooth scroll parallax and ready to customize to your exact spice level.
              </p>
            </div>

            {/* Interactive Scroll-Synced Chapter Index */}
            <div className="relative pl-6">
              {/* Background vertical track */}
              <div className="absolute left-0 top-1 bottom-1 w-[2px] rounded-full bg-[#DDD0BC]" />
              {/* Live scroll-linked gold-to-crimson fill line */}
              <motion.div
                style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
                className="absolute left-0 top-1 bottom-1 w-[2px] rounded-full bg-gradient-to-b from-[#C4161C] via-[#D4AF37] to-[#4D8C22]"
              />

              <div className="space-y-1">
                {items.map(({ meta, dish }, i) => {
                  const isAct = i === activeIdx;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => scrollToDish(i)}
                      className={`w-full text-left py-3.5 px-4 rounded-2xl transition-all duration-300 flex items-center justify-between gap-3 cursor-pointer ${
                        isAct
                          ? 'bg-white shadow-[0_10px_28px_rgba(26,20,18,0.08)] border border-[#D4AF37]/50 translate-x-1'
                          : 'hover:bg-white/55 border border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-xs font-extrabold ${
                            isAct ? 'text-[#C4161C]' : 'text-[#8C7B6B]'
                          }`}
                        >
                          {meta.number}
                        </span>
                        <div className="min-w-0">
                          <div className="font-serif-display text-base sm:text-lg font-bold text-[#1A1412] truncate">
                            {dish.name}
                          </div>
                          <div className="text-[11px] text-[#7A6B5F] truncate">
                            {meta.chapter}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`text-sm font-extrabold shrink-0 ${
                          isAct ? 'text-[#C4161C]' : 'text-[#5C4E43]'
                        }`}
                      >
                        ${dish.price.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-3 text-xs text-[#7A6B5F] font-medium pt-2">
              <span className="font-mono font-bold text-[#C4161C]">
                {String(activeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <span className="w-12 h-px bg-[#D6C7B0]" />
              <span>Keep scrolling to glide through each dish</span>
            </div>
          </div>

          {/* RIGHT: Stacking Parallax Editorial Dish Cards */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-10">
            {items.map(({ meta, dish }, idx) => (
              <EditorialDishCard
                key={dish.id}
                dish={dish}
                meta={meta}
                idx={idx}
                onOpenFoodModal={onOpenFoodModal}
                onQuickAdd={onQuickAdd}
                cardRef={(el) => {
                  cardRefs.current[idx] = el;
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
