import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, Send } from 'lucide-react';
import { FullPageHero } from '../components/ui/HeroVideo';
import { Reveal } from '../components/ui/MotionPrimitives';
import { AnimatedCheckmark } from '../components/ui/BrandTouchpoints';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function ContactPage({ onOpenReserve }) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [contactSent, setContactSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="bg-[#F6F1E9] min-h-screen">
      <FullPageHero
        videoSrc="/videos/hero-contact.mp4"
        poster="/images/hero-catering-full.jpg"
        pageLabel="Contact"
        eyebrow="13707 Coastal Hwy · Ocean City, MD"
        titlePrefix="Visit &"
        titleHighlight="Contact Us"
        subtitle="Walk in along Coastal Highway, reserve your table for dinner, or connect with our team regarding allergies and private events."
      >
        <button
          type="button"
          onClick={onOpenReserve}
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
        >
          Reserve a Table
        </button>
      </FullPageHero>

      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Left: Details, Hours Ledger & Map */}
          <Reveal className="lg:col-span-6 space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-10 border-b border-[#18120F]/14">
              <div className="space-y-6">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.24em] text-[#8A6A2E] mb-1.5">
                    Address
                  </div>
                  <p className="text-sm text-[#18120F] leading-relaxed">
                    {RESTAURANT_INFO.address}
                  </p>
                  <a
                    href="https://maps.google.com/?q=13707+Coastal+Hwy+Ocean+City+MD+21842"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#8C1D22] hover:underline"
                  >
                    Get Directions <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.24em] text-[#8A6A2E] mb-1.5">
                    Telephone
                  </div>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="font-serif-display text-2xl text-[#18120F] hover:text-[#8C1D22] transition-colors"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.24em] text-[#8A6A2E] mb-1.5">
                    Email
                  </div>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="text-sm text-[#18120F] hover:text-[#8C1D22] transition-colors"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>

              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-[#8A6A2E] mb-3">
                  Opening Hours
                </div>
                <div className="divide-y divide-[#18120F]/10 text-sm">
                  {RESTAURANT_INFO.hours.map((h) => (
                    <div key={h.day} className="flex justify-between py-2">
                      <span className="text-[#4A3F37]">{h.day}</span>
                      <span
                        className={
                          h.open
                            ? 'text-[#18120F] tabular-nums'
                            : 'text-[#8C1D22] font-medium'
                        }
                      >
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Minimal Location Map Panel */}
            <div className="map-grid-bg relative h-60 border border-[#18120F]/14 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 bg-[#DFC9A4]/75 rotate-12" />
              <div className="absolute inset-y-0 right-0 w-1/4 bg-[#CAD9DC]/55" />
              <div className="relative z-10 text-center bg-[#F6F1E9]/95 backdrop-blur-sm px-7 py-5 border border-[#18120F]/14">
                <div className="w-8 h-8 mx-auto mb-2 bg-[#8C1D22] text-[#F6F1E9] flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="font-serif-display text-xl text-[#18120F]">
                  The Curry Culture
                </div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#75685D] mt-0.5">
                  13707 Coastal Hwy · Ocean City, MD
                </div>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <a
                    href="https://maps.google.com/?q=13707+Coastal+Hwy+Ocean+City+MD+21842"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-4 py-2 bg-[#18120F] text-[#F6F1E9] text-[10px] uppercase tracking-[0.2em] hover:bg-[#8C1D22] transition-colors"
                  >
                    Directions <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenReserve}
                    className="px-4 py-2 border border-[#18120F]/25 text-[#18120F] text-[10px] uppercase tracking-[0.2em] hover:border-[#8C1D22] hover:text-[#8C1D22] transition-colors cursor-pointer"
                  >
                    Book Table
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Inquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-px bg-[#B58E46]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8A6A2E]">
                Direct Note
              </span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-normal text-[#18120F] leading-[1.05]">
              Send us a <span className="italic text-[#8C1D22]">message</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4E44] mt-3 max-w-md leading-relaxed">
              Questions regarding dietary allergies, private dining, or large orders? Our Ocean City team responds promptly.
            </p>

            {contactSent ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 py-12 px-6 border-y border-[#18120F]/14 text-center space-y-3"
              >
                <AnimatedCheckmark size={64} />
                <div className="font-serif-display text-3xl text-[#18120F]">
                  Message Received
                </div>
                <p className="text-sm text-[#5A4E44]">
                  Thank you for writing. Our manager will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setContactSent(false)}
                  className="mt-3 px-6 py-2.5 bg-[#18120F] text-[#F6F1E9] text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                >
                  Send Another Note
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#75685D] mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      placeholder="Priya Sharma"
                      className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] placeholder-[#8A7C70] focus:outline-none focus:border-[#8C1D22]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#75685D] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, phone: e.target.value })
                      }
                      placeholder="(410) 555-0192"
                      className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] placeholder-[#8A7C70] focus:outline-none focus:border-[#8C1D22]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#75685D] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] placeholder-[#8A7C70] focus:outline-none focus:border-[#8C1D22]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#75685D] mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                    placeholder="Tell us about your visit, allergy questions, or upcoming celebration..."
                    className="w-full py-3 bg-transparent border-b border-[#18120F]/25 text-sm text-[#18120F] placeholder-[#8A7C70] focus:outline-none focus:border-[#8C1D22] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] text-[11px] uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Send Message
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
