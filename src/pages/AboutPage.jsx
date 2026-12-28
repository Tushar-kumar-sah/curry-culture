import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, ArrowUpRight } from 'lucide-react';
import { FullPageHero } from '../components/ui/HeroVideo';
import {
  SectionHeading,
  Reveal,
  MaskedImageReveal,
  EASE_EDITORIAL,
} from '../components/ui/MotionPrimitives';
import { RESTAURANT_INFO, REVIEWS } from '../data/restaurantData';

function AnimatedCounter({ target, suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      setVal(target);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

export default function AboutPage() {
  return (
    <div className="bg-[#F6F1E9] min-h-screen">
      <FullPageHero
        videoSrc="/videos/hero-about.mp4"
        poster="/images/hero-catering-full.jpg"
        pageLabel="Story"
        eyebrow="Ocean City Heritage"
        titlePrefix="Tradition,"
        titleHighlight="Spice & Fire"
        subtitle="The family recipes, hand-roasted whole spices, and calm coastal hospitality behind The Curry Culture."
      />

      {/* Editorial Opening Split */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <MaskedImageReveal className="aspect-[5/4] overflow-hidden bg-[#E8E0D2]">
              <img
                src="/images/hero-catering-full.jpg"
                alt="Brass serving vessels prepared at The Curry Culture"
                className="w-full h-full object-cover object-center"
              />
            </MaskedImageReveal>
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#75685D] border-b border-[#18120F]/14 pb-3">
              <span>13707 Coastal Hwy · Ocean City, MD</span>
              <span>Brass Banquet Craft</span>
            </div>
          </div>

          <Reveal className="lg:col-span-6 lg:pl-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8A6A2E]">
                Our Story
              </span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-normal text-[#18120F] leading-[1.05]">
              Bringing the royal kitchen of India to{' '}
              <span className="italic text-[#8C1D22]">Ocean City</span>
            </h2>
            <p className="text-[15px] text-[#4A3F37] leading-relaxed">
              Created along Maryland’s Coastal Highway with a singular devotion: slow-simmered gravies, freshly toasted whole spices, and genuine hospitality inside a serene, unhurried dining room.
            </p>
            <p className="text-[15px] text-[#4A3F37] leading-relaxed">
              Whether you favor velvety Butter Chicken, Char-Grilled Tandoori Skewers, hand-pleated Himalayan Chicken Momos, or fiery Goan Lamb Curry calibrated to your exact spice preference, every dish is cooked fresh to order.
            </p>

            {/* Hairline Culinary Pillars */}
            <div className="pt-4 border-t border-[#18120F]/14 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {[
                { num: '01', title: 'Custom Heat Tiers', desc: 'Mild, Medium, Spicy, or Authentic Indian Hot.' },
                { num: '02', title: 'Plant-Forward Craft', desc: 'Fresh vegetarian and vegan curries cooked separately.' },
                { num: '03', title: 'Roasted Daily', desc: 'Whole spices ground in-house for layered aroma.' },
                { num: '04', title: 'Calm Hospitality', desc: 'Spotless, welcoming coastal dining room.' },
              ].map((p) => (
                <div key={p.num} className="pb-4 border-b border-[#18120F]/10">
                  <span className="text-[10px] tracking-[0.22em] text-[#8A6A2E] tabular-nums">
                    {p.num}
                  </span>
                  <h3 className="font-serif-display text-xl text-[#18120F] mt-1">{p.title}</h3>
                  <p className="text-xs text-[#6A5C52] mt-1 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reversed Clay Tandoor Feature Split */}
      <section className="bg-[#EDE5D8] border-y border-[#18120F]/10 py-20 sm:py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5 order-2 lg:order-1 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#8A6A2E] block">
              The Heart of the Kitchen
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-normal text-[#18120F] leading-[1.05]">
              700°F clay-oven <span className="italic text-[#8C1D22]">smoke &amp; char</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4A3F37] leading-relaxed">
              Our traditional tandoor sears yogurt-marinated meats and blisters hand-stretched garlic chili naan in seconds, locking in moisture and that unmistakable live-fire perfume.
            </p>
          </Reveal>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <MaskedImageReveal direction="left" className="aspect-[16/9] overflow-hidden bg-[#E8E0D2]">
              <img
                src="/images/lamb-seekh-kebab.jpg"
                alt="Char-grilled Lamb Seekh Kebabs straight from the clay oven"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </MaskedImageReveal>
          </div>
        </div>
      </section>

      {/* Dark Espresso Metrics Band */}
      <section className="bg-[#120D0A] text-[#F6F1E9] py-16 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {[
            { value: 4.9, decimals: 1, suffix: ' / 5', label: 'Food Rating' },
            { value: 428, decimals: 0, suffix: '+', label: 'Verified Reviews' },
            { value: 45, decimals: 0, suffix: '+', label: 'Heritage Recipes' },
            { value: 100, decimals: 0, suffix: '%', label: 'Cooked to Order' },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="border-t border-[#F6F1E9]/15 pt-5">
              <div className="font-serif-display text-4xl sm:text-5xl text-[#D6B87A]">
                <AnimatedCounter target={s.value} suffix={s.suffix} decimals={s.decimals} />
              </div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-stone-400 mt-2">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial Guest Ratings & Reviews Ledger */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Guest Ledger"
          prefix="Loved Across"
          highlight="Ocean City"
          subtitle="Verified feedback from coastal locals and visitors along Coastal Highway."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Ratings Breakdown */}
          <Reveal className="lg:col-span-4 space-y-6">
            <div className="pb-6 border-b border-[#18120F]/14">
              <div className="font-serif-display text-7xl text-[#18120F] leading-none tabular-nums">
                {RESTAURANT_INFO.rating}
              </div>
              <div className="flex items-center gap-1 mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#B58E46] text-[#B58E46]" />
                ))}
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#75685D] mt-2">
                {RESTAURANT_INFO.reviewCount}+ verified guest reviews
              </p>
            </div>

            <div className="space-y-5">
              {[
                { label: 'Food & Flavor', val: RESTAURANT_INFO.ratingsBreakdown.food },
                { label: 'Atmosphere', val: RESTAURANT_INFO.ratingsBreakdown.atmosphere },
                { label: 'Hospitality & Service', val: RESTAURANT_INFO.ratingsBreakdown.service },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between text-xs uppercase tracking-[0.18em] mb-2">
                    <span className="text-[#4A3F37]">{bar.label}</span>
                    <span className="text-[#18120F] tabular-nums">{bar.val} / 5.0</span>
                  </div>
                  <div className="h-[2px] w-full bg-[#18120F]/12 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(bar.val / 5) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                      className="h-full bg-[#8C1D22]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <a
              href={RESTAURANT_INFO.selflaneUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium text-[#18120F] hover:text-[#8C1D22] border-b border-[#18120F]/35 hover:border-[#8C1D22] pb-1 transition-colors"
            >
              View Selflane Listing <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Reveal>

          {/* Reviews Grid */}
          <div className="lg:col-span-8 divide-y divide-[#18120F]/14 border-t border-[#18120F]/14">
            {REVIEWS.map((r, idx) => (
              <Reveal key={r.id} delay={idx * 0.05} className="py-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex gap-1">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#B58E46] text-[#B58E46]" />
                    ))}
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#8A6A2E]">
                    {r.dish}
                  </span>
                </div>
                <p className="font-serif-display italic text-xl sm:text-2xl text-[#18120F] leading-snug">
                  “{r.comment}”
                </p>
                <div className="mt-4 text-xs text-[#75685D] uppercase tracking-[0.18em]">
                  <strong className="text-[#18120F] font-medium">{r.name}</strong> · {r.source} · {r.date}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
