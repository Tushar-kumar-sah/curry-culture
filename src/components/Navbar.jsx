import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingCart,
  User,
  ChevronDown,
  Menu as MenuIcon,
  X,
  LayoutDashboard,
  Bot,
} from 'lucide-react';
import { MENU_CATEGORIES } from '../data/restaurantData';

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
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuDropdownOpen(false);
  }, [location.pathname]);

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
    { id: 'about', label: 'About Us', to: '/about' },
    { id: 'catering', label: 'Catering', to: '/catering' },
    { id: 'gallery', label: 'Gallery', to: '/gallery' },
    { id: 'contact', label: 'Contact', to: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-400 ${
        scrolled
          ? 'bg-[#120C09]/92 backdrop-blur-xl border-b border-[#D4AF37]/25 shadow-[0_14px_38px_rgba(0,0,0,0.42)] py-2'
          : 'bg-gradient-to-b from-[#120C09]/88 via-[#120C09]/48 to-transparent border-b border-transparent py-3'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Official Brand Crest — seamlessly framed for dark luxury headers */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          aria-label="The Curry Culture Home"
        >
          <span
            className={`inline-flex items-center justify-center rounded-full bg-[#FDFBF7] shadow-[0_6px_22px_rgba(0,0,0,0.35)] ring-1 ring-[#D4AF37]/55 transition-all duration-300 group-hover:scale-[1.04] ${
              scrolled ? 'h-11 w-11 p-1' : 'h-13 w-13 sm:h-14 sm:w-14 p-1.5'
            }`}
          >
            <img
              src="/images/logo-transparent.png"
              alt="The Curry Culture"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-serif-display text-base md:text-lg font-bold tracking-wide text-white">
              The Curry <span className="italic text-[#F3C969]">Culture</span>
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-stone-300/85 mt-0.5">
              Ocean City, MD
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8" aria-label="Primary Navigation">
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
                    className={`relative py-2 inline-flex items-center gap-1 text-[15px] font-medium transition-colors ${
                      isActive ? 'text-[#F3C969]' : 'text-stone-100 hover:text-[#F3C969]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        menuDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="navUnderline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#EF3B2D] to-[#F3C969]"
                      />
                    )}
                  </NavLink>

                  <AnimatePresence>
                    {menuDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[440px]"
                      >
                        <div className="bg-[#18110D]/98 backdrop-blur-xl rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-[#D4AF37]/30 p-4 grid grid-cols-2 gap-1.5">
                          {MENU_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                            <button
                              key={cat.id}
                              onClick={() => {
                                onSelectCategory(cat.id);
                                setMenuDropdownOpen(false);
                                navigate(`/menu?category=${cat.id}`);
                              }}
                              className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors text-left group/cat cursor-pointer"
                            >
                              <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-10 h-10 rounded-lg object-cover ring-1 ring-[#D4AF37]/30 group-hover/cat:scale-105 transition-transform"
                              />
                              <span className="text-[13px] font-semibold text-stone-100 group-hover/cat:text-[#F3C969]">
                                {cat.name}
                              </span>
                            </button>
                          ))}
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
                className={`relative py-2 text-[15px] font-medium transition-colors ${
                  isActive ? 'text-[#F3C969]' : 'text-stone-100 hover:text-[#F3C969]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navUnderline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#EF3B2D] to-[#F3C969]"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenSearch}
            aria-label="Search Menu"
            className="p-2 rounded-full text-stone-100 hover:bg-white/12 hover:text-[#F3C969] transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          <Link
            to="/currybot"
            title="Open CurryBot AI Assistant"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-semibold transition-all backdrop-blur-md ${
              location.pathname === '/currybot'
                ? 'bg-[#D4AF37] text-[#120C09] border-[#D4AF37]'
                : 'bg-white/10 text-stone-100 hover:bg-white/20 border-white/20'
            }`}
          >
            <Bot className="w-4 h-4 text-[#F3C969]" />
            <span className="hidden xl:inline">CurryBot</span>
          </Link>

          <button
            onClick={onOpenSignIn}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[14px] font-medium text-stone-100 hover:bg-white/12 hover:text-[#F3C969] transition-colors cursor-pointer"
          >
            <User className="w-4 h-4" />
            <span>{user ? user.name.split(' ')[0] : 'Sign In'}</span>
          </button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#DC2626] via-[#C4161C] to-[#991B1B] hover:from-[#EF4444] hover:to-[#B91C1C] text-white font-semibold text-sm shadow-[0_8px_24px_rgba(220,38,38,0.4)] transition-all cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Order Online</span>
            <span className="sm:hidden">Cart</span>
            <AnimatePresence mode="popLayout">
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.35, opacity: 0, rotate: -12 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.35, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 18 }}
                  className="relative ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#F3C969] text-[#120E0C] text-[11px] font-extrabold shadow"
                >
                  <motion.span
                    key={`ping-${cartCount}`}
                    initial={{ scale: 1, opacity: 0.75 }}
                    animate={{ scale: 2.1, opacity: 0 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full bg-[#F3C969] pointer-events-none"
                  />
                  <span className="relative z-10">{cartCount}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dark Luxury Slide-Down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#140E0B]/98 backdrop-blur-xl border-t border-[#D4AF37]/25"
          >
            <div className="px-5 py-4 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block w-full text-left py-2.5 px-3 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#D4AF37]/20 text-[#F3C969]'
                        : 'text-stone-100 hover:bg-white/10'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/apps"
                className="block w-full text-left py-2.5 px-3 rounded-xl text-[15px] font-medium text-stone-100 hover:bg-white/10"
              >
                Mobile Apps & Ecosystem
              </Link>
              <div className="pt-3 mt-2 border-t border-white/10 grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSignIn();
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/20 text-sm font-semibold text-white"
                >
                  <User className="w-4 h-4" />
                  {user ? user.name.split(' ')[0] : 'Sign In'}
                </button>
                <Link
                  to="/currybot"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#D4AF37] text-[#120C09] text-sm font-bold"
                >
                  <Bot className="w-4 h-4" />
                  Ask CurryBot
                </Link>
              </div>
              <Link
                to="/admin"
                className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 text-[#F3C969] text-sm font-semibold"
              >
                <LayoutDashboard className="w-4 h-4" />
                Open /admin Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
