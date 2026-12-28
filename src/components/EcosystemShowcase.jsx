import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  LayoutDashboard,
  CheckCircle2,
  Star,
  Plus,
  Minus,
  MapPin,
  CreditCard,
  ShieldCheck,
  ArrowRight,
  Home,
  UtensilsCrossed,
  ShoppingCart,
  Receipt,
  User,
  Navigation,
  Sparkles,
} from 'lucide-react';
import { Reveal } from './ui/MotionPrimitives';
import { PageHeroBanner } from './ui/HeroVideo';
import { SELFLANE_ARCHITECTURE_NOTES } from '../data/restaurantData';

const APP_SCREENS = [
  { id: 'home', label: 'Home' },
  { id: 'detail', label: 'Food Details' },
  { id: 'checkout', label: 'Payment' },
  { id: 'tracking', label: 'Live Tracking' },
  { id: 'profile', label: 'Profile' },
];

export default function EcosystemShowcase({ menuItems, latestOrder, onOpenAdmin, onQuickAdd, hideBanner = false }) {
  const [activeScreen, setActiveScreen] = useState('home');
  const [spice, setSpice] = useState('Medium');
  const [qty, setQty] = useState(1);

  const featuredDish = menuItems.find((m) => m.id === 'chicken-biryani') || menuItems[0];

  return (
    <section
      id="ecosystem"
      className="relative py-16 sm:py-20 bg-[#FDFBF7] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {!hideBanner && (
          <PageHeroBanner
            videoSrc="/videos/hero-ecosystem.mp4"
            poster="/images/hero-biryani.jpg"
            eyebrow="Apps & Admin Platform"
            badgeText="Platform Reel"
            titlePrefix="Complete Digital"
            titleHighlight="Ecosystem"
            subtitle="Built to connect seamlessly with your existing Selflane POS — unified Website, Native iOS & Android Apps, and Real-Time Restaurant Admin Dashboard."
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Interactive iOS / Android Phone Showcase (Images 2, 5, 6, 9, 10!) */}
          <Reveal className="lg:col-span-6 flex flex-col items-center">
            {/* Screen Switcher Pills */}
            <div className="flex flex-wrap justify-center gap-1.5 mb-7">
              {APP_SCREENS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveScreen(s.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    activeScreen === s.id
                      ? 'bg-[#C4161C] text-white border-[#C4161C] shadow'
                      : 'bg-white text-[#4E4239] border-[#E4D8C7] hover:border-[#C4161C]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Dual Device Frame Presentation */}
            <div className="relative flex items-center justify-center w-full">
              {/* Subtle Gold Halo Behind Phone */}
              <div className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr from-[#C4161C]/18 via-[#D4AF37]/20 to-transparent blur-3xl pointer-events-none" />

              {/* Left Secondary Peek Phone (Splash screen) */}
              <div className="hidden sm:flex flex-col w-[180px] h-[360px] rounded-[30px] bg-[#120E0C] border-[6px] border-[#26201D] shadow-xl -mr-10 opacity-90 -rotate-6 overflow-hidden relative shrink-0">
                <img
                  src="/images/hero-biryani.jpg"
                  alt="App Splash"
                  className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120E0C] via-[#120E0C]/55 to-[#120E0C]/85" />
                <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
                  <div className="bg-white rounded-xl p-2 mb-3 shadow-lg">
                    <img src="/images/logo-transparent.png" alt="Logo" className="h-10 w-auto object-contain" />
                  </div>
                  <p className="font-serif-display italic text-xs text-[#E8C96A]">
                    Authentic Indian Cuisine, Made with Love
                  </p>
                  <span className="mt-4 px-3 py-1 rounded-full bg-[#C4161C] text-white text-[9px] font-bold">
                    iOS & Android
                  </span>
                </div>
              </div>

              {/* Center Interactive Flagship iPhone */}
              <div className="relative z-10 w-[290px] sm:w-[305px] h-[590px] rounded-[44px] bg-[#120E0C] p-[9px] shadow-[0_30px_70px_rgba(18,14,12,0.34)] ring-1 ring-[#D4AF37]/30 shrink-0">
                {/* Dynamic Island Notch */}
                <div className="w-24 h-5 bg-[#120E0C] rounded-full absolute top-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center justify-end pr-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-900 ring-1 ring-emerald-500/40" />
                </div>

                {/* Inner Screen */}
                <div className="w-full h-full rounded-[35px] bg-[#FDFBF7] overflow-hidden flex flex-col relative">
                  {/* Status Bar */}
                  <div className="pt-2.5 pb-1 px-6 flex justify-between text-[10px] font-bold text-[#1A1412] bg-white">
                    <span>9:41</span>
                    <span>5G • 100%</span>
                  </div>

                  {/* Interactive Screen Content */}
                  <div className="flex-1 overflow-y-auto no-scrollbar">
                    <AnimatePresence mode="wait">
                      {activeScreen === 'home' && (
                        <motion.div
                          key="home"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          className="p-3.5 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-[11px] text-[#7A6B5F]">Good Afternoon!</div>
                              <div className="font-bold text-sm text-[#1A1412]">Craving Biryani?</div>
                            </div>
                            <img src="/images/logo-transparent.png" alt="Logo" className="h-8 w-auto object-contain" />
                          </div>

                          <div className="relative rounded-2xl overflow-hidden h-28 bg-[#16100D]">
                            <img
                              src="/images/hero-biryani.jpg"
                              alt="Biryani Festival"
                              className="w-full h-full object-cover opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent p-3.5 flex flex-col justify-center">
                              <span className="font-script text-lg text-[#F59E0B] leading-none">Biryani Festival</span>
                              <span className="text-[10px] text-white/85 mt-0.5">Code: BIRYANI10</span>
                              <button
                                onClick={() => setActiveScreen('detail')}
                                className="mt-2 self-start px-3 py-1 rounded-full bg-[#C4161C] text-white text-[10px] font-bold cursor-pointer"
                              >
                                Order Now →
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-4 gap-1.5 text-center">
                            {['Dine-In', 'Pickup', 'Delivery', 'Catering'].map((m) => (
                              <div key={m} className="bg-white rounded-xl py-2 border border-[#ECE2D4] text-[9px] font-bold text-[#3F342D]">
                                {m}
                              </div>
                            ))}
                          </div>

                          <div className="text-xs font-bold text-[#1A1412] flex justify-between items-center">
                            <span>Popular Dishes</span>
                            <span className="text-[10px] text-[#C4161C]">Tap to view</span>
                          </div>
                          <div className="space-y-2">
                            {menuItems.slice(0, 3).map((d) => (
                              <button
                                key={d.id}
                                onClick={() => setActiveScreen('detail')}
                                className="w-full flex items-center gap-2.5 p-2 rounded-xl bg-white border border-[#ECE2D4] text-left cursor-pointer hover:border-[#C4161C]"
                              >
                                <img src={d.image} alt={d.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                                <div className="min-w-0 flex-1">
                                  <div className="text-xs font-bold text-[#1A1412] truncate">{d.name}</div>
                                  <div className="text-[10px] text-[#C4161C] font-bold">${d.price.toFixed(2)}</div>
                                </div>
                                <span className="px-2 py-1 rounded-full bg-[#C4161C] text-white text-[10px] font-bold">+ Add</span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {activeScreen === 'detail' && (
                        <motion.div
                          key="detail"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          className="space-y-3"
                        >
                          <img src={featuredDish.image} alt={featuredDish.name} className="w-full h-44 object-cover" />
                          <div className="px-3.5 space-y-2.5 pb-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-serif-display text-lg font-bold text-[#1A1412]">{featuredDish.name}</h4>
                                <div className="text-base font-extrabold text-[#C4161C]">${featuredDish.price.toFixed(2)}</div>
                              </div>
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                                <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> 4.9 (320)
                              </span>
                            </div>
                            <p className="text-[11px] text-[#665B53] leading-relaxed">{featuredDish.description}</p>
                            <div>
                              <div className="text-[11px] font-bold text-[#1A1412] mb-1.5">Spice Level</div>
                              <div className="grid grid-cols-3 gap-1.5">
                                {['Mild', 'Medium', 'Spicy'].map((lvl) => (
                                  <button
                                    key={lvl}
                                    onClick={() => setSpice(lvl)}
                                    className={`py-1.5 rounded-xl text-[11px] font-bold cursor-pointer border transition-all ${
                                      spice === lvl
                                        ? 'bg-[#C4161C] text-white border-[#C4161C]'
                                        : 'bg-white text-[#4E4239] border-[#E4D8C7]'
                                    }`}
                                  >
                                    {lvl}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 pt-2">
                              <div className="flex items-center gap-2 bg-white border border-[#E4D8C7] rounded-full px-2.5 py-1.5">
                                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="cursor-pointer"><Minus className="w-3 h-3" /></button>
                                <span className="text-xs font-bold w-4 text-center">{qty}</span>
                                <button onClick={() => setQty((q) => q + 1)} className="cursor-pointer"><Plus className="w-3 h-3" /></button>
                              </div>
                              <button
                                onClick={() => {
                                  onQuickAdd(featuredDish, qty, spice);
                                  setActiveScreen('checkout');
                                }}
                                className="flex-1 py-2.5 rounded-full bg-[#C4161C] text-white text-xs font-bold cursor-pointer shadow"
                              >
                                Add ${(featuredDish.price * qty).toFixed(2)}
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeScreen === 'checkout' && (
                        <motion.div
                          key="checkout"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          className="p-3.5 space-y-3"
                        >
                          <div className="bg-[#9F1217] -mx-3.5 -mt-1 p-3.5 text-white font-bold text-sm">
                            Payment • Native Stripe Checkout
                          </div>
                          <div className="space-y-2">
                            {['Credit / Debit Card', 'Apple Pay', 'Google Pay', 'PayPal'].map((pm, idx) => (
                              <div
                                key={pm}
                                className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold ${
                                  idx === 0 ? 'border-[#C4161C] bg-red-50/40 text-[#1A1412]' : 'border-[#ECE2D4] bg-white text-[#4E4239]'
                                }`}
                              >
                                <span className="inline-flex items-center gap-2"><CreditCard className="w-3.5 h-3.5 text-[#C4161C]" /> {pm}</span>
                                <span className={`w-3.5 h-3.5 rounded-full border-2 ${idx === 0 ? 'border-[#C4161C] bg-[#C4161C]' : 'border-stone-300'}`} />
                              </div>
                            ))}
                          </div>
                          <div className="rounded-xl bg-white p-3 border border-[#ECE2D4] text-[11px] space-y-1.5">
                            <div className="flex justify-between"><span className="text-[#665B53]">Subtotal</span><span className="font-bold">$38.00</span></div>
                            <div className="flex justify-between"><span className="text-[#665B53]">Delivery Fee</span><span className="font-bold">$2.99</span></div>
                            <div className="flex justify-between"><span className="text-[#665B53]">MD Tax (6%)</span><span className="font-bold">$2.28</span></div>
                            <div className="flex justify-between pt-1.5 border-t border-[#ECE2D4] text-sm font-extrabold text-[#C4161C]"><span>Total</span><span>$43.27</span></div>
                          </div>
                          <button
                            onClick={() => setActiveScreen('tracking')}
                            className="w-full py-2.5 rounded-full bg-[#C4161C] text-white text-xs font-bold shadow cursor-pointer"
                          >
                            Pay $43.27 & Track Live →
                          </button>
                        </motion.div>
                      )}

                      {activeScreen === 'tracking' && (
                        <motion.div
                          key="tracking"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          className="space-y-3"
                        >
                          <div className="bg-[#9F1217] p-3 text-white font-bold text-xs flex justify-between items-center">
                            <span>Track #{latestOrder?.id || 'TCC48291'}</span>
                            <span className="px-2 py-0.5 rounded-full bg-white/20 text-[9px]">LIVE</span>
                          </div>
                          <div className="mx-3 rounded-2xl h-36 map-grid-bg relative overflow-hidden border border-[#E4D8C7]">
                            <svg viewBox="0 0 240 120" className="w-full h-full">
                              <path d="M 30 95 Q 90 25, 130 65 T 205 28" stroke="#DC2626" strokeWidth="4" fill="none" strokeDasharray="6 4" />
                              <circle cx="30" cy="95" r="7" fill="#4D8C22" />
                              <circle cx="205" cy="28" r="8" fill="#C4161C" />
                            </svg>
                            <div className="absolute top-2 left-2 bg-white px-2.5 py-1 rounded-full text-[9px] font-bold shadow text-[#1A1412] flex items-center gap-1">
                              <Navigation className="w-2.5 h-2.5 text-[#C4161C]" /> Coastal Hwy • 12 mins
                            </div>
                          </div>
                          <div className="px-3.5 space-y-2.5 pb-3">
                            <div className="font-bold text-xs text-[#1A1412]">Your Order is {latestOrder?.status || 'Preparing'}!</div>
                            {['Order Placed', 'Preparing Your Food', 'Out for Delivery', 'Delivered'].map((st, idx) => (
                              <div key={st} className="flex items-center gap-2.5 text-[11px]">
                                <span className={`w-4 h-4 rounded-full flex items-center justify-center ${idx < 2 ? 'bg-[#4D8C22] text-white' : idx === 2 ? 'bg-[#C4161C] text-white' : 'bg-stone-200 text-stone-400'}`}>
                                  <CheckCircle2 className="w-2.5 h-2.5" />
                                </span>
                                <span className={idx < 3 ? 'font-semibold text-[#1A1412]' : 'text-[#7A6B5F]'}>{st}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {activeScreen === 'profile' && (
                        <motion.div
                          key="profile"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          className="space-y-3"
                        >
                          <div className="bg-gradient-to-br from-[#9F1217] to-[#740C10] p-4 text-white flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full bg-[#D4AF37] text-[#120E0C] font-extrabold flex items-center justify-center">PS</div>
                            <div>
                              <div className="font-bold text-sm">Priya Sharma</div>
                              <div className="text-[10px] text-white/80">Gold Member • 480 pts</div>
                            </div>
                          </div>
                          <div className="px-3.5 grid grid-cols-2 gap-2">
                            {['My Orders', 'Favorites', 'Addresses', 'Payments'].map((it) => (
                              <div key={it} className="p-2.5 rounded-xl bg-white border border-[#ECE2D4] text-[11px] font-bold text-[#1A1412] text-center">
                                {it}
                              </div>
                            ))}
                          </div>
                          <div className="px-3.5 space-y-1.5 pb-3">
                            {['Refer & Earn $10', 'Ocean City Notifications', 'Catering Requests', 'Help & Support'].map((row) => (
                              <div key={row} className="p-2.5 rounded-xl bg-white border border-[#ECE2D4] text-[11px] font-medium text-[#3F342D] flex justify-between">
                                <span>{row}</span>
                                <span className="text-[#C4161C]">›</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Bottom App Navigation Bar */}
                  <div className="bg-white border-t border-[#ECE2D4] px-3 py-2 flex items-center justify-around text-[9px] font-semibold">
                    {[
                      { id: 'home', icon: Home, label: 'Home' },
                      { id: 'detail', icon: UtensilsCrossed, label: 'Menu' },
                      { id: 'checkout', icon: ShoppingCart, label: 'Cart' },
                      { id: 'tracking', icon: Receipt, label: 'Orders' },
                      { id: 'profile', icon: User, label: 'Profile' },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const active = activeScreen === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveScreen(tab.id)}
                          className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                            active ? 'text-[#C4161C]' : 'text-[#7A6B5F]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Secondary Peek Phone (Live Status) */}
              <div className="hidden sm:flex flex-col w-[180px] h-[360px] rounded-[30px] bg-white border-[6px] border-[#26201D] shadow-xl -ml-10 opacity-95 rotate-6 overflow-hidden p-4 justify-between shrink-0">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-[#4D8C22] flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="font-serif-display text-sm font-bold text-[#1A1412]">Order Confirmed!</div>
                  <div className="text-[10px] text-[#C4161C] font-bold mt-1">#{latestOrder?.id || 'TCC48291'}</div>
                </div>
                <div className="rounded-xl bg-[#FAF6EE] p-2.5 text-[10px] space-y-1 border border-[#ECE2D4]">
                  <div className="flex justify-between"><span>ETA</span><strong className="text-[#1A1412]">35 mins</strong></div>
                  <div className="flex justify-between"><span>Status</span><strong className="text-[#4D8C22]">Preparing</strong></div>
                </div>
                <div className="text-center text-[9px] text-[#7A6B5F] flex items-center justify-center gap-1">
                  <MapPin className="w-3 h-3 text-[#C4161C]" /> Ocean City, MD
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Complete Digital Platform & Admin Launch + Selflane Readiness */}
          <Reveal delay={0.14} className="lg:col-span-6 space-y-6">
            <div className="rounded-[28px] bg-dark-luxury text-white p-6 sm:p-8 shadow-[0_24px_60px_rgba(18,14,12,0.22)] border border-[#D4AF37]/25">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#E8C96A] text-[11px] font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Admin Control Center
              </div>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold leading-tight">
                One Unified Command Center for Kitchen, Delivery & Catering
              </h3>
              <p className="mt-2.5 text-sm text-stone-300 leading-relaxed">
                Launch our fully working Admin Dashboard demo right inside this website. Any order
                you place from the menu cart appears <strong className="text-white">live</strong> in
                the Kitchen Console, and toggling items sold-out syncs straight back to the menu!
              </p>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                {[
                  'Live Orders Console',
                  'Sales & Revenue Charts',
                  'Menu On/Off Sync',
                  'Promo Coupons',
                  'Catering Pipeline',
                  'Staff & Roles',
                ].map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/8 border border-white/10 text-stone-200 font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
                    <span className="truncate">{f}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B68D20] text-[#120E0C] font-extrabold text-sm shadow-[0_10px_28px_rgba(212,175,55,0.35)] cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Launch Live Admin Dashboard
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                <span className="inline-flex items-center gap-1.5 text-xs text-stone-300 self-center">
                  <Smartphone className="w-4 h-4 text-[#E8C96A]" /> iOS • Android • Web
                </span>
              </div>
            </div>

            {/* Selflane POS Integration Blueprint Card */}
            <div className="rounded-[24px] bg-white border border-[#ECE2D4] p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-xl bg-[#4D8C22]/12 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#4D8C22]" />
                </span>
                <div>
                  <h4 className="font-serif-display text-lg font-bold text-[#1A1412]">
                    Selflane POS Architecture Status
                  </h4>
                  <p className="text-[11px] text-[#665B53]">
                    Designed around The Curry Culture’s existing Selflane Back Office & Stripe stack
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                {SELFLANE_ARCHITECTURE_NOTES.map((row) => (
                  <div
                    key={row.item}
                    className="flex items-start justify-between gap-3 py-2 border-b border-dashed border-[#ECE2D4] last:border-0 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-[#1A1412]">{row.item}</div>
                      <div className="text-[11px] text-[#665B53]">{row.detail}</div>
                    </div>
                    <span
                      className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        row.status.includes('Confirm')
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
