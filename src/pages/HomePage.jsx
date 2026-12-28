import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import SignaturePlateShowcase from '../components/SignaturePlateShowcase';
import RotatingReviewShowcase from '../components/RotatingReviewShowcase';
import { BackgroundVideo } from '../components/ui/HeroVideo';
import {
  SectionHeading,
  Reveal,
  MaskedImageReveal,
  SpiceFlames,
  EASE_EDITORIAL,
} from '../components/ui/MotionPrimitives';
import { MENU_CATEGORIES, RESTAURANT_INFO } from '../data/restaurantData';

function ChefTableTrio({ menuItems, onOpenFoodModal }) {
  const trioIds = ['chicken-momo', 'chicken-tikka-masala', 'lamb-goan-curry'];
  const trio = trioIds.map((id) => menuItems.find((m) => m.id === id)).filter(Boolean);

  return (
    <section className="py-20 sm:py-28 bg-[#F6F1E9]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-[#18120F]/14 pb-8">
          <SectionHeading
            eyebrow="House Favorites"
            prefix="From Our"
            highlight="Table"
            center={false}
            className="!mb-0"
          />
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-medium text-[#18120F] hover:text-[#8C1D22] border-b border-[#18120F]/30 hover:border-[#8C1D22] pb-1 transition-colors self-start md:self-end"
          >
            View Complete Menu <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {trio.map((dish, i) => (
            <motion.button
              key={dish.id}
              type="button"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.72, delay: i * 0.09, ease: EASE_EDITORIAL }}
              onClick={() => onOpenFoodModal(dish)}
              className={`group text-left cursor-pointer flex flex-col ${
                i === 1 ? 'md:mt-10' : ''
              }`}
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#E8E0D2]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#120D0A]/0 group-hover:bg-[#120D0A]/18 transition-colors duration-500" />
              </div>

              <div className="pt-5 pb-4 border-b border-[#18120F]/14 flex items-baseline justify-between gap-4">
                <h3 className="font-serif-display text-2xl sm:text-[1.75rem] font-medium text-[#18120F] group-hover:text-[#8C1D22] transition-colors">
                  {dish.name}
                </h3>
                <span className="font-serif-display text-xl text-[#18120F] tabular-nums shrink-0">
                  ${dish.price.toFixed(2)}
                </span>
              </div>

              <div className="pt-3 flex items-center justify-between gap-3">
                <p className="text-xs sm:text-[13px] text-[#5A4E44] line-clamp-2 leading-relaxed">
                  {dish.description}
                </p>
                <span className="shrink-0">
                  <SpiceFlames level={dish.spiceDefault} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

function EditorialStoryBand() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section
      ref={ref}
      className="bg-[#EDE5D8] border-y border-[#18120F]/10 py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <MaskedImageReveal className="relative aspect-[5/4] overflow-hidden bg-[#E8E0D2]">
              <motion.img
                src="/images/hero-catering-full.jpg"
                alt="Traditional brass serving vessels at The Curry Culture"
                loading="lazy"
                decoding="async"
                style={{ y: imgY, scale: 1.1 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </MaskedImageReveal>
          </div>

          <Reveal className="lg:col-span-6 lg:pl-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8A6A2E]">
                Our Philosophy
              </span>
            </div>

            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.35rem] font-normal text-[#18120F] leading-[1.04] tracking-[-0.015em]">
              Hand-roasted whole spices &amp;{' '}
              <span className="italic text-[#8C1D22]">coastal warmth.</span>
            </h2>

            <p className="text-sm sm:text-[15.5px] text-[#4A3F37] leading-relaxed max-w-lg">
              Along Ocean City’s Coastal Highway, our kitchen builds every curry from scratch — roasting cardamom, coriander, and Kashmiri chili daily before slow-simmering each pot to order. Nothing rushed, nothing generic.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#18120F]/14 max-w-md">
              <div>
                <div className="font-serif-display text-3xl text-[#18120F] tabular-nums">
                  {RESTAURANT_INFO.ratingsBreakdown.food}
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#75685D] mt-1">
                  Food Score
                </div>
              </div>
              <div>
                <div className="font-serif-display text-3xl text-[#18120F] tabular-nums">
                  700°F
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#75685D] mt-1">
                  Clay Tandoor
                </div>
              </div>
              <div>
                <div className="font-serif-display text-3xl text-[#18120F] tabular-nums">
                  45+
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#75685D] mt-1">
                  Recipes
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] font-medium text-[#18120F] hover:text-[#8C1D22] border-b border-[#18120F]/35 hover:border-[#8C1D22] pb-1.5 transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function HomePage({
  menuItems,
  onOpenFoodModal,
  onQuickAdd,
  onReserveTable,
}) {
  const navigate = useNavigate();
  const catRef = useRef(null);

  const scrollCarousel = (dir) => {
    if (!catRef.current) return;
    catRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const marqueeItems = [
    'SAFFRON DUM BIRYANI',
    '700°F CLAY TANDOOR',
    'SLOW-SIMMERED CURRIES',
    'OCEAN CITY, MARYLAND',
    'HAND-ROASTED SPICES',
    'FRESH GARLIC NAAN',
    'PRIVATE CATERING',
  ];

  const experienceLinks = [
    {
      to: '/currybot',
      num: '01',
      title: 'CurryBot Concierge',
      desc: 'Spice guidance, live hours, promo codes & instant cart adds.',
      image: '/images/currybot-mascot.jpg',
    },
    {
      to: '/about',
      num: '02',
      title: 'Our Story & Craft',
      desc: 'Coastal Highway heritage, tandoor fire & verified ratings.',
      image: '/images/lamb-goan-curry.jpg',
    },
    {
      to: '/gallery',
      num: '03',
      title: 'Visual Gallery',
      desc: 'Curated masonry photography of dishes & banquet displays.',
      image: '/images/butter-chicken.jpg',
    },
    {
      to: '/contact',
      num: '04',
      title: 'Visit & Reservations',
      desc: 'Hours (Closed Wed), directions & private dining inquiries.',
      image: '/images/lamb-seekh-kebab.jpg',
    },
  ];

  return (
    <div>
      {/* 1. Full-Bleed Cinematic Hero */}
      <HeroSection
        onOrderOnline={() => navigate('/menu')}
        onReserveTable={onReserveTable}
      />

      {/* 2. Restrained Kinetic Ticker */}
      <div className="bg-[#120D0A] text-[#D6B87A]/85 py-3.5 border-y border-[#F6F1E9]/10 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-10 text-[10px] sm:text-[11px] font-medium tracking-[0.3em] uppercase">
          {[...marqueeItems, ...marqueeItems].map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="inline-flex items-center gap-10 whitespace-nowrap"
            >
              <span>{label}</span>
              <span className="w-1 h-1 rounded-full bg-[#B58E46]/70" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. Explore by Chapter — Sharp Editorial Photography Strip */}
      <section
        id="explore-menu"
        className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-16 sm:pb-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8A6A2E]">
                Kitchen Chapters
              </span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-normal text-[#18120F] leading-[1.05]">
              Explore Our <span className="italic text-[#8C1D22]">Menu</span>
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Scroll categories left"
              className="w-10 h-10 border border-[#18120F]/20 hover:bg-[#18120F] hover:text-[#F6F1E9] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Scroll categories right"
              className="w-10 h-10 border border-[#18120F]/20 hover:bg-[#18120F] hover:text-[#F6F1E9] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div
          ref={catRef}
          className="flex gap-5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory"
        >
          {MENU_CATEGORIES.filter((c) => c.id !== 'all').map((cat, idx) => (
            <motion.button
              key={cat.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.04, ease: EASE_EDITORIAL }}
              onClick={() => navigate(`/menu?category=${cat.id}`)}
              className="snap-start shrink-0 w-[160px] sm:w-[190px] group text-left cursor-pointer"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#E8E0D2]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="pt-3.5 pb-2 border-b border-[#18120F]/14 group-hover:border-[#8C1D22] transition-colors flex items-center justify-between gap-2">
                <span className="font-serif-display text-lg text-[#18120F] group-hover:text-[#8C1D22] transition-colors">
                  {cat.shortName}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#75685D] group-hover:text-[#8C1D22] transition-colors shrink-0" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 4. Signature Tasting Showcase (Sticky Scroll-Linked Editorial) */}
      <SignaturePlateShowcase
        menuItems={menuItems}
        onOpenFoodModal={onOpenFoodModal}
        onQuickAdd={onQuickAdd}
      />

      {/* 5. Heritage Philosophy Split Band */}
      <EditorialStoryBand />

      {/* 6. House Favorites Editorial Trio */}
      <ChefTableTrio menuItems={menuItems} onOpenFoodModal={onOpenFoodModal} />

      {/* 7. Full-Bleed Asymmetric Catering Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 bg-[#120D0A] text-[#F6F1E9] overflow-hidden">
        <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] overflow-hidden">
          <BackgroundVideo
            src="/videos/hero-catering.mp4"
            poster="/images/hero-catering-full.jpg"
            objectPosition="center"
            showControl
          />
          <div className="absolute inset-0 bg-[#120D0A]/15 pointer-events-none" />
        </div>

        <div className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-16 sm:py-22 flex flex-col justify-center">
          <Reveal className="max-w-lg space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D6B87A]">
                Private Events &amp; Catering
              </span>
            </div>

            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.35rem] font-normal leading-[1.03] tracking-[-0.015em]">
              Catering for <span className="italic text-[#D6B87A]">Every Occasion</span>
            </h2>

            <p className="text-sm sm:text-[15px] text-stone-300/88 leading-relaxed">
              From boardwalk weddings and coastal corporate luncheons to milestone family dinners — delivered hot in brass chafing dishes with custom spice tiers.
            </p>

            <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-stone-200 border-t border-[#F6F1E9]/12">
              {['Family Gatherings', 'Corporate Luncheons', 'Weddings & Galas', 'Custom Menus'].map(
                (item) => (
                  <li key={item} className="pt-3 flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B58E46]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>

            <div className="pt-4">
              <Link
                to="/catering"
                className="group inline-flex items-center gap-3 px-7 py-4 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] border border-[#B58E46]/35 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
              >
                <span>Explore Catering</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Guest Reviews Editorial Slider */}
      <RotatingReviewShowcase />

      {/* 9. Experience Directory (4 Balanced Hairline Editorial Items) */}
      <section className="py-20 sm:py-28 bg-[#F6F1E9]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Continue Exploring"
            prefix="Inside The"
            highlight="Culture"
            subtitle="Step further into our kitchen story, visual gallery, digital concierge, and Ocean City dining room."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {experienceLinks.map((card, idx) => (
              <Reveal key={card.to} delay={idx * 0.06}>
                <Link
                  to={card.to}
                  className="group flex flex-col h-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E0D2]">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 text-[10px] tracking-[0.22em] text-[#F6F1E9] bg-[#120D0A]/75 px-2.5 py-1 tabular-nums">
                      {card.num}
                    </span>
                  </div>

                  <div className="pt-5 pb-4 border-b border-[#18120F]/14 group-hover:border-[#8C1D22] transition-colors flex flex-col flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif-display text-2xl font-medium text-[#18120F] group-hover:text-[#8C1D22] transition-colors">
                        {card.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#75685D] group-hover:text-[#8C1D22] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                    </div>
                    <p className="mt-2 text-xs sm:text-[13px] text-[#5A4E44] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
