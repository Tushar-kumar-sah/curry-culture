import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, CheckCircle2, ShieldCheck } from 'lucide-react';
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
    <footer className="bg-dark-luxury text-[#F5EDE1] border-t border-[#D4AF37]/25 relative overflow-hidden">
      <div className="h-[2px] w-full gold-shimmer" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center bg-white rounded-2xl p-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
              <img
                src="/images/logo-transparent.png"
                alt="The Curry Culture"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-stone-300 leading-relaxed max-w-sm">
              Authentic Indian cuisine crafted with freshly roasted spices, clay-oven artistry, and warm coastal hospitality in Ocean City, Maryland.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT_INFO.selflaneUrl}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C4161C] border border-white/15 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.selflaneUrl}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C4161C] border border-white/15 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#E8C96A] text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Selflane POS Ecosystem Ready
              </span>
            </div>
          </div>

          {/* Pages Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif-display text-lg font-bold text-[#E8C96A] mb-4">Pages</h4>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-white transition-colors">Order Menu</Link></li>
              <li><Link to="/catering" className="hover:text-white transition-colors">Catering & Events</Link></li>
              <li><Link to="/currybot" className="hover:text-white transition-colors">CurryBot AI</Link></li>
              <li><Link to="/apps" className="hover:text-white transition-colors">Mobile Apps</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li>
                <button onClick={onOpenReserve} className="hover:text-white transition-colors cursor-pointer">
                  Reserve a Table
                </button>
              </li>
              <li>
                <button onClick={onOpenAdmin} className="text-[#E8C96A] hover:text-white font-semibold transition-colors cursor-pointer">
                  Admin Dashboard Demo
                </button>
              </li>
            </ul>
          </div>

          {/* Visit & Hours */}
          <div className="lg:col-span-3 space-y-3 text-sm text-stone-300">
            <h4 className="font-serif-display text-lg font-bold text-[#E8C96A] mb-4">Visit Us</h4>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <span>{RESTAURANT_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#DC2626] shrink-0" />
              <a href={RESTAURANT_INFO.phoneHref} className="hover:text-white transition-colors">
                {RESTAURANT_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#DC2626] shrink-0" />
              <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-white transition-colors">
                {RESTAURANT_INFO.email}
              </a>
            </div>
            <div className="flex items-start gap-2.5 pt-1">
              <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <div className="text-xs space-y-1 text-stone-300">
                <p>Mon, Tue, Thu–Sun: <span className="text-white font-medium">12:00 PM – 8:45 PM</span></p>
                <p className="text-[#FCA5A5] font-medium">Wednesday: Closed</p>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="font-serif-display text-lg font-bold text-[#E8C96A] mb-4">
              Seasonal Feasts & Offers
            </h4>
            <p className="text-xs text-stone-300 leading-relaxed mb-4">
              Join our coastal table for Diwali tasting menus, promo codes like{' '}
              <span className="text-[#E8C96A] font-semibold">BIRYANI10</span>, and catering perks.
            </p>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 p-3.5 rounded-2xl bg-[#4D8C22]/20 border border-[#65A30D]/40 text-xs text-lime-200 font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0" />
                Welcome to the table! Watch your inbox for exclusive perks.
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-4 pr-12 py-3 rounded-full bg-white/10 border border-white/20 text-sm text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1.5 top-1.5 w-9 h-9 rounded-full bg-[#C4161C] hover:bg-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5 text-[10px] font-semibold text-stone-300">
              {['Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Stripe'].map((badge) => (
                <span key={badge} className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} The Curry Culture • Ocean City, Maryland. All rights reserved.</p>
          <p>
            Official Ordering Portal:{' '}
            <a
              href={RESTAURANT_INFO.selflaneUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#E8C96A] hover:underline"
            >
              Selflane Partner Link
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
