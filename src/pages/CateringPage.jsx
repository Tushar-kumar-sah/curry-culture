import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, Check } from 'lucide-react';
import { FullPageHero } from '../components/ui/HeroVideo';
import { SectionHeading, Reveal } from '../components/ui/MotionPrimitives';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { AnimatedCheckmark } from '../components/ui/BrandTouchpoints';

const PACKAGES = [
  {
    name: 'Coastal Lunch Spread',
    pricePerGuest: 22,
    tag: 'Corporate Favorite',
    image: '/images/samosas.jpg',
    includes: [
      'Crispy Vegetable Samosas & Mint Chutney',
      'Choice of 2 Classic Curries (Chicken or Veg)',
      'Saffron Basmati Rice & Warm Butter Naan',
      'Warm Gulab Jamun Dessert Tray',
    ],
  },
  {
    name: 'Signature Celebration Feast',
    pricePerGuest: 28,
    tag: 'Most Popular',
    image: '/images/hero-catering-full.jpg',
    includes: [
      'Chicken Momo & Paneer Tikka Skewers',
      'Chicken Biryani & Butter Chicken Trays',
      'Palak Paneer & Garlic Chili Naan',
      'Cucumber Raita, Gulab Jamun & Mango Lassi',
    ],
  },
  {
    name: 'Royal Wedding & Gala',
    pricePerGuest: 38,
    tag: 'Full Service',
    image: '/images/lamb-seekh-kebab.jpg',
    includes: [
      'Full Tandoori & Kebab Platter Display',
      'TCC Special Biryani & Lamb Goan Curry',
      '3 Vegetarian Specialties & Assorted Naan',
      'Brass Chafing Setup, Labels & Staffing Option',
    ],
  },
];

export default function CateringPage({ onSubmitCatering }) {
  const [selectedPkg, setSelectedPkg] = useState(PACKAGES[1].name);
  const [eventType, setEventType] = useState('Family Gathering');
  const [guests, setGuests] = useState(50);
  const [date, setDate] = useState('2027-01-20');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const pkg = PACKAGES.find((p) => p.name === selectedPkg) || PACKAGES[1];
  const estimate = guests * pkg.pricePerGuest;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitCatering({
      title: `${eventType} — ${name} (${selectedPkg})`,
      date,
      guests,
      total: estimate,
    });
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F6F1E9] min-h-screen">
      <FullPageHero
        videoSrc="/videos/hero-catering.mp4"
        poster="/images/hero-catering-full.jpg"
        pageLabel="Catering"
        eyebrow="Ocean City & Eastern Shore Events"
        titlePrefix="Catering for"
        titleHighlight="Every Occasion"
        subtitle="Corporate lunches, boardwalk weddings, and private celebrations — served hot in brass chafing trays with tailored spice levels."
      >
        <a
          href="#quote-form"
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
        >
          Request a Quote <ArrowRight className="w-3.5 h-3.5" />
        </a>
        <a
          href={RESTAURANT_INFO.phoneHref}
          className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#F6F1E9]/35 hover:border-[#D6B87A] text-[#F6F1E9] text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#D6B87A]" /> {RESTAURANT_INFO.phone}
        </a>
      </FullPageHero>

      {/* Editorial Package Tiers */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Banquet Menus"
          prefix="Curated Catering"
          highlight="Packages"
          subtitle="Flexible spreads adapted for vegetarian, vegan, gluten-free, and halal guest preferences."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-9 items-stretch">
          {PACKAGES.map((p, idx) => {
            const isSel = selectedPkg === p.name;
            return (
              <Reveal key={p.name} delay={idx * 0.06} className="flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E0D2]">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#120D0A]/80 text-[#D6B87A] text-[10px] uppercase tracking-[0.2em]">
                    {p.tag}
                  </span>
                </div>

                <div
                  className={`pt-6 pb-6 border-b flex flex-col flex-1 transition-colors ${
                    isSel ? 'border-[#8C1D22]' : 'border-[#18120F]/14'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif-display text-2xl sm:text-[1.75rem] text-[#18120F]">
                      {p.name}
                    </h3>
                    <span className="font-serif-display text-2xl text-[#8C1D22] tabular-nums shrink-0">
                      ${p.pricePerGuest}
                      <span className="font-sans text-[11px] text-[#75685D]"> /guest</span>
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#4A3F37] flex-1">
                    {p.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check className="w-3.5 h-3.5 text-[#8A6A2E] shrink-0 mt-1" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#quote-form"
                    onClick={() => setSelectedPkg(p.name)}
                    className={`mt-7 w-full py-3.5 text-center text-[11px] uppercase tracking-[0.2em] font-medium transition-colors ${
                      isSel
                        ? 'bg-[#8C1D22] text-[#F6F1E9]'
                        : 'border border-[#18120F]/25 text-[#18120F] hover:bg-[#18120F] hover:text-[#F6F1E9]'
                    }`}
                  >
                    {isSel ? 'Selected Package' : 'Select Package'}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Full-Width Split Estimator & Form */}
      <section
        id="quote-form"
        className="grid grid-cols-1 lg:grid-cols-12 border-t border-[#18120F]/12"
      >
        <div className="lg:col-span-5 bg-[#120D0A] text-[#F6F1E9] px-6 sm:px-12 lg:px-16 py-16 sm:py-22 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#D6B87A]">
              Instant Quote Estimator
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-normal leading-[1.05] mt-3">
              Plan your <span className="italic text-[#D6B87A]">event spread</span>
            </h2>
            <p className="mt-4 text-sm text-stone-300/85 leading-relaxed max-w-sm">
              Adjust your guest count and selected package for an instant estimate. Inquiries go live to our Admin Catering console.
            </p>

            <div className="mt-10 divide-y divide-[#F6F1E9]/12 border-y border-[#F6F1E9]/12 text-sm">
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-stone-400">Package</span>
                <span className="text-[#D6B87A] text-right">{selectedPkg}</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-stone-400">Guests</span>
                <span className="tabular-nums">{guests}</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-stone-400">Event Date</span>
                <span className="tabular-nums">{date}</span>
              </div>
              <div className="py-5 flex items-baseline justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.2em] text-stone-300">
                  Estimated Total
                </span>
                <span className="font-serif-display text-4xl text-[#D6B87A] tabular-nums">
                  ${estimate.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-10 text-xs text-stone-400 tracking-wide">
            Serving Ocean City, Bethany Beach, Berlin &amp; Salisbury.
          </p>
        </div>

        <div className="lg:col-span-7 bg-[#EDE5D8] px-6 sm:px-12 lg:px-16 py-16 sm:py-22">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4"
            >
              <AnimatedCheckmark size={72} />
              <h3 className="font-serif-display text-4xl text-[#18120F]">
                Inquiry Received
              </h3>
              <p className="text-sm text-[#4A3F37] max-w-md">
                Your inquiry for <strong>{guests} guests</strong> on <strong>{date}</strong> is now live in the Admin Catering pipeline.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-6 py-3 bg-[#18120F] text-[#F6F1E9] text-[11px] uppercase tracking-[0.2em] font-medium cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.22em] text-[#75685D] block mb-2">
                    Event Type
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] focus:outline-none focus:border-[#8C1D22]"
                  >
                    {[
                      'Family Gathering',
                      'Corporate Event',
                      'Wedding / Gala',
                      'Birthday Party',
                      'Beach Celebration',
                    ].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.22em] text-[#75685D] block mb-2">
                    Event Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] focus:outline-none focus:border-[#8C1D22]"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] uppercase tracking-[0.22em] text-[#75685D] mb-2">
                  <span>Estimated Guest Count</span>
                  <span className="text-[#8C1D22] font-semibold tabular-nums">
                    {guests} Guests
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={300}
                  step={5}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full accent-[#8C1D22]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  required
                  placeholder="Your Name / Company"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] placeholder-[#8A7C70] focus:outline-none focus:border-[#8C1D22]"
                />
                <input
                  required
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] placeholder-[#8A7C70] focus:outline-none focus:border-[#8C1D22]"
                />
              </div>
              <input
                required
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] placeholder-[#8A7C70] focus:outline-none focus:border-[#8C1D22]"
              />
              <textarea
                rows={3}
                placeholder="Dietary needs, spice preferences, or venue details..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] placeholder-[#8A7C70] focus:outline-none focus:border-[#8C1D22] resize-none"
              />
              <button
                type="submit"
                className="w-full py-4 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] text-[11px] uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer"
              >
                Request Catering Proposal (${estimate.toLocaleString()} est.)
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
