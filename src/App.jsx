import { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { MotionConfig, motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminDashboardModal from './components/AdminDashboardModal';
import { FloatingCurryBotButton } from './components/CurryBotSection';
import { BrandLoader, PageCurtain } from './components/ui/BrandTouchpoints';
import {
  FoodDetailModal,
  CartCheckoutDrawer,
  OrderTrackingModal,
  ReservationModal,
  CateringModal,
  SearchModal,
  SignInModal,
} from './components/ModalsAndDrawers';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import CateringPage from './pages/CateringPage';
import CurryBotPage from './pages/CurryBotPage';
import EcosystemPage from './pages/EcosystemPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_ORDERS,
  INITIAL_PROMOS,
  INITIAL_CATERING,
} from './data/restaurantData';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();

  const [menuItems, setMenuItems] = useState(INITIAL_MENU_ITEMS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [promos] = useState(INITIAL_PROMOS);
  const [cateringBookings, setCateringBookings] = useState(INITIAL_CATERING);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [fulfillmentMode, setFulfillmentMode] = useState('delivery');
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  // Modals / Drawers
  const [activeDish, setActiveDish] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [cateringOpen, setCateringOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [toast, setToast] = useState('');
  const isAdminRoute = location.pathname.startsWith('/admin');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const addToCart = ({ dish, qty = 1, spice = null, addons = [], notes = '' }) => {
    const resolvedSpice = spice || dish.spiceDefault;
    const addonKey = addons.map((a) => a.id).sort().join(',');
    const cartKey = `${dish.id}|${resolvedSpice}|${addonKey}|${notes}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) => (i.cartKey === cartKey ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...prev,
        {
          cartKey,
          id: dish.id,
          name: dish.name,
          price: dish.price,
          image: dish.image,
          spice: resolvedSpice,
          addons,
          notes,
          qty,
        },
      ];
    });
    showToast(`Added ${qty}× ${dish.name} (${resolvedSpice}) to your cart!`);
  };

  const quickAdd = (dish, qty = 1, spice = null) => {
    addToCart({ dish, qty, spice: spice || dish.spiceDefault, addons: [] });
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.cartKey === cartKey ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeCartItem = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const placeOrder = ({ customer, phone, type, tableOrAddress, subtotal, tax, deliveryFee, total }) => {
    const newId = `TCC${Math.floor(48300 + Math.random() * 600)}`;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newOrder = {
      id: newId,
      customer,
      phone,
      type,
      tableOrAddress,
      items: cart.map((c) => ({ name: c.name, qty: c.qty, price: c.price, spice: c.spice })),
      subtotal,
      tax,
      deliveryFee,
      total,
      status: 'Order Received',
      placedAt: 'Just now',
      time: nowTime,
      channel: 'Website',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    showToast(`Order #${newId} placed! Live in Admin Dashboard.`);
    return newOrder;
  };

  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const toggleMenuItem = (id) => {
    setMenuItems((prev) => prev.map((m) => (m.id === id ? { ...m, active: !m.active } : m)));
  };

  const addMenuItem = (item) => {
    setMenuItems((prev) => [item, ...prev]);
  };

  const addCateringBooking = ({ title, date, guests, total }) => {
    setCateringBookings((prev) => [
      { id: `CAT-${Date.now()}`, title, date, guests, total, status: 'Upcoming', image: '/images/catering-buffet.jpg' },
      ...prev,
    ]);
    showToast('Catering inquiry added to live Admin Dashboard!');
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1412] flex flex-col">
      <ScrollToTop />
      <PageCurtain triggerKey={location.pathname} />

      {/* Scroll progress hairline */}
      {!isAdminRoute && (
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="fixed top-0 inset-x-0 h-[3px] z-50 bg-gradient-to-r from-[#C4161C] via-[#D4AF37] to-[#4D8C22]"
        />
      )}

      {!isAdminRoute && (
        <Navbar
          cartCount={cartCount}
          onSelectCategory={setSelectedCategory}
          onOpenCart={() => setCartOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSignIn={() => setSignInOpen(true)}
          user={user}
        />
      )}

      <main className="flex-1">
        {isAdminRoute ? (
          <Routes location={location}>
            <Route
              path="/admin/*"
              element={
                <AdminDashboardModal
                  isOpen
                  asPage
                  onClose={() => navigate('/')}
                  orders={orders}
                  onUpdateOrderStatus={updateOrderStatus}
                  menuItems={menuItems}
                  onToggleMenuItem={toggleMenuItem}
                  onAddMenuItem={addMenuItem}
                  promos={promos}
                  cateringBookings={cateringBookings}
                />
              }
            />
          </Routes>
        ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <HomePage
                    menuItems={menuItems}
                    fulfillmentMode={fulfillmentMode}
                    onSelectFulfillment={setFulfillmentMode}
                    onOpenFoodModal={setActiveDish}
                    onQuickAdd={quickAdd}
                    onReserveTable={() => setReserveOpen(true)}
                    onOpenCatering={() => navigate('/catering')}
                  />
                }
              />
              <Route
                path="/menu"
                element={
                  <MenuPage
                    menuItems={menuItems}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                    onOpenFoodModal={setActiveDish}
                    onQuickAdd={quickAdd}
                    promos={promos}
                  />
                }
              />
              <Route
                path="/catering"
                element={<CateringPage onSubmitCatering={addCateringBooking} />}
              />
              <Route
                path="/currybot"
                element={
                  <CurryBotPage
                    menuItems={menuItems}
                    latestOrder={orders[0]}
                    onQuickAdd={quickAdd}
                    onOpenTracking={() => setTrackingOpen(true)}
                  />
                }
              />
              <Route
                path="/apps"
                element={
                  <EcosystemPage
                    menuItems={menuItems}
                    latestOrder={orders[0]}
                    onOpenAdmin={() => navigate('/admin')}
                    onQuickAdd={quickAdd}
                  />
                }
              />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route
                path="/contact"
                element={<ContactPage onOpenReserve={() => setReserveOpen(true)} />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
        )}
      </main>

      {!isAdminRoute && (
        <Footer
          onOpenAdmin={() => navigate('/admin')}
          onOpenReserve={() => setReserveOpen(true)}
        />
      )}

      {/* Floating CurryBot Launcher (hidden on /currybot and /admin) */}
      {!isAdminRoute && location.pathname !== '/currybot' && (
        <FloatingCurryBotButton onClick={() => navigate('/currybot')} />
      )}

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#16100D] text-white border border-[#D4AF37]/50 shadow-2xl text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap"
          >
            <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Modals & Drawers */}
      <FoodDetailModal
        dish={activeDish}
        onClose={() => setActiveDish(null)}
        onAddToCart={addToCart}
      />

      <CartCheckoutDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        fulfillmentMode={fulfillmentMode}
        onChangeFulfillment={setFulfillmentMode}
        promos={promos}
        onPlaceOrder={placeOrder}
        onOpenTracking={() => setTrackingOpen(true)}
      />

      <OrderTrackingModal
        isOpen={trackingOpen}
        onClose={() => setTrackingOpen(false)}
        order={orders[0]}
      />

      <ReservationModal isOpen={reserveOpen} onClose={() => setReserveOpen(false)} />

      <CateringModal
        isOpen={cateringOpen}
        onClose={() => setCateringOpen(false)}
        onSubmitCatering={addCateringBooking}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        menuItems={menuItems}
        onSelectDish={setActiveDish}
      />

      <SignInModal
        isOpen={signInOpen}
        onClose={() => setSignInOpen(false)}
        user={user}
        onSignIn={setUser}
        onSignOut={() => setUser(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrandLoader />
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
