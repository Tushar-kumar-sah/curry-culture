import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Users,
  CalendarDays,
  Sparkles,
  Phone,
  ArrowRight,
  Utensils,
} from 'lucide-react';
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
    featured: true,
    image: '/images/catering-buffet.jpg',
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
    image: '/images/tandoori-chicken.jpg',
    includes: [
      'Full Tandoori & Kebab Live Platter Display',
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
    <div className="bg-[#FDFBF7] min-h-screen">
      <FullPageHero
        videoSrc="/videos/hero-catering.mp4"
        poster="/images/catering-buffet.jpg"
        pageLabel="Catering"
        eyebrow="Ocean City & Eastern Shore Events"
        badgeText="Banquet Reel"
        titlePrefix="Catering for"
        titleHighlight="Every Occasion"
        subtitle="Corporate lunches, weddings, birthdays, and coastal family feasts — delivered hot in brass-inspired chafing trays with custom spice levels."
      >
        <a
          href="#quote-form"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white text-sm font-bold shadow-lg"
        >
          Request a Quote <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href={RESTAURANT_INFO.phoneHref}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold border border-white/25 backdrop-blur-md"
        >
          <Phone className="w-4 h-4 text-[#F3C969]" /> {RESTAURANT_INFO.phone}
        </a>
      </FullPageHero>

      {/* Catering Packages */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <SectionHeading
          prefix="Curated Catering"
          highlight="Packages"
          subtitle="Flexible menus tailored for vegetarian, vegan, gluten-free, and halal guest preferences."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PACKAGES.map((p, idx) => {
            const isSel = selectedPkg === p.name;
            return (
              <Reveal key={p.name} delay={idx * 0.08}>
                <div
                  className={`h-full rounded-[26px] overflow-hidden bg-white border flex flex-col transition-all ${
                    p.featured || isSel
                      ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/30 shadow-[0_20px_50px_rgba(26,20,18,0.12)]'
                      : 'border-[#ECE2D4] shadow-sm'
                  }`}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#16100D]/85 text-[#E8C96A] text-[10px] font-bold uppercase tracking-wider">
                      {p.tag}
                    </span>
                    <div className="absolute bottom-3 left-4 text-white">
                      <span className="text-3xl font-extrabold">${p.pricePerGuest}</span>
                      <span className="text-xs text-white/80"> / guest</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-serif-display text-2xl font-bold text-[#1A1412]">{p.name}</h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#4E4239] flex-1">
                      {p.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#4D8C22] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#quote-form"
                      onClick={() => setSelectedPkg(p.name)}
                      className={`mt-6 w-full py-3 rounded-full text-center text-sm font-bold transition-all ${
                        isSel
                          ? 'bg-[#C4161C] text-white shadow-md'
                          : 'bg-[#16100D] hover:bg-[#C4161C] text-white'
                      }`}
                    >
                      {isSel ? 'Selected Package ✓' : 'Select Package'}
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Live Quote Calculator + Booking Form */}
      <section id="quote-form" className="py-14 sm:py-18 bg-[#F8F3EA] border-t border-[#ECE2D4]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[32px] border border-[#ECE2D4] shadow-[0_20px_50px_rgba(26,20,18,0.1)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Summary Panel */}
            <div className="lg:col-span-5 bg-dark-luxury text-white p-5 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#E8C96A] text-xs font-bold mb-4">
                  <Sparkles className="w-3.5 h-3.5" /> Instant Quote Estimator
                </div>
                <h2 className="font-serif-display text-3xl font-bold leading-tight">
                  Plan Your Event Menu
                </h2>
                <p className="mt-2.5 text-sm text-stone-300 leading-relaxed">
                  Adjust guest count and package to preview your estimated spread — submissions go straight to our Admin Catering Console.
                </p>

                <div className="mt-6 space-y-3 text-sm bg-white/8 rounded-2xl p-4 border border-white/10">
                  <div className="flex justify-between">
                    <span className="text-stone-300">Package</span>
                    <strong className="text-right text-[#E8C96A]">{selectedPkg}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-300 inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Guests</span>
                    <strong>{guests}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-300 inline-flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" /> Event Date</span>
                    <strong>{date}</strong>
                  </div>
                  <div className="pt-3 border-t border-white/15 flex justify-between items-baseline">
                    <span className="text-stone-200 font-semibold">Estimated Total</span>
                    <span className="font-serif-display text-3xl font-extrabold text-[#F3C969]">
                      ${estimate.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-stone-300">
                <Utensils className="w-4 h-4 text-[#C4161C]" />
                <span>Serving Ocean City, Bethany Beach, Berlin & Salisbury.</span>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 p-5 sm:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4"
                >
                  <AnimatedCheckmark size={76} />
                  <h3 className="font-serif-display text-3xl font-bold text-[#1A1412]">
                    Catering Inquiry Received!
                  </h3>
                  <p className="text-sm text-[#5C4E43] max-w-md">
                    Your inquiry for <strong>{guests} guests</strong> on <strong>{date}</strong> is now live in the Admin Dashboard Catering pipeline.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#C4161C] text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#4E4239] block mb-1">Event Type</label>
                      <select
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                      >
                        {['Family Gathering', 'Corporate Event', 'Wedding / Gala', 'Birthday Party', 'Beach Celebration'].map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[#4E4239] block mb-1">Event Date</label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#4E4239] mb-1.5">
                      <span>Estimated Guest Count</span>
                      <span className="text-[#C4161C]">{guests} Guests</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={300}
                      step={5}
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full accent-[#C4161C]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      placeholder="Your Name / Company"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                    />
                    <input
                      required
                      placeholder="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                    />
                  </div>
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                  />
                  <textarea
                    rows={3}
                    placeholder="Dietary needs, spice preferences, or venue details..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white font-bold text-sm shadow-lg cursor-pointer"
                  >
                    Request Custom Catering Proposal (${estimate.toLocaleString()} est.)
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
