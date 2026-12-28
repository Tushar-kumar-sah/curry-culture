import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingBag,
  User,
  ChevronDown,
  X,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { MENU_CATEGORIES, RESTAURANT_INFO } from '../data/restaurantData';
import { EASE_EDITORIAL } from './ui/MotionPrimitives';

export default function Navbar({
  cartCount,
  onSelectCategory,
  onOpenCart,
  onOpenSearch,
  onOpenSignIn,
  user,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', to: '/' },
    { id: 'menu', label: 'Menu', to: '/menu', hasDropdown: true },
    { id: 'about', label: 'Story', to: '/about' },
    { id: 'catering', label: 'Catering', to: '/catering' },
    { id: 'gallery', label: 'Gallery', to: '/gallery' },
    { id: 'contact', label: 'Contact', to: '/contact' },
  ];

  const solidHeader = scrolled || location.pathname === '/menu';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          solidHeader
            ? 'bg-[#120D0A]/96 backdrop-blur-md border-b border-[#F6F1E9]/10 py-3'
            : 'bg-gradient-to-b from-[#120D0A]/78 via-[#120D0A]/30 to-transparent border-b border-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          {/* Brand Mark */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
            aria-label="The Curry Culture Home"
          >
            <span
              className={`inline-flex items-center justify-center rounded-full bg-[#F6F1E9] ring-1 ring-[#B58E46]/50 transition-all duration-300 ${
                scrolled ? 'h-9 w-9 p-1' : 'h-11 w-11 p-1.5'
              }`}
            >
              <img
                src="/images/logo-transparent.png"
                alt="The Curry Culture"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-serif-display text-lg lg:text-[1.28rem] font-medium tracking-[0.02em] text-[#F6F1E9]">
                The Curry <span className="italic text-[#D6B87A]">Culture</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.28em] text-stone-300/80 mt-1">
                Ocean City, MD
              </span>
            </span>
          </Link>

          {/* Primary Navigation — clean editorial hairline underlines */}
          <nav
            className="hidden lg:flex items-center gap-8 xl:gap-9"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setMenuDropdownOpen(true)}
                    onMouseLeave={() => setMenuDropdownOpen(false)}
                  >
                    <NavLink
                      to={item.to}
                      data-active={isActive}
                      className={`nav-hairline py-1.5 inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.18em] font-medium transition-colors ${
                        isActive
                          ? 'text-[#D6B87A]'
                          : 'text-[#F6F1E9]/88 hover:text-[#F6F1E9]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-300 ${
                          menuDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </NavLink>

                    <AnimatePresence>
                      {menuDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[430px]"
                        >
                          <div className="bg-[#150F0C]/98 backdrop-blur-xl border border-[#F6F1E9]/12 shadow-[0_24px_60px_rgba(0,0,0,0.55)] p-5">
                            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#F6F1E9]/10">
                              <span className="text-[10px] uppercase tracking-[0.24em] text-[#D6B87A]">
                                Kitchen Chapters
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectCategory('all');
                                  setMenuDropdownOpen(false);
                                  navigate('/menu');
                                }}
                                className="text-[11px] text-stone-300 hover:text-[#D6B87A] inline-flex items-center gap-1 cursor-pointer"
                              >
                                Full Menu <ArrowUpRight className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                              {MENU_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                                <button
                                  key={cat.id}
                                  type="button"
                                  onClick={() => {
                                    onSelectCategory(cat.id);
                                    setMenuDropdownOpen(false);
                                    navigate(`/menu?category=${cat.id}`);
                                  }}
                                  className="flex items-center gap-3 py-2 text-left group/cat cursor-pointer border-b border-transparent hover:border-[#D6B87A]/30 transition-colors"
                                >
                                  <img
                                    src={cat.image}
                                    alt=""
                                    className="w-9 h-9 object-cover shrink-0 opacity-90 group-hover/cat:opacity-100 transition-opacity"
                                  />
                                  <span className="text-[13px] text-[#F6F1E9]/85 group-hover/cat:text-[#D6B87A] transition-colors">
                                    {cat.shortName}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.id}
                  to={item.to}
                  end={item.to === '/'}
                  data-active={isActive}
                  className={`nav-hairline py-1.5 text-[12px] uppercase tracking-[0.18em] font-medium transition-colors ${
                    isActive
                      ? 'text-[#D6B87A]'
                      : 'text-[#F6F1E9]/88 hover:text-[#F6F1E9]'
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search Menu"
              className="p-2 text-[#F6F1E9]/85 hover:text-[#D6B87A] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenSignIn}
              aria-label="Sign in"
              className="hidden sm:inline-flex items-center gap-1.5 p-2 text-[#F6F1E9]/85 hover:text-[#D6B87A] text-[12px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <User className="w-[17px] h-[17px]" strokeWidth={1.6} />
              {user && <span className="hidden xl:inline">{user.name.split(' ')[0]}</span>}
            </button>

            {/* Refined Architectural Order Button */}
            <button
              type="button"
              onClick={onOpenCart}
              className="group relative inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 bg-[#8C1D22] hover:bg-[#A8242A] text-[#F6F1E9] border border-[#B58E46]/35 text-[11px] sm:text-[12px] uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.7} />
              <span className="hidden sm:inline">Order Online</span>
              <span className="sm:hidden">Bag</span>
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                    className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-[#F6F1E9] text-[#18120F] text-[10px] font-bold tabular-nums"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Minimal 2-bar Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 flex flex-col items-end justify-center gap-1.5 text-[#F6F1E9] cursor-pointer"
            >
              <span className="w-6 h-[1.5px] bg-[#F6F1E9] block" />
              <span className="w-4 h-[1.5px] bg-[#D6B87A] block" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Art-Directed Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#120D0A]/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-full max-w-sm bg-[#120D0A] text-[#F6F1E9] border-l border-[#F6F1E9]/10 flex flex-col justify-between p-7 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#F6F1E9]/10">
                  <span className="font-serif-display text-xl text-[#F6F1E9]">
                    The Curry <span className="italic text-[#D6B87A]">Culture</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 text-stone-300 hover:text-[#D6B87A] cursor-pointer"
                  >
                    <X className="w-6 h-6" strokeWidth={1.4} />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col" aria-label="Mobile Navigation">
                  {[...navItems, { id: 'currybot', label: 'CurryBot AI', to: '/currybot' }].map(
                    (item, i) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.045, duration: 0.4, ease: EASE_EDITORIAL }}
                      >
                        <NavLink
                          to={item.to}
                          end={item.to === '/'}
                          className={({ isActive }) =>
                            `flex items-center justify-between py-3.5 border-b border-[#F6F1E9]/8 font-serif-display text-3xl font-normal transition-colors ${
                              isActive ? 'text-[#D6B87A] italic' : 'text-[#F6F1E9] hover:text-[#D6B87A]'
                            }`
                          }
                        >
                          <span>{item.label}</span>
                          <span className="font-sans text-[10px] tracking-[0.2em] text-stone-500 tabular-nums">
                            0{i + 1}
                          </span>
                        </NavLink>
                      </motion.div>
                    )
                  )}
                </nav>
              </div>

              <div className="pt-8 space-y-4">
                <div className="space-y-2 text-xs text-stone-400">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D6B87A] shrink-0 mt-0.5" />
                    <span>{RESTAURANT_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 text-[#D6B87A] shrink-0" />
                    <a href={RESTAURANT_INFO.phoneHref} className="text-[#F6F1E9]">
                      {RESTAURANT_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 text-[#D6B87A] shrink-0" />
                    <span>Mon/Tue &amp; Thu–Sun 12–8:45 PM · Wed Closed</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenSignIn();
                    }}
                    className="py-3 border border-[#F6F1E9]/20 text-[11px] uppercase tracking-[0.18em] font-medium text-[#F6F1E9] cursor-pointer"
                  >
                    {user ? user.name.split(' ')[0] : 'Sign In'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenCart();
                    }}
                    className="py-3 bg-[#8C1D22] text-[11px] uppercase tracking-[0.18em] font-medium text-[#F6F1E9] cursor-pointer"
                  >
                    View Bag ({cartCount})
                  </button>
                </div>

                <Link
                  to="/admin"
                  className="block text-center text-[10px] uppercase tracking-[0.22em] text-stone-500 hover:text-[#D6B87A] pt-1"
                >
                  Staff Admin Console
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
