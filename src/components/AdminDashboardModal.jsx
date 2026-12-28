import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  Users,
  Tag,
  CalendarDays,
  BarChart3,
  UserCog,
  Settings,
  X,
  Search,
  Bell,
  Plus,
  Printer,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Star,
  Clock,
  Truck,
  ChefHat,
  ShieldCheck,
  Menu as MenuIcon,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  SALES_SERIES,
  CHANNEL_SERIES,
  ORDER_STATUS_SERIES,
  INITIAL_CUSTOMERS,
  STAFF_MEMBERS,
  SELFLANE_ARCHITECTURE_NOTES,
  MENU_CATEGORIES,
} from '../data/restaurantData';

const STATUS_BADGE = {
  'Order Received': 'bg-sky-100 text-sky-800 border-sky-200',
  Preparing: 'bg-amber-100 text-amber-800 border-amber-200',
  Ready: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Out for Delivery': 'bg-blue-100 text-blue-800 border-blue-200',
  Completed: 'bg-green-100 text-green-800 border-green-200',
  Cancelled: 'bg-red-100 text-red-700 border-red-200',
};

const NEXT_STATUS = {
  'Order Received': 'Preparing',
  Preparing: 'Ready',
  Ready: 'Out for Delivery',
  'Out for Delivery': 'Completed',
  Completed: 'Completed',
};

export default function AdminDashboardModal({
  isOpen,
  onClose,
  orders,
  onUpdateOrderStatus,
  menuItems,
  onToggleMenuItem,
  onAddMenuItem,
  promos,
  cateringBookings,
  asPage = false,
}) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orderFilter, setOrderFilter] = useState('All');
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id || null);
  const [menuSearch, setMenuSearch] = useState('');
  const [showAddItem, setShowAddItem] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', category: 'curries', price: '19.00', description: '', isVeg: false });
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) || orders[0] || null,
    [orders, selectedOrderId]
  );

  const filteredOrders = useMemo(
    () => (orderFilter === 'All' ? orders : orders.filter((o) => o.type === orderFilter)),
    [orders, orderFilter]
  );

  const filteredMenu = useMemo(() => {
    if (!menuSearch.trim()) return menuItems;
    const q = menuSearch.toLowerCase();
    return menuItems.filter(
      (m) => m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)
    );
  }, [menuItems, menuSearch]);

  const liveRevenue = useMemo(
    () => 48750 + orders.reduce((sum, o) => sum + o.total, 0) - 485.29,
    [orders]
  );

  const totalOrdersCount = 1281 + orders.length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Live Orders', icon: ClipboardList, badge: orders.filter((o) => o.status !== 'Completed' && o.status !== 'Cancelled').length },
    { id: 'menu', label: 'Menu Management', icon: UtensilsCrossed },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'promotions', label: 'Promotions & Coupons', icon: Tag },
    { id: 'catering', label: 'Catering & Events', icon: CalendarDays },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'staff', label: 'Staff & Roles', icon: UserCog },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleCreateItem = (e) => {
    e.preventDefault();
    if (!newItem.name.trim()) return;
    onAddMenuItem({
      id: `custom-${Date.now()}`,
      name: newItem.name.trim(),
      category: newItem.category,
      price: parseFloat(newItem.price) || 18.0,
      rating: 4.8,
      reviews: 1,
      prepTime: '20 mins',
      spiceDefault: 'Medium',
      description: newItem.description.trim() || 'Freshly prepared chef special straight from our Ocean City kitchen.',
      image: '/images/butter-chicken.jpg',
      dietary: newItem.isVeg ? ['Vegetarian'] : ['Non-Veg'],
      signature: false,
      active: true,
      ordersCount: 1,
    });
    setNewItem({ name: '', category: 'curries', price: '19.00', description: '', isVeg: false });
    setShowAddItem(false);
    showToast('New menu item added & synced live to customer website!');
  };

  if (!isOpen && !asPage) return null;

  const Wrapper = asPage ? 'div' : motion.div;
  const wrapperProps = asPage
    ? { className: 'min-h-screen w-full bg-[#F6F4EF] flex' }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: 'fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-stretch justify-center p-0 sm:p-3 lg:p-5',
      };

  const Inner = asPage ? 'div' : motion.div;
  const innerProps = asPage
    ? { className: 'relative w-full min-h-screen bg-[#F6F4EF] flex' }
    : {
        initial: { scale: 0.96, y: 20, opacity: 0 },
        animate: { scale: 1, y: 0, opacity: 1 },
        exit: { scale: 0.96, y: 20, opacity: 0 },
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
        className: 'relative w-full max-w-[1440px] bg-[#F6F4EF] sm:rounded-[28px] shadow-[0_32px_90px_rgba(0,0,0,0.6)] overflow-hidden flex border border-[#D4AF37]/25',
      };

  return (
    <AnimatePresence>
      <Wrapper {...wrapperProps}>
        <Inner {...innerProps}>
          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            />
          )}

          {/* DARK LUXURY SIDEBAR (Images 3, 7, 8 verbatim!) */}
          <aside
            className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#120D0B] text-stone-200 flex flex-col justify-between transition-transform duration-300 shrink-0 ${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
            }`}
          >
            <div className="p-4 overflow-y-auto no-scrollbar">
              {/* Brand Header */}
              <div className="flex items-center justify-between gap-2 pb-4 mb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="bg-white rounded-xl p-1.5 shadow">
                    <img src="/images/logo-transparent.png" alt="The Curry Culture" className="h-9 w-auto object-contain" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-serif-display font-bold text-sm text-white">TCC Admin</div>
                    <div className="text-[10px] text-[#E8C96A] font-medium">Ocean City, MD</div>
                  </div>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden p-1 text-stone-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation List */}
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#D4AF37] to-[#B78F22] text-[#120E0C] shadow-[0_8px_20px_rgba(212,175,55,0.28)]'
                          : 'text-stone-300 hover:bg-white/8 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge > 0 && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                            active ? 'bg-[#120E0C] text-[#E8C96A]' : 'bg-[#C4161C] text-white'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Glowing Biryani Visual (exact signature detail from Image 7!) */}
            <div className="p-3 pt-0 relative hidden sm:block">
              <div className="relative rounded-2xl overflow-hidden h-28 border border-[#D4AF37]/25">
                <img
                  src="/images/hero-biryani.jpg"
                  alt="Kitchen Live"
                  className="w-full h-full object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120D0B] via-[#120D0B]/40 to-transparent p-3 flex flex-col justify-end">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#84CC16]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-pulse" />
                    Live Kitchen Sync
                  </span>
                  <span className="text-[11px] font-semibold text-white">Selflane POS Connected Demo</span>
                </div>
              </div>
            </div>
          </aside>

          {/* MAIN WORKSPACE */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            {/* Top Bar */}
            <header className="bg-white border-b border-[#E8DFD1] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-xl bg-[#F6F0E4] text-[#1A1412] cursor-pointer"
                >
                  <MenuIcon className="w-5 h-5" />
                </button>
                <div className="min-w-0">
                  <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#1A1412] truncate">
                    {navItems.find((n) => n.id === activeTab)?.label}
                  </h2>
                  <p className="text-[11px] text-[#7A6B5F] hidden sm:block">
                    Welcome back, Admin! Live interactive restaurant operations view.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF5EC] border border-[#E6DAC8] text-xs font-semibold text-[#5C4E43]">
                  Oct 1 – Oct 30, 2026
                </span>
                <button
                  onClick={() => showToast('All kitchen printers & notifications are online.')}
                  className="relative p-2 rounded-full hover:bg-[#F5EFE5] text-[#4E4239] cursor-pointer"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C4161C]" />
                </button>
                <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[#E8DFD1]">
                  <div className="w-8 h-8 rounded-full bg-[#C4161C] text-white text-xs font-bold flex items-center justify-center">
                    A
                  </div>
                  <span className="text-xs font-bold text-[#1A1412]">Admin</span>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close Admin Dashboard"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#16100D] hover:bg-[#C4161C] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">{asPage ? 'Back to Website' : 'Exit Demo'}</span>
                </button>
              </div>
            </header>

            {/* Toast Banner */}
            <AnimatePresence>
              {toast && (
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="mx-6 mt-3 px-4 py-2.5 rounded-xl bg-[#16100D] text-[#E8C96A] text-xs font-semibold flex items-center gap-2 shadow-lg shrink-0"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0" />
                  {toast}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Scrollable Tab Views */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* DASHBOARD OVERVIEW */}
              {activeTab === 'dashboard' && (
                <>
                  {/* 5 KPI Cards matching Image 7! */}
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3.5">
                    {[
                      { label: 'Total Orders', value: totalOrdersCount.toLocaleString(), delta: '+18.4%', icon: ShoppingBag, bg: 'bg-[#DC2626]' },
                      { label: 'Total Revenue', value: `$${Math.round(liveRevenue).toLocaleString()}`, delta: '+22.6%', icon: DollarSign, bg: 'bg-[#4D8C22]' },
                      { label: 'Total Customers', value: '3,942', delta: '+14.8%', icon: Users, bg: 'bg-[#2563EB]' },
                      { label: 'Catering Orders', value: String(32 + cateringBookings.length), delta: '+28.5%', icon: CalendarDays, bg: 'bg-[#7C3AED]' },
                      { label: 'Avg. Order Value', value: '$37.92', delta: '+6.8%', icon: Star, bg: 'bg-[#D97706]' },
                    ].map((kpi) => {
                      const Icon = kpi.icon;
                      return (
                        <div
                          key={kpi.label}
                          className="bg-white rounded-2xl p-4 border border-[#EAE0D2] shadow-sm flex items-center gap-3.5"
                        >
                          <div className={`w-11 h-11 rounded-xl ${kpi.bg} text-white flex items-center justify-center shrink-0 shadow`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#7A6B5F] truncate">{kpi.label}</div>
                            <div className="text-xl font-extrabold text-[#1A1412] leading-tight">{kpi.value}</div>
                            <div className="text-[11px] font-bold text-[#4D8C22] inline-flex items-center gap-0.5">
                              <TrendingUp className="w-3 h-3" /> {kpi.delta}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Charts + Live Orders Row */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                    {/* Sales Overview Composed Chart */}
                    <div className="xl:col-span-5 bg-white rounded-2xl p-5 border border-[#EAE0D2] shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-base text-[#1A1412]">Sales Overview</h3>
                        <span className="text-xs font-semibold text-[#7A6B5F] bg-[#F7F2E9] px-2.5 py-1 rounded-full">
                          Last 30 Days
                        </span>
                      </div>
                      <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={SALES_SERIES}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#EFE6D8" />
                            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#7A6B5F' }} />
                            <YAxis tick={{ fontSize: 11, fill: '#7A6B5F' }} tickFormatter={(v) => `$${v / 1000}k`} />
                            <Tooltip
                              contentStyle={{ borderRadius: 12, borderColor: '#E8DFD1', fontSize: 12 }}
                              formatter={(val, name) => [name === 'revenue' ? `$${val.toLocaleString()}` : val, name === 'revenue' ? 'Revenue' : 'Orders']}
                            />
                            <Bar dataKey="orders" fill="#FDE2E2" radius={[6, 6, 0, 0]} />
                            <Line type="monotone" dataKey="revenue" stroke="#C4161C" strokeWidth={2.5} dot={{ r: 3.5, fill: '#C4161C' }} />
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Orders by Channel Donut */}
                    <div className="xl:col-span-3 bg-white rounded-2xl p-5 border border-[#EAE0D2] shadow-sm flex flex-col">
                      <h3 className="font-bold text-base text-[#1A1412] mb-2">Orders by Channel</h3>
                      <div className="h-[160px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={CHANNEL_SERIES} dataKey="value" innerRadius={48} outerRadius={70} paddingAngle={3}>
                              {CHANNEL_SERIES.map((c) => (
                                <Cell key={c.name} fill={c.color} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(v) => `${v}%`} />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                          <span className="text-lg font-extrabold text-[#1A1412] leading-none">{totalOrdersCount.toLocaleString()}</span>
                          <span className="text-[10px] text-[#7A6B5F]">Orders</span>
                        </div>
                      </div>
                      <div className="mt-3 space-y-1.5 text-xs">
                        {CHANNEL_SERIES.map((c) => (
                          <div key={c.name} className="flex items-center justify-between">
                            <span className="flex items-center gap-2 font-medium text-[#4E4239]">
                              <span className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} />
                              {c.name}
                            </span>
                            <span className="font-bold text-[#1A1412]">{c.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Live Orders Feed */}
                    <div className="xl:col-span-4 bg-white rounded-2xl p-5 border border-[#EAE0D2] shadow-sm flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-base text-[#1A1412]">Live Orders ({orders.length})</h3>
                        <button
                          onClick={() => setActiveTab('orders')}
                          className="text-xs font-bold text-[#C4161C] hover:underline cursor-pointer"
                        >
                          View All →
                        </button>
                      </div>
                      <div className="space-y-2.5 flex-1">
                        {orders.slice(0, 5).map((o) => (
                          <button
                            key={o.id}
                            onClick={() => {
                              setSelectedOrderId(o.id);
                              setActiveTab('orders');
                            }}
                            className="w-full flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#FAF6EE] hover:bg-[#F3E9D8] border border-[#ECE2D4] text-left cursor-pointer transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-extrabold text-[#1A1412]">#{o.id}</div>
                              <div className="text-[11px] text-[#7A6B5F] truncate">
                                {o.type} • {o.items.length} items • ${o.total.toFixed(2)}
                              </div>
                            </div>
                            <span className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${STATUS_BADGE[o.status] || 'bg-stone-100'}`}>
                              {o.status}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Top Selling Dishes + Order Status + Quick Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#EAE0D2] shadow-sm">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-base text-[#1A1412]">Top Selling Dishes</h3>
                        <button onClick={() => setActiveTab('menu')} className="text-xs font-bold text-[#C4161C] cursor-pointer">Manage →</button>
                      </div>
                      <div className="space-y-2.5">
                        {[...menuItems]
                          .sort((a, b) => b.ordersCount - a.ordersCount)
                          .slice(0, 5)
                          .map((d) => (
                            <div key={d.id} className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                <img src={d.image} alt={d.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[#1A1412] truncate">{d.name}</div>
                                  <div className="text-[11px] text-[#7A6B5F]">{d.ordersCount} orders</div>
                                </div>
                              </div>
                              <span className="text-xs font-extrabold text-[#1A1412] shrink-0">
                                ${(d.ordersCount * d.price).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                              </span>
                            </div>
                          ))}
                      </div>
                    </div>

                    <div className="lg:col-span-3 bg-white rounded-2xl p-5 border border-[#EAE0D2] shadow-sm">
                      <h3 className="font-bold text-base text-[#1A1412] mb-2">Order Status Today</h3>
                      <div className="h-[155px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={ORDER_STATUS_SERIES} dataKey="value" innerRadius={42} outerRadius={64} paddingAngle={3}>
                              {ORDER_STATUS_SERIES.map((s) => (
                                <Cell key={s.name} fill={s.color} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(v) => `${v}%`} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                        {ORDER_STATUS_SERIES.map((s) => (
                          <div key={s.name} className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: s.color }} />
                            <span className="truncate text-[#4E4239]">{s.name} ({s.value}%)</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-[#EAE0D2] shadow-sm">
                      <h3 className="font-bold text-base text-[#1A1412] mb-3">Quick Actions</h3>
                      <div className="grid grid-cols-2 gap-2.5">
                        {[
                          { label: 'Add New Dish', icon: Plus, action: () => { setActiveTab('menu'); setShowAddItem(true); } },
                          { label: 'Live Orders', icon: ClipboardList, action: () => setActiveTab('orders') },
                          { label: 'Create Promo', icon: Tag, action: () => setActiveTab('promotions') },
                          { label: 'View Reports', icon: BarChart3, action: () => setActiveTab('reports') },
                          { label: 'Catering Events', icon: CalendarDays, action: () => setActiveTab('catering') },
                          { label: 'Selflane Settings', icon: Settings, action: () => setActiveTab('settings') },
                        ].map((q) => {
                          const Icon = q.icon;
                          return (
                            <button
                              key={q.label}
                              onClick={q.action}
                              className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-[#FDF4F4] hover:bg-[#C4161C] hover:text-white text-[#9F1217] border border-[#F3D7D7] transition-all text-xs font-bold cursor-pointer"
                            >
                              <Icon className="w-4 h-4" />
                              {q.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* LIVE ORDERS CONSOLE (exact match to Image 8!) */}
              {activeTab === 'orders' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    {['All', 'Dine-In', 'Pickup', 'Delivery', 'Catering'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setOrderFilter(f)}
                        className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-all border ${
                          orderFilter === f
                            ? 'bg-[#120E0C] text-[#E8C96A] border-[#120E0C]'
                            : 'bg-white text-[#4E4239] border-[#E4D8C7] hover:border-[#C4161C]'
                        }`}
                      >
                        {f} ({f === 'All' ? orders.length : orders.filter((o) => o.type === f).length})
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* Left Orders List */}
                    <div className="lg:col-span-4 space-y-2.5">
                      {filteredOrders.map((o) => {
                        const isSel = selectedOrder?.id === o.id;
                        return (
                          <button
                            key={o.id}
                            onClick={() => setSelectedOrderId(o.id)}
                            className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                              isSel
                                ? 'bg-white border-[#D4AF37] ring-2 ring-[#D4AF37]/30 shadow-md'
                                : 'bg-white border-[#EAE0D2] hover:border-[#C4161C]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="font-extrabold text-sm text-[#1A1412]">#{o.id}</div>
                                <div className="text-[11px] text-[#7A6B5F]">{o.customer} • {o.type}</div>
                              </div>
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${STATUS_BADGE[o.status]}`}>
                                {o.status}
                              </span>
                            </div>
                            <div className="mt-2 flex items-center justify-between text-xs">
                              <span className="text-[#7A6B5F]">{o.placedAt} • {o.channel}</span>
                              <span className="font-extrabold text-[#C4161C]">${o.total.toFixed(2)}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Center Selected Order Detail */}
                    {selectedOrder && (
                      <div className="lg:col-span-5 bg-white rounded-2xl border border-[#EAE0D2] shadow-sm overflow-hidden">
                        <div className="bg-dark-luxury text-white p-5 flex items-center justify-between">
                          <div>
                            <div className="text-[11px] text-[#E8C96A] font-semibold uppercase tracking-wider">
                              {selectedOrder.type} • {selectedOrder.channel}
                            </div>
                            <h3 className="font-serif-display text-2xl font-bold">Order #{selectedOrder.id}</h3>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${STATUS_BADGE[selectedOrder.status]}`}>
                            {selectedOrder.status}
                          </span>
                        </div>

                        <div className="p-5 space-y-4">
                          <div className="grid grid-cols-2 gap-3 text-xs bg-[#FAF6EE] rounded-xl p-3.5 border border-[#ECE2D4]">
                            <div>
                              <div className="text-[#7A6B5F]">Customer</div>
                              <div className="font-bold text-[#1A1412]">{selectedOrder.customer}</div>
                              <div className="text-[#665B53]">{selectedOrder.phone}</div>
                            </div>
                            <div>
                              <div className="text-[#7A6B5F]">Fulfillment</div>
                              <div className="font-bold text-[#1A1412]">{selectedOrder.tableOrAddress}</div>
                              <div className="text-[#665B53]">{selectedOrder.time}</div>
                            </div>
                          </div>

                          <div className="space-y-2.5">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#7A6B5F]">Order Items</div>
                            {selectedOrder.items.map((it, i) => (
                              <div key={i} className="flex items-center justify-between text-sm py-1.5 border-b border-dashed border-[#ECE2D4]">
                                <div>
                                  <span className="font-bold text-[#1A1412]">{it.qty}× {it.name}</span>
                                  {it.spice && <span className="ml-2 text-[11px] text-[#C4161C] font-semibold">({it.spice})</span>}
                                </div>
                                <span className="font-semibold">${(it.qty * it.price).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>

                          <div className="space-y-1 text-xs pt-2">
                            <div className="flex justify-between"><span className="text-[#7A6B5F]">Subtotal</span><span className="font-semibold">${selectedOrder.subtotal.toFixed(2)}</span></div>
                            <div className="flex justify-between"><span className="text-[#7A6B5F]">MD Tax</span><span className="font-semibold">${selectedOrder.tax.toFixed(2)}</span></div>
                            {selectedOrder.deliveryFee > 0 && (
                              <div className="flex justify-between"><span className="text-[#7A6B5F]">Delivery Fee</span><span className="font-semibold">${selectedOrder.deliveryFee.toFixed(2)}</span></div>
                            )}
                            <div className="flex justify-between text-base font-extrabold text-[#C4161C] pt-2 border-t border-[#ECE2D4]">
                              <span>Total</span>
                              <span>${selectedOrder.total.toFixed(2)}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2.5 pt-2">
                            <button
                              onClick={() => showToast(`Kitchen ticket (KOT) sent to printer for #${selectedOrder.id}`)}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F6F0E4] hover:bg-[#E7DAC6] text-xs font-bold text-[#1A1412] cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5" /> Print KOT
                            </button>
                            {selectedOrder.status !== 'Completed' && (
                              <button
                                onClick={() => {
                                  const next = NEXT_STATUS[selectedOrder.status] || 'Completed';
                                  onUpdateOrderStatus(selectedOrder.id, next);
                                  showToast(`Order #${selectedOrder.id} updated to "${next}" — synced with Live Tracker!`);
                                }}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B68D20] text-[#120E0C] text-xs font-extrabold shadow cursor-pointer"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                                Advance to {NEXT_STATUS[selectedOrder.status] || 'Completed'}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Right Kitchen Progress Column */}
                    {selectedOrder && (
                      <div className="lg:col-span-3 space-y-4">
                        <div className="bg-white rounded-2xl p-5 border border-[#EAE0D2] shadow-sm">
                          <h4 className="font-bold text-sm text-[#1A1412] mb-4">Kitchen Progress</h4>
                          <div className="space-y-4">
                            {[
                              { step: 'Order Received', icon: Clock },
                              { step: 'Preparing', icon: ChefHat },
                              { step: 'Ready', icon: ShoppingBag },
                              { step: 'Out for Delivery', icon: Truck },
                              { step: 'Completed', icon: CheckCircle2 },
                            ].map((st, idx, arr) => {
                              const orderIdx = arr.findIndex((x) => x.step === selectedOrder.status);
                              const done = idx <= orderIdx;
                              const Icon = st.icon;
                              return (
                                <div key={st.step} className="flex items-center gap-3">
                                  <span
                                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                                      done ? 'bg-[#4D8C22] text-white shadow' : 'bg-stone-100 text-stone-400'
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <div>
                                    <div className={`text-xs font-bold ${done ? 'text-[#1A1412]' : 'text-stone-400'}`}>
                                      {st.step}
                                    </div>
                                    <div className="text-[10px] text-[#7A6B5F]">
                                      {idx === orderIdx ? 'Current stage' : done ? 'Completed' : 'Pending'}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* MENU MANAGEMENT (LIVE SYNC TO WEBSITE!) */}
              {activeTab === 'menu' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="relative flex-1 max-w-md">
                      <Search className="w-4 h-4 text-[#7A6B5F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={menuSearch}
                        onChange={(e) => setMenuSearch(e.target.value)}
                        placeholder="Search menu items..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40"
                      />
                    </div>
                    <button
                      onClick={() => setShowAddItem((v) => !v)}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B68D20] text-[#120E0C] font-extrabold text-xs shadow cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add Menu Item
                    </button>
                  </div>

                  {showAddItem && (
                    <form onSubmit={handleCreateItem} className="bg-white rounded-2xl p-5 border border-[#D4AF37]/50 shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <input
                        required
                        placeholder="Dish name (e.g., Mango Chicken)"
                        value={newItem.name}
                        onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                      />
                      <select
                        value={newItem.category}
                        onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                      >
                        {MENU_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                      <input
                        required
                        type="number"
                        step="0.50"
                        placeholder="Price"
                        value={newItem.price}
                        onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-[#C4161C] text-white text-xs font-bold cursor-pointer py-2.5"
                      >
                        Save & Publish Live
                      </button>
                      <input
                        placeholder="Short description..."
                        value={newItem.description}
                        onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                        className="sm:col-span-3 px-3.5 py-2 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                      />
                      <label className="flex items-center gap-2 text-xs font-semibold text-[#1A1412]">
                        <input
                          type="checkbox"
                          checked={newItem.isVeg}
                          onChange={(e) => setNewItem({ ...newItem, isVeg: e.target.checked })}
                        />
                        Vegetarian
                      </label>
                    </form>
                  )}

                  <div className="bg-white rounded-2xl border border-[#EAE0D2] overflow-hidden shadow-sm">
                    <div className="divide-y divide-[#F0E8DA]">
                      {filteredMenu.map((item) => (
                        <div key={item.id} className="p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-[#FAF6EE]/60">
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                            <div className="min-w-0">
                              <div className="font-bold text-sm text-[#1A1412] truncate">{item.name}</div>
                              <div className="text-xs text-[#7A6B5F] capitalize">
                                {item.category} • <strong className="text-[#C4161C]">${item.price.toFixed(2)}</strong> • {item.ordersCount} orders
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              onToggleMenuItem(item.id);
                              showToast(`${item.name} marked as ${item.active ? 'Unavailable' : 'Active'} on live website!`);
                            }}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors shrink-0 ${
                              item.active
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-stone-200 text-stone-600'
                            }`}
                          >
                            {item.active ? (
                              <>
                                <ToggleRight className="w-4 h-4" /> Active
                              </>
                            ) : (
                              <>
                                <ToggleLeft className="w-4 h-4" /> Sold Out
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* CUSTOMERS */}
              {activeTab === 'customers' && (
                <div className="bg-white rounded-2xl border border-[#EAE0D2] shadow-sm overflow-x-auto">
                  <table className="w-full text-left text-sm min-w-[600px]">
                    <thead className="bg-[#FAF6EE] text-[#665B53] text-xs uppercase">
                      <tr>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Orders</th>
                        <th className="p-4">Total Spent</th>
                        <th className="p-4">Last Order</th>
                        <th className="p-4">Tier</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2E9DD]">
                      {INITIAL_CUSTOMERS.map((c) => (
                        <tr key={c.id} className="hover:bg-[#FAF6EE]/50">
                          <td className="p-4">
                            <div className="font-bold text-[#1A1412]">{c.name}</div>
                            <div className="text-xs text-[#7A6B5F]">{c.email}</div>
                          </td>
                          <td className="p-4 font-semibold">{c.orders}</td>
                          <td className="p-4 font-bold text-[#C4161C]">${c.spent.toFixed(2)}</td>
                          <td className="p-4 text-xs text-[#665B53]">{c.lastOrder}</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${c.status === 'VIP' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                              {c.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* PROMOTIONS */}
              {activeTab === 'promotions' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {promos.map((p) => (
                    <div key={p.code} className="bg-white rounded-2xl overflow-hidden border border-[#EAE0D2] shadow-sm">
                      <img src={p.image} alt={p.title} className="w-full h-32 object-cover" />
                      <div className="p-4 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-mono font-extrabold text-sm text-[#C4161C] bg-red-50 px-2.5 py-0.5 rounded-md border border-red-100">
                            {p.code}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            {p.status}
                          </span>
                        </div>
                        <h4 className="font-bold text-sm text-[#1A1412]">{p.title}</h4>
                        <p className="text-xs text-[#665B53]">{p.description}</p>
                        <div className="pt-2 border-t border-[#F2E9DD] flex justify-between text-[11px] text-[#7A6B5F]">
                          <span>Valid: {p.validUntil}</span>
                          <strong className="text-[#1A1412]">{p.redemptions} uses</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* CATERING & EVENTS */}
              {activeTab === 'catering' && (
                <div className="space-y-3">
                  {cateringBookings.map((b) => (
                    <div key={b.id} className="bg-white rounded-2xl p-4 border border-[#EAE0D2] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <img src={b.image} alt={b.title} className="w-16 h-14 rounded-xl object-cover shrink-0" />
                        <div>
                          <div className="font-bold text-sm text-[#1A1412]">{b.title}</div>
                          <div className="text-xs text-[#7A6B5F]">{b.date} • {b.guests} Guests • Est. ${b.total.toLocaleString()}</div>
                        </div>
                      </div>
                      <span className={`self-start sm:self-center px-3 py-1 rounded-full text-xs font-bold ${b.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'}`}>
                        {b.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* REPORTS */}
              {activeTab === 'reports' && (
                <div className="bg-white rounded-2xl p-6 border border-[#EAE0D2] shadow-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg text-[#1A1412]">Revenue Growth Trend</h3>
                      <p className="text-xs text-[#7A6B5F]">Oct 2026 combined Website, Mobile App & Catering performance</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">+22.6% MoM</span>
                  </div>
                  <div className="h-[290px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={SALES_SERIES}>
                        <defs>
                          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#4D8C22" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#4D8C22" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#EFE6D8" />
                        <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#7A6B5F' }} />
                        <YAxis tick={{ fontSize: 11, fill: '#7A6B5F' }} tickFormatter={(v) => `$${v}`} />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#4D8C22" strokeWidth={2.5} fill="url(#revGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* STAFF & ROLES */}
              {activeTab === 'staff' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {STAFF_MEMBERS.map((s) => (
                    <div key={s.email} className="bg-white rounded-2xl p-4 border border-[#EAE0D2] shadow-sm flex items-center justify-between">
                      <div>
                        <div className="font-bold text-sm text-[#1A1412]">{s.name}</div>
                        <div className="text-xs text-[#7A6B5F]">{s.role} • {s.email}</div>
                        <div className="mt-1 text-[11px] font-semibold text-[#C4161C]">Access: {s.access}</div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                        {s.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* SETTINGS & SELFLANE INTEGRATION */}
              {activeTab === 'settings' && (
                <div className="bg-white rounded-2xl p-6 border border-[#EAE0D2] shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-[#4D8C22]" />
                    <div>
                      <h3 className="font-bold text-base text-[#1A1412]">Selflane POS & Stripe Connect Integration</h3>
                      <p className="text-xs text-[#7A6B5F]">Architecture summary for The Curry Culture — 13707 Coastal Hwy, Ocean City, MD</p>
                    </div>
                  </div>
                  <div className="divide-y divide-[#F2E9DD]">
                    {SELFLANE_ARCHITECTURE_NOTES.map((row) => (
                      <div key={row.item} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div>
                          <div className="font-bold text-[#1A1412]">{row.item}</div>
                          <div className="text-[#665B53]">{row.detail}</div>
                        </div>
                        <span className={`self-start sm:self-center px-3 py-1 rounded-full font-bold ${row.status.includes('Confirm') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Inner>
      </Wrapper>
    </AnimatePresence>
  );
}
