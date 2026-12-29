import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Flame, Leaf, Award, HeartHandshake, Star, ExternalLink } from 'lucide-react';
import { FullPageHero } from '../components/ui/HeroVideo';
import { SectionHeading, Reveal, ParallaxWrap } from '../components/ui/MotionPrimitives';
import { RESTAURANT_INFO, REVIEWS } from '../data/restaurantData';

function AnimatedCounter({ target, suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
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
    <span ref={ref}>
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

export default function AboutPage() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <FullPageHero
        videoSrc="/videos/hero-about.mp4"
        poster="/images/hero-catering-full.jpg"
        pageLabel="About Us"
        eyebrow="Ocean City Heritage"
        badgeText="Story Reel"
        titlePrefix="Crafted With"
        titleHighlight="Tradition & Fire"
        subtitle="Discover the family recipes, hand-roasted whole spices, and warm coastal hospitality behind The Curry Culture."
      />

      {/* Heritage Story */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <ParallaxWrap offset={22}>
              <div className="rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(26,20,18,0.14)] border border-[#ECE2D4]">
                <img
                  src="/images/hero-catering-full.jpg"
                  alt="The Curry Culture luxury brass banquet and catering display"
                  className="w-full h-[320px] sm:h-[420px] object-cover object-center"
                />
              </div>
            </ParallaxWrap>

            <motion.div
              initial={{ opacity: 0, y: 34, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative sm:absolute sm:-bottom-8 sm:-right-4 mt-4 sm:mt-0 w-full sm:w-[240px] rounded-[22px] overflow-hidden shadow-[0_20px_48px_rgba(26,20,18,0.22)] border-4 border-[#FDFBF7]"
            >
              <img
                src="/images/tandoori-chicken.jpg"
                alt="Sizzling char-grilled tandoori chicken from our clay oven"
                className="w-full h-40 object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white">
                <div className="text-[11px] font-bold text-[#E8C96A]">700°F Clay Tandoor</div>
                <div className="text-[10px] text-white/80">Smoky kebabs & blistered naan</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -top-5 -left-4 items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-[0_14px_34px_rgba(26,20,18,0.12)] border border-[#E7DAC6]"
            >
              <span className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center">
                <Award className="w-5 h-5 text-[#A9831C]" />
              </span>
              <div>
                <div className="text-sm font-extrabold text-[#1A1412]">4.9 / 5 Food</div>
                <div className="text-[11px] text-[#665B53]">Ocean City Hidden Gem</div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <Reveal>
              <span className="font-script text-3xl sm:text-4xl text-[#C4161C]">Our Story</span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1A1412] leading-tight mt-1">
                Bringing the Royal Taste of India to{' '}
                <span className="italic text-[#C4161C]">Ocean City</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5C4E43] leading-relaxed">
                Nestled along Coastal Highway at 13707 Coastal Hwy, The Curry Culture was created
                with a simple devotion: slow-simmered recipes, hand-toasted whole spices, and
                genuine Indian hospitality in a calm, inviting coastal dining room.
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#5C4E43] leading-relaxed">
                Whether you crave mild creamy Butter Chicken, Char-Grilled Tandoori Skewers, hand-pleated
                Himalayan Chicken Momos, or fiery Goan Lamb Curry customized to your exact heat
                level, every plate is cooked fresh to order.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  { icon: Flame, title: 'Custom Spice Levels', desc: 'Mild, Medium, Spicy, or Authentic Hot' },
                  { icon: Leaf, title: 'Vibrant Veg & Vegan', desc: 'Freshly prepared plant-forward curries' },
                  { icon: Award, title: 'House-Ground Spices', desc: 'Roasted daily for unmistakable aroma' },
                  { icon: HeartHandshake, title: 'Warm Hospitality', desc: 'Spotless serene coastal dining room' },
                ].map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.title}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#ECE2D4] shadow-sm"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#B91C1C]/10 flex items-center justify-center shrink-0">
                        <Icon className="w-4.5 h-4.5 text-[#C4161C]" />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#1A1412]">{p.title}</div>
                        <div className="text-xs text-[#6B5D52]">{p.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#E6DAC8] text-center sm:text-left">
                {[
                  { value: 4.9, decimals: 1, suffix: '★', label: 'Food Rating' },
                  { value: 428, decimals: 0, suffix: '+', label: 'Happy Reviews' },
                  { value: 45, decimals: 0, suffix: '+', label: 'Classic Recipes' },
                  { value: 100, decimals: 0, suffix: '%', label: 'Made Fresh' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-serif-display text-2xl sm:text-3xl font-extrabold text-[#C4161C]">
                      <AnimatedCounter target={s.value} suffix={s.suffix} decimals={s.decimals} />
                    </div>
                    <div className="text-xs text-[#665B53] font-medium mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Guest Reviews & Rating Breakdown */}
      <section className="py-16 sm:py-22 bg-[#F8F3EA] border-t border-[#ECE2D4]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            prefix="Loved Across"
            highlight="Ocean City"
            subtitle="Read why locals and coastal visitors rate The Curry Culture among Maryland’s standout Indian dining experiences."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Reveal className="lg:col-span-4">
              <div className="h-full rounded-[28px] bg-dark-luxury text-white p-7 flex flex-col justify-between shadow-xl border border-[#D4AF37]/25">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#E8C96A] font-bold">
                    Guest Ratings
                  </span>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="font-serif-display text-6xl font-extrabold text-white leading-none">
                      {RESTAURANT_INFO.rating}
                    </span>
                    <div className="pb-1">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                        ))}
                      </div>
                      <div className="text-xs text-stone-300 mt-1">
                        Based on {RESTAURANT_INFO.reviewCount}+ verified reviews
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 space-y-4">
                    {[
                      { label: 'Food & Flavor', val: RESTAURANT_INFO.ratingsBreakdown.food },
                      { label: 'Atmosphere', val: RESTAURANT_INFO.ratingsBreakdown.atmosphere },
                      { label: 'Hospitality & Service', val: RESTAURANT_INFO.ratingsBreakdown.service },
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div className="flex justify-between text-xs font-semibold mb-1.5">
                          <span className="text-stone-200">{bar.label}</span>
                          <span className="text-[#E8C96A]">{bar.val} / 5.0</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${(bar.val / 5) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-[#C4161C] to-[#D4AF37]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={RESTAURANT_INFO.selflaneUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#120E0C] border border-white/20 text-xs font-bold transition-all"
                >
                  View Selflane Listing <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {REVIEWS.map((r, idx) => (
                <Reveal key={r.id} delay={idx * 0.08}>
                  <div className="h-full bg-white rounded-[24px] p-6 border border-[#ECE2D4] shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex gap-0.5">
                          {[...Array(r.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                          ))}
                        </div>
                        <span className="text-[11px] font-semibold text-[#7A6B5F]">{r.date}</span>
                      </div>
                      <p className="text-sm text-[#3F342D] leading-relaxed italic">“{r.comment}”</p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#F2E9DD] flex items-center justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm text-[#1A1412]">{r.name}</div>
                        <div className="text-[11px] text-[#7A6B5F]">{r.source}</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#FDF3E3] text-[#8F6512] text-[10px] font-bold">
                        {r.dish}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
