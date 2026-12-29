import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  CalendarDays,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { FullPageHero } from '../components/ui/HeroVideo';
import { Reveal } from '../components/ui/MotionPrimitives';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function ContactPage({ onOpenReserve }) {
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <FullPageHero
        videoSrc="/videos/hero-contact.mp4"
        poster="/images/catering-buffet.jpg"
        pageLabel="Contact"
        eyebrow="13707 Coastal Hwy • Ocean City, MD"
        badgeText="Visit Reel"
        titlePrefix="Visit &"
        titleHighlight="Contact Us"
        subtitle="Walk in along Coastal Highway, reserve your evening table, or reach out for allergy accommodations and private events."
      >
        <button
          onClick={onOpenReserve}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white text-sm font-bold shadow-lg cursor-pointer"
        >
          <CalendarDays className="w-4 h-4" /> Reserve a Table
        </button>
      </FullPageHero>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Reveal className="lg:col-span-6 space-y-5">
            <div className="rounded-[28px] bg-white border border-[#ECE2D4] p-5 sm:p-8 shadow-[0_12px_36px_rgba(26,20,18,0.08)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#B91C1C]/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#C4161C]" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#7A6B5F]">Address</div>
                      <div className="text-sm font-semibold text-[#1A1412] mt-0.5">{RESTAURANT_INFO.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#B91C1C]/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#C4161C]" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#7A6B5F]">Phone</div>
                      <a href={RESTAURANT_INFO.phoneHref} className="text-sm font-semibold text-[#C4161C] hover:underline mt-0.5 block">
                        {RESTAURANT_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#B91C1C]/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#C4161C]" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#7A6B5F]">Email</div>
                      <div className="text-sm font-semibold text-[#1A1412] mt-0.5">{RESTAURANT_INFO.email}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A6B5F] mb-2.5">
                    <Clock className="w-4 h-4 text-[#C4161C]" /> Opening Hours
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {RESTAURANT_INFO.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex justify-between py-1 border-b border-dashed border-[#ECE2D4] last:border-0"
                      >
                        <span className="font-medium text-[#3F342D]">{h.day}</span>
                        <span className={h.open ? 'font-semibold text-[#1A1412]' : 'font-bold text-[#C4161C]'}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl overflow-hidden border border-[#E6DAC8] map-grid-bg relative h-52 flex items-center justify-center">
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 bg-amber-200/80 rotate-12" />
                <div className="absolute inset-y-0 right-0 w-1/4 bg-sky-200/60" />
                <div className="relative z-10 text-center bg-white/95 backdrop-blur-sm px-5 py-4 rounded-2xl shadow-lg border border-[#ECE2D4]">
                  <div className="w-9 h-9 mx-auto -mt-9 mb-1.5 rounded-full bg-[#C4161C] text-white flex items-center justify-center shadow-lg ring-4 ring-white">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div className="font-serif-display font-bold text-sm text-[#1A1412]">The Curry Culture</div>
                  <div className="text-[11px] text-[#665B53]">13707 Coastal Hwy • Ocean City, MD</div>
                  <div className="mt-2.5 flex items-center justify-center gap-2">
                    <a
                      href="https://maps.google.com/?q=13707+Coastal+Hwy+Ocean+City+MD+21842"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#16100D] text-white text-[11px] font-semibold hover:bg-[#C4161C] transition-colors"
                    >
                      Get Directions <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      onClick={onOpenReserve}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F6F0E4] text-[#C4161C] text-[11px] font-semibold hover:bg-[#C4161C] hover:text-white transition-colors cursor-pointer"
                    >
                      <CalendarDays className="w-3 h-3" /> Book Table
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="h-full rounded-[28px] bg-white border border-[#ECE2D4] p-5 sm:p-8 shadow-[0_12px_36px_rgba(26,20,18,0.08)] flex flex-col justify-between">
              <div>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#1A1412]">
                  Send Us a Message
                </h2>
                <p className="text-sm text-[#665B53] mt-1">
                  Questions about dietary allergies, private dining, or catering platters? Our Ocean City team replies promptly.
                </p>

                {contactSent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 p-6 rounded-2xl bg-[#4D8C22]/10 border border-[#4D8C22]/30 text-center"
                  >
                    <CheckCircle2 className="w-10 h-10 text-[#4D8C22] mx-auto mb-2" />
                    <div className="font-serif-display text-xl font-bold text-[#1A1412]">Message Received!</div>
                    <p className="text-sm text-[#5C4E43] mt-1">Thank you for reaching out. Our manager will respond shortly.</p>
                    <button
                      onClick={() => setContactSent(false)}
                      className="mt-4 px-5 py-2 rounded-full bg-[#16100D] text-white text-xs font-semibold cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4E4239] mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Priya Sharma"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E6DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C4161C]/30 focus:border-[#C4161C]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4E4239] mb-1">Phone Number</label>
                        <input
                          type="tel"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          placeholder="(410) 555-0192"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E6DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C4161C]/30 focus:border-[#C4161C]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4E4239] mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E6DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C4161C]/30 focus:border-[#C4161C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4E4239] mb-1">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Tell us about your visit, allergy questions, or upcoming celebration..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#E6DAC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C4161C]/30 focus:border-[#C4161C] resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white font-semibold text-sm shadow-lg cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
