import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ScrollMenuRiver from '../components/ScrollMenuRiver';
import OrbitalMenuShowcase from '../components/OrbitalMenuShowcase';
import RotatingReviewShowcase from '../components/RotatingReviewShowcase';
import { SectionHeading, Reveal, EASE_EDITORIAL } from '../components/ui/MotionPrimitives';
import { RESTAURANT_INFO } from '../data/restaurantData';

/**
 * Video 1-inspired split editorial slab over a dark obsidian backdrop:
 * photo on one side, crisp ivory editorial card slightly overlapping the seam.
 */
function DarkSplitEditorialCard({
  image,
  imageAlt,
  kicker,
  title,
  description,
  meta,
  ctaLabel,
  ctaTo,
  reverse = false,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const cardY = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  return (
    <section ref={ref} className="bg-[#120F0E] py-20 sm:py-26 overflow-x-clip">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <motion.div
            style={{ y: photoY }}
            className={`lg:col-span-6 relative aspect-[4/3] overflow-hidden bg-[#1D1917] ${
              reverse ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, x: reverse ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
            className={`lg:col-span-6 relative z-10 bg-[#FCFAF6] text-[#18120F] p-8 sm:p-12 lg:p-14 shadow-[0_28px_70px_rgba(0,0,0,0.45)] ${
              reverse ? 'lg:order-1 lg:-mr-10' : 'lg:order-2 lg:-ml-10'
            }`}
          >
            <span className="font-serif-display italic text-2xl text-[#8A6A2E] block mb-1">
              {kicker}
            </span>
            <h2 className="font-serif-display text-4xl sm:text-[2.9rem] font-normal leading-[1.04] tracking-[-0.015em] text-[#18120F]">
              {title}
            </h2>
            <p className="mt-4 text-sm text-[#4A3F37] leading-relaxed">
              {description}
            </p>
            {meta && (
              <div className="mt-6 pt-5 border-t border-[#18120F]/12 flex flex-wrap gap-x-8 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-[#75685D]">
                {meta.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            )}
            <div className="mt-7">
              <Link
                to={ctaTo}
                className="group inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#18120F] hover:text-[#8C1D22] border-b border-[#18120F]/35 hover:border-[#8C1D22] pb-1 transition-colors"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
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
      {/* 1. Dark Obsidian Cinematic Hero */}
      <HeroSection
        onOrderOnline={() => navigate('/menu')}
        onReserveTable={onReserveTable}
      />

      {/* 2. Video 1 "Our Story" Overlapping Dark Split Card */}
      <DarkSplitEditorialCard
        image="/images/hero-catering-full.jpg"
        imageAlt="Warm brass vessels prepared fresh at The Curry Culture"
        kicker="Discover"
        title="Our Story"
        description="Nestled along Ocean City’s Coastal Highway, The Curry Culture blends family recipes, freshly toasted whole spices, and 700°F clay-oven artistry inside a calm, unhurried coastal dining room."
        meta={[
          `${RESTAURANT_INFO.ratingsBreakdown.food}★ Food Score`,
          '700°F Clay Tandoor',
          '45+ Heritage Recipes',
        ]}
        ctaLabel="More About Us"
        ctaTo="/about"
      />

      {/* 3. Video 1 Alternating Scroll-Linked Rotating Plate Menu */}
      <ScrollMenuRiver
        menuItems={menuItems}
        onOpenFoodModal={onOpenFoodModal}
        onQuickAdd={onQuickAdd}
        onExploreAll={() => navigate('/menu')}
      />

      {/* 4. Video 2 Interactive Orbital Arc Menu Switcher */}
      <OrbitalMenuShowcase
        menuItems={menuItems}
        onOpenFoodModal={onOpenFoodModal}
        onQuickAdd={onQuickAdd}
      />

      {/* 5. Video 1 "Catering & Events" Overlapping Split Card */}
      <DarkSplitEditorialCard
        image="/images/hero-butter-full.jpg"
        imageAlt="Royal butter chicken and catering feast display"
        kicker="Discover"
        title="Catering & Events"
        description="From boardwalk weddings and coastal corporate luncheons to milestone family gatherings — delivered piping hot in gleaming brass chafing displays with tailored spice levels."
        meta={['Family Gatherings', 'Corporate Luncheons', 'Custom Menus']}
        ctaLabel="Explore Catering"
        ctaTo="/catering"
        reverse
      />

      {/* 6. Editorial Guest Reviews Slider */}
      <RotatingReviewShowcase />

      {/* 7. Video 1 Full-Bleed Dark "Book Your Table" Ending Banner */}
      <section className="relative min-h-[420px] sm:min-h-[490px] flex items-center justify-center overflow-hidden bg-[#120D0A] text-center px-5">
        <img
          src="/images/hero-catering-full.jpg"
          alt="Evening banquet setup at The Curry Culture"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-42"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#120D0A]/75 via-[#120D0A]/55 to-[#120D0A]/85"
        />
        <Reveal className="relative z-10 max-w-xl space-y-5">
          <span className="font-serif-display italic text-2xl sm:text-3xl text-[#D6B87A] block">
            Reservation
          </span>
          <h2 className="font-serif-display text-4xl sm:text-6xl font-normal text-[#F6F1E9] leading-tight">
            Book Your Table
          </h2>
          <p className="text-sm text-stone-300 leading-relaxed">
            {RESTAURANT_INFO.address} · Mon–Tue &amp; Thu–Sun, 12:00 – 8:45 PM (Closed Wednesdays)
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onReserveTable}
              className="px-8 py-4 border border-[#F6F1E9]/55 hover:bg-[#F6F1E9] text-[#F6F1E9] hover:text-[#120D0A] text-[11px] uppercase tracking-[0.24em] font-medium transition-colors cursor-pointer"
            >
              Online Booking
            </button>
            <Link
              to="/menu"
              className="px-8 py-4 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] text-[11px] uppercase tracking-[0.24em] font-medium transition-colors"
            >
              Order Online
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 8. Inside The Culture Directory */}
      <section className="py-20 sm:py-26 bg-[#F6F1E9]">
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
                <Link to={card.to} className="group flex flex-col h-full">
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
