import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';
import { DietaryDot, SpiceFlames, EASE_EDITORIAL } from './ui/MotionPrimitives';

const CURATED_DISHES = [
  {
    id: 'chicken-biryani',
    number: '01',
    chapter: 'From the Dum Handi',
    notes: 'Saffron · Caramelized Shallots · Aged Basmati',
    image: '/images/hero-biryani-full.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'butter-chicken',
    number: '02',
    chapter: 'House Signature Curry',
    notes: 'Char-Grilled Tikka · Heirloom Makhani · Kasuri Methi',
    image: '/images/hero-butter-full.jpg',
    objectPosition: 'center 42%',
  },
  {
    id: 'lamb-seekh-kebab',
    number: '03',
    chapter: '700°F Clay Tandoor',
    notes: 'Char-Grilled Skewers · Fresh Mint · Roasted Cumin',
    image: '/images/lamb-seekh-kebab.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'palak-paneer',
    number: '04',
    chapter: 'Garden Vegetarian',
    notes: 'Spinach Velvet · House Paneer · Garlic Tempering',
    image: '/images/palak-paneer.jpg',
    objectPosition: 'center center',
  },
];

function EditorialPlate({ dish, meta, onOpenFoodModal, onQuickAdd, cardRef }) {
  const innerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: innerRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.08]);

  const isVeg = dish.dietary.includes('Vegetarian');

  return (
    <motion.article
      ref={(el) => {
        innerRef.current = el;
        cardRef(el);
      }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.78, ease: EASE_EDITORIAL }}
      className="group border-b border-[#18120F]/14 pb-10 last:border-b-0 last:pb-0"
    >
      {/* Sharp Editorial Image Window with Parallax */}
      <button
        type="button"
        onClick={() => onOpenFoodModal(dish)}
        className="relative block w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#E8E0D2] text-left cursor-pointer"
      >
        <motion.img
          src={meta.image}
          alt={dish.name}
          loading="lazy"
          decoding="async"
          style={{ y: imgY, scale: imgScale, objectPosition: meta.objectPosition }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120D0A]/55 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
        <div className="absolute top-4 left-4 text-[11px] font-medium tracking-[0.24em] uppercase text-[#F6F1E9] bg-[#120D0A]/75 backdrop-blur-sm px-3 py-1.5">
          {meta.number} · {meta.chapter}
        </div>
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-[#F6F1E9] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
          Inspect <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </button>

      {/* Hairline Typographic Ledger */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-2 max-w-lg">
          <div className="flex flex-wrap items-center gap-2.5">
            <DietaryDot isVeg={isVeg} />
            <h3 className="font-serif-display text-3xl sm:text-[2.15rem] font-medium text-[#18120F] leading-none">
              <button
                type="button"
                onClick={() => onOpenFoodModal(dish)}
                className="hover:text-[#8C1D22] transition-colors cursor-pointer text-left"
              >
                {dish.name}
              </button>
            </h3>
            <SpiceFlames level={dish.spiceDefault} showLabel />
          </div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8A6A2E]">
            {meta.notes}
          </p>
          <p className="text-sm text-[#4A3F37] leading-relaxed pt-1">
            {dish.description}
          </p>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-2 sm:pt-0">
          <span className="font-serif-display text-2xl sm:text-3xl font-medium text-[#18120F] tabular-nums">
            ${dish.price.toFixed(2)}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenFoodModal(dish)}
              className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#4A3F37] hover:text-[#8C1D22] border-b border-[#18120F]/25 hover:border-[#8C1D22] pb-0.5 transition-colors cursor-pointer"
            >
              Customize
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(dish)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#18120F] hover:bg-[#8C1D22] text-[#F6F1E9] text-[11px] uppercase tracking-[0.18em] font-medium transition-colors duration-300 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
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

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(0.999, latest));
    setActiveIdx(Math.floor(clamped * items.length));
  });

  const scrollToDish = (idx) => {
    setActiveIdx(idx);
    cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      ref={containerRef}
      className="relative bg-[#F6F1E9] border-t border-[#18120F]/10 py-20 sm:py-28"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Sticky Hairline Tasting Index */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8A6A2E]">
                  Chef’s Curated Tasting
                </span>
              </div>
              <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.4rem] font-normal text-[#18120F] leading-[1.03] tracking-[-0.015em]">
                Signature <span className="italic text-[#8C1D22]">Plates</span>
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#5A4E44] leading-relaxed max-w-sm">
                Four defining dishes from our Ocean City kitchen — each prepared to your preferred heat and finished fresh before service.
              </p>
            </div>

            {/* Minimal Hairline Index */}
            <div className="relative pl-5">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-[#18120F]/15" />
              <motion.div
                style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
                className="absolute left-0 top-0 bottom-0 w-[2px] -ml-[0.5px] bg-[#8C1D22]"
              />

              <div className="divide-y divide-[#18120F]/10">
                {items.map(({ meta, dish }, i) => {
                  const isAct = i === activeIdx;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => scrollToDish(i)}
                      className={`w-full text-left py-4 flex items-baseline justify-between gap-4 transition-all duration-300 cursor-pointer ${
                        isAct ? 'opacity-100 translate-x-1' : 'opacity-48 hover:opacity-85'
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span
                          className={`text-[11px] tabular-nums tracking-[0.14em] ${
                            isAct ? 'text-[#8C1D22] font-semibold' : 'text-[#75685D]'
                          }`}
                        >
                          {meta.number}
                        </span>
                        <span
                          className={`font-serif-display text-xl sm:text-2xl truncate ${
                            isAct ? 'text-[#18120F] font-medium' : 'text-[#4A3F37]'
                          }`}
                        >
                          {dish.name}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[#75685D] tabular-nums shrink-0">
                        ${dish.price.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#75685D]">
              <span className="tabular-nums text-[#8C1D22] font-medium">
                {String(activeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <span className="w-10 h-px bg-[#18120F]/20" />
              <span>Scroll to explore</span>
            </div>
          </div>

          {/* RIGHT: Editorial Plates Stack */}
          <div className="lg:col-span-8 space-y-12 sm:space-y-16">
            {items.map(({ meta, dish }, idx) => (
              <EditorialPlate
                key={dish.id}
                dish={dish}
                meta={meta}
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
