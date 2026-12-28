import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Facebook,
  Check,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function Footer({ onOpenAdmin, onOpenReserve }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#120D0A] text-[#F6F1E9] border-t border-[#F6F1E9]/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-18 sm:pt-24 pb-10">
        {/* Top Masthead Band */}
        <div className="pb-14 border-b border-[#F6F1E9]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="h-12 w-12 rounded-full bg-[#F6F1E9] p-1.5 inline-flex items-center justify-center ring-1 ring-[#B58E46]/45 shrink-0">
                <img
                  src="/images/logo-transparent.png"
                  alt="The Curry Culture"
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#D6B87A]">
                Ocean City, Maryland
              </span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.03] tracking-[-0.015em]">
              Gather around slow-simmered{' '}
              <span className="italic text-[#D6B87A]">heritage</span> &amp; fire.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
            >
              Order Online <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={onOpenReserve}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#F6F1E9]/25 hover:border-[#D6B87A] hover:text-[#D6B87A] text-[#F6F1E9] text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
            >
              Reserve a Table
            </button>
          </div>
        </div>

        {/* Main 4-Column Hairline Directory */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] uppercase tracking-[0.26em] text-[#D6B87A] mb-5">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-300/90">
              {[
                { label: 'Home', to: '/' },
                { label: 'Menu', to: '/menu' },
                { label: 'Our Story', to: '/about' },
                { label: 'Catering', to: '/catering' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'CurryBot AI', to: '/currybot' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#D6B87A] transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Directions */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.26em] text-[#D6B87A] mb-5">
              Visit &amp; Contact
            </h4>
            <div className="space-y-3 text-sm text-stone-300/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B58E46] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <p>{RESTAURANT_INFO.address}</p>
                  <a
                    href="https://maps.google.com/?q=13707+Coastal+Hwy+Ocean+City+MD+21842"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#D6B87A] hover:underline"
                  >
                    Get Directions <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B58E46] shrink-0" strokeWidth={1.6} />
                <a href={RESTAURANT_INFO.phoneHref} className="hover:text-[#F6F1E9] transition-colors">
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B58E46] shrink-0" strokeWidth={1.6} />
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="hover:text-[#F6F1E9] transition-colors"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.26em] text-[#D6B87A] mb-5">
              Dining Hours
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-baseline justify-between border-b border-[#F6F1E9]/10 pb-2">
                <span className="text-stone-300">Mon, Tue &amp; Thu–Sun</span>
                <span className="text-[#F6F1E9] tabular-nums">12:00 – 8:45 PM</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-[#F6F1E9]/10 pb-2">
                <span className="text-stone-300">Wednesday</span>
                <span className="text-[#D6A4A6]">Closed</span>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={RESTAURANT_INFO.selflaneUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-[#F6F1E9]/18 hover:border-[#D6B87A] hover:text-[#D6B87A] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href={RESTAURANT_INFO.selflaneUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 border border-[#F6F1E9]/18 hover:border-[#D6B87A] hover:text-[#D6B87A] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h4 className="text-[10px] uppercase tracking-[0.26em] text-[#D6B87A] mb-5">
              Seasonal Table Notes
            </h4>
            <p className="text-sm text-stone-300/85 leading-relaxed mb-5 max-w-sm">
              Receive tasting menu invitations, festive Diwali spreads, and occasional offers including{' '}
              <span className="text-[#D6B87A]">BIRYANI10</span>.
            </p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2.5 py-3 border-b border-[#568536] text-sm text-[#A5CE84]"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>Thank you — you’re on the guest list.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center border-b border-[#F6F1E9]/30 focus-within:border-[#D6B87A] transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="w-full py-3 bg-transparent text-sm text-[#F6F1E9] placeholder-stone-500 focus:outline-none pr-10"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="p-2 text-[#D6B87A] hover:text-[#F6F1E9] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Legal Bar */}
        <div className="pt-6 border-t border-[#F6F1E9]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-500">
          <p>© {new Date().getFullYear()} The Curry Culture · Ocean City, Maryland</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={RESTAURANT_INFO.selflaneUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#D6B87A] transition-colors"
            >
              Selflane Partner Portal
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hover:text-[#D6B87A] transition-colors cursor-pointer"
            >
              Admin Console
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
