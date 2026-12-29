import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  CheckCircle2,
  ArrowRight,
  Utensils,
  Bot,
  Camera,
  MapPin,
  Heart,
  Star,
  Sparkles,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import IngredientBallet from '../components/IngredientBallet';
import OrbitalCategoryExplorer from '../components/OrbitalCategoryExplorer';
import ScrollMenuRiver from '../components/ScrollMenuRiver';
import RotatingReviewShowcase from '../components/RotatingReviewShowcase';
import { BackgroundVideo } from '../components/ui/HeroVideo';
import { SectionHeading, Reveal } from '../components/ui/MotionPrimitives';

function FloatingPlateTrio({ menuItems, onOpenFoodModal }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y0 = useTransform(scrollYProgress, [0, 1], [32, -26]);
  const y1 = useTransform(scrollYProgress, [0, 1], [-22, 28]);
  const y2 = useTransform(scrollYProgress, [0, 1], [26, -32]);
  const offsets = [y0, y1, y2];

  const trioIds = ['chicken-biryani', 'butter-chicken', 'palak-paneer'];
  const trio = trioIds.map((id) => menuItems.find((m) => m.id === id)).filter(Boolean);

  return (
    <section ref={ref} className="py-14 sm:py-22 bg-[#FDFBF7] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          prefix="What’s on Our"
          highlight="Plate"
          subtitle="Chef-curated signature dishes — hover to illuminate, tap to customize spice level and add to your feast."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-center">
          {trio.map((dish, i) => (
            <motion.button
              key={dish.id}
              type="button"
              style={{ y: offsets[i] }}
              initial={{ opacity: 0.9, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -12 }}
              onClick={() => onOpenFoodModal(dish)}
              className="group flex flex-col items-center text-center cursor-pointer"
            >
              <div className="relative">
                {/* Expanding warm golden aura on hover */}
                <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#D4AF37]/0 via-[#D4AF37]/30 to-[#C4161C]/0 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-105 blur-xl transition-all duration-500 pointer-events-none" />
                {/* Soft studio floor contact shadow */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-3/4 h-7 rounded-full bg-black/15 blur-xl group-hover:w-4/5 group-hover:bg-black/22 transition-all duration-500" />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full p-2.5 bg-white shadow-[0_24px_55px_rgba(26,20,18,0.14)] ring-1 ring-[#ECE2D4] group-hover:ring-[#D4AF37] overflow-hidden transition-all"
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </motion.div>
                <span className="absolute top-3 right-2 z-20 px-3 py-1 rounded-full bg-[#C4161C] text-white text-xs font-extrabold shadow-lg ring-2 ring-white">
                  ${dish.price.toFixed(2)}
                </span>
              </div>

              <div className="mt-8 space-y-1.5">
                <div className="inline-flex items-center gap-1 text-xs font-bold text-[#A9831C]">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                  {dish.rating.toFixed(1)} • {dish.prepTime}
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-[#1A1412] group-hover:text-[#C4161C] transition-colors">
                  {dish.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#665B53] max-w-xs mx-auto line-clamp-2 leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </motion.button>
          ))}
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

  const marqueeItems = [
    'SAFFRON DUM BIRYANI',
    '700°F CLAY TANDOOR',
    'SLOW-SIMMERED CURRIES',
    'OCEAN CITY, MARYLAND',
    'HAND-GROUND WHOLE SPICES',
    'FRESH GARLIC CHILI NAAN',
    'ROYAL CATERING SPREADS',
  ];

  const pageCards = [
    {
      to: '/currybot',
      title: 'Meet CurryBot AI',
      desc: 'Chat with our 24/7 ordering assistant for spice advice, promos & instant cart adds.',
      icon: Bot,
      image: '/images/currybot-mascot.jpg',
      objectPosition: 'center 32%',
      badge: 'AI Assistant',
    },
    {
      to: '/about',
      title: 'Our Story & Craft',
      desc: 'Discover our Coastal Highway heritage, clay tandoor craft & 4.9★ food ratings.',
      icon: Heart,
      image: '/images/lamb-goan-curry.jpg',
      objectPosition: 'center center',
      badge: 'Heritage',
    },
    {
      to: '/gallery',
      title: 'Food & Ambiance Gallery',
      desc: 'Browse high-resolution dishes, glowing copper handis & catering displays.',
      icon: Camera,
      image: '/images/butter-chicken.jpg',
      objectPosition: 'center center',
      badge: 'Showcase',
    },
    {
      to: '/contact',
      title: 'Visit & Contact',
      desc: 'Find hours (Closed Wednesdays), directions on Coastal Hwy & table reservations.',
      icon: MapPin,
      image: '/images/lamb-seekh-kebab.jpg',
      objectPosition: 'center center',
      badge: 'Ocean City, MD',
    },
  ];

  return (
    <div>
      {/* 1. HD Full-Bleed Image Slider Hero */}
      <HeroSection
        onOrderOnline={() => navigate('/menu')}
        onReserveTable={onReserveTable}
      />

      {/* 2. Luxury Kinetic Spice Marquee Ticker */}
      <div className="bg-[#16100D] text-[#F3D87D] py-3 border-y border-[#D4AF37]/25 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8 text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase">
          {[...marqueeItems, ...marqueeItems].map((label, i) => (
            <span key={`${label}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{label}</span>
              <Sparkles className="w-3.5 h-3.5 text-[#DC2626]" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. Scroll-Linked "Ingredient Ballet" Convergence Showcase (just below Hero!) */}
      <IngredientBallet
        onReserveTable={onReserveTable}
        onExploreMenu={() => navigate('/menu?category=biryani')}
      />

      {/* 4. Explore Our Menu — Interactive Orbital Arc Category Switcher */}
      <OrbitalCategoryExplorer
        menuItems={menuItems}
        onNavigateCategory={(catId) => navigate(`/menu?category=${catId}`)}
        onOpenFoodModal={onOpenFoodModal}
      />

      {/* 4. Video 1 Alternating Scroll-Parallax Rotating Dish Courses (Previous Luxury Design) */}
      <ScrollMenuRiver
        menuItems={menuItems}
        onOpenFoodModal={onOpenFoodModal}
        onQuickAdd={onQuickAdd}
        onExploreAll={() => navigate('/menu')}
      />

      {/* 5. Floating Overhead Plate Trio with Scroll-Linked Staggered Parallax */}
      <FloatingPlateTrio menuItems={menuItems} onOpenFoodModal={onOpenFoodModal} />

      {/* 6. Catering for Every Occasion Slider Banner */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <Reveal>
          <div className="relative rounded-[28px] overflow-hidden bg-white border border-[#ECE2D4] shadow-[0_18px_50px_rgba(26,20,18,0.09)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-4 relative h-56 sm:h-64 lg:h-full min-h-[240px] overflow-hidden">
                <BackgroundVideo
                  src="/videos/hero-catering.mp4"
                  poster="/images/hero-catering-full.jpg"
                  objectPosition="center"
                  showControl
                />
                <div className="hidden lg:block absolute inset-y-0 right-0 w-28 z-10 pointer-events-none bg-gradient-to-r from-transparent to-white" />
                <div className="lg:hidden absolute inset-x-0 bottom-0 h-16 z-10 pointer-events-none bg-gradient-to-t from-white to-transparent" />
              </div>

              <div className="lg:col-span-5 px-5 sm:px-8 py-6 lg:py-8 flex flex-col sm:flex-row items-center gap-5 sm:gap-7 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 shrink-0">
                  <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#B91C1C]/8 border border-[#B91C1C]/20 flex items-center justify-center">
                    <Utensils className="w-6 h-6 sm:w-7 sm:h-7 text-[#C4161C]" />
                  </div>
                  <div>
                    <h3 className="font-serif-display text-2xl sm:text-[1.75rem] font-bold text-[#1A1412] leading-tight">
                      Catering for
                    </h3>
                    <p className="font-serif-display italic text-2xl sm:text-[1.75rem] font-bold text-[#C4161C] leading-tight">
                      Every Occasion
                    </p>
                  </div>
                </div>
                <div className="hidden sm:block w-px h-20 bg-[#E6DAC8]" />
                <ul className="space-y-2 text-sm text-[#352B25] font-medium text-left mx-auto sm:mx-0">
                  {['Family Gatherings', 'Corporate Events', 'Birthdays & Celebrations', 'Special Occasions'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#4D8C22] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3 px-5 sm:px-6 pb-7 lg:py-8 lg:pr-10 flex justify-center lg:justify-end">
                <Link
                  to="/catering"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white font-semibold text-sm shadow-[0_10px_28px_rgba(196,22,28,0.3)] hover:shadow-[0_14px_34px_rgba(196,22,28,0.42)] hover:-translate-y-0.5 transition-all group"
                >
                  <span>Explore Catering</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#C4161C]/75 to-[#D4AF37]/60" />
          </div>
        </Reveal>
      </section>

      {/* 7. Scroll-Linked Rotating Plate Guest Reviews (Signature Reference Animation!) */}
      <RotatingReviewShowcase />

      {/* 8. Explore Dedicated Pages Hub */}
      <section className="py-16 sm:py-20 bg-royal-pattern border-t border-[#EDE3D5]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            prefix="Explore Every"
            highlight="Experience"
            subtitle="Step inside each dedicated page of The Curry Culture’s complete digital platform."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {pageCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.to} delay={idx * 0.05}>
                  <Link
                    to={card.to}
                    className="group h-full flex flex-col bg-white rounded-[24px] overflow-hidden border border-[#ECE2D4] shadow-[0_8px_28px_rgba(26,20,18,0.06)] hover:shadow-[0_18px_40px_rgba(26,20,18,0.14)] hover:-translate-y-1.5 transition-all"
                  >
                    <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#F6F0E4]">
                      <img
                        src={card.image}
                        alt={card.title}
                        loading="lazy"
                        style={{ objectPosition: card.objectPosition || 'center center' }}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#16100D]/80 text-[#E8C96A] text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                        {card.badge}
                      </span>
                      <span className="absolute bottom-3 left-3 w-8 h-8 rounded-xl bg-white/95 text-[#C4161C] flex items-center justify-center shadow">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="font-serif-display text-base font-bold text-[#1A1412] group-hover:text-[#C4161C] transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#665B53] leading-relaxed flex-1">
                        {card.desc}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#C4161C]">
                        Open Page <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
