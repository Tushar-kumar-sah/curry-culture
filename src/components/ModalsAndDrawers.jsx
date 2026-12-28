import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Star,
  Trash2,
  ShoppingBag,
  CreditCard,
  CheckCircle2,
  Navigation,
  MapPin,
  Clock,
  ChefHat,
  Truck,
  CalendarDays,
  Search,
  Sparkles,
  Tag,
  AlertTriangle,
  User,
} from 'lucide-react';
import { COMMON_ADDONS, RESTAURANT_INFO } from '../data/restaurantData';
import { DietaryDot } from './ui/MotionPrimitives';
import { AnimatedCheckmark, AnimatedQty, PaperUnfoldCard } from './ui/BrandTouchpoints';

/* ===========================================================
   1. FOOD DETAILS & CUSTOMIZATION MODAL (Image 5!)
=========================================================== */
export function FoodDetailModal({ dish, onClose, onAddToCart }) {
  const [spice, setSpice] = useState(dish?.spiceDefault || 'Medium');
  const [qty, setQty] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (dish) {
      setSpice(dish.spiceDefault || 'Medium');
      setQty(1);
      setSelectedAddons([]);
      setNotes('');
    }
  }, [dish?.id]);

  if (!dish) return null;

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const totalPrice = (dish.price + addonsTotal) * qty;

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id) ? prev.filter((a) => a.id !== addon.id) : [...prev, addon]
    );
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      >
        <PaperUnfoldCard
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl max-h-[92dvh] bg-[#FDFBF7] rounded-[28px] overflow-hidden shadow-2xl flex flex-col"
        >
          <button
            onClick={onClose}
            aria-label="Close dish details"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 shadow-lg flex items-center justify-center text-[#1A1412] hover:bg-[#C4161C] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="relative h-56 sm:h-64 shrink-0 overflow-hidden">
            <motion.img
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
              <div>
                <div className="inline-flex items-center gap-1.5 mb-1">
                  <DietaryDot isVeg={dish.dietary.includes('Vegetarian')} />
                  <span className="text-[11px] font-semibold bg-black/45 backdrop-blur px-2 py-0.5 rounded-full">
                    {dish.dietary.join(' • ')}
                  </span>
                </div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold">{dish.name}</h3>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" /> {dish.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-2xl font-extrabold text-[#C4161C]">${dish.price.toFixed(2)}</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#665B53] bg-[#F4ECDF] px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5 text-[#C4161C]" /> Prep {dish.prepTime}
              </span>
            </div>

            <p className="text-sm text-[#4E4239] leading-relaxed">{dish.description}</p>

            {/* Spice Level */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1412] mb-2.5">
                Customize Spice Level
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Mild', 'Medium', 'Spicy', 'Extra Spicy'].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setSpice(lvl)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      spice === lvl
                        ? 'bg-[#C4161C] text-white border-[#C4161C] shadow-md'
                        : 'bg-white text-[#3F342D] border-[#E4D8C7] hover:border-[#C4161C]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1412] mb-2.5">
                Complete Your Meal (Optional)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {COMMON_ADDONS.map((addon) => {
                  const checked = selectedAddons.some((a) => a.id === addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                        checked
                          ? 'bg-[#FDF4F4] border-[#C4161C] text-[#1A1412]'
                          : 'bg-white border-[#E6DAC8] text-[#4E4239] hover:border-[#C4161C]/50'
                      }`}
                    >
                      <span>{addon.name}</span>
                      <span className="text-[#C4161C] font-bold">+${addon.price.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#1A1412] block mb-1.5">
                Kitchen Instructions
              </label>
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., No cilantro, extra mint chutney, gluten-free prep..."
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm focus:outline-none focus:ring-2 focus:ring-[#C4161C]/30"
              />
            </div>
          </div>

          <div className="p-4 sm:p-5 bg-white border-t border-[#ECE2D4] flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 bg-[#F6F0E4] rounded-full px-2.5 py-1.5">
              <motion.button
                whileTap={{ scale: 0.8 }}
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </motion.button>
              <AnimatedQty value={qty} />
              <motion.button
                whileTap={{ scale: 0.8 }}
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </motion.button>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                onAddToCart({ dish, qty, spice, addons: selectedAddons, notes });
                onClose();
              }}
              className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white font-bold text-sm shadow-[0_10px_24px_rgba(196,22,28,0.3)] hover:shadow-[0_14px_30px_rgba(196,22,28,0.4)] cursor-pointer transition-all"
            >
              Add to Order • ${totalPrice.toFixed(2)}
            </motion.button>
          </div>
        </PaperUnfoldCard>
      </motion.div>
    </AnimatePresence>
  );
}

/* ===========================================================
   2. CART & CHECKOUT SLIDE-OVER DRAWER (Images 5 & 6!)
=========================================================== */
export function CartCheckoutDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  fulfillmentMode,
  onChangeFulfillment,
  promos,
  onPlaceOrder,
  onOpenTracking,
}) {
  const [step, setStep] = useState('cart'); // cart | checkout | confirmed
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoMsg, setPromoMsg] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit / Debit Card');
  const [customerName, setCustomerName] = useState('Guest Diner');
  const [customerPhone, setCustomerPhone] = useState('(410) 555-0199');
  const [address, setAddress] = useState('123 Ocean City Blvd, Ocean City, MD 21842');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const add = item.addons.reduce((aSum, a) => aSum + a.price, 0);
        return sum + (item.price + add) * item.qty;
      }, 0),
    [cart]
  );

  const discount = useMemo(() => {
    if (!appliedPromo || subtotal < appliedPromo.minOrder) return 0;
    return appliedPromo.discountType === 'percent'
      ? (subtotal * appliedPromo.value) / 100
      : appliedPromo.value;
  }, [appliedPromo, subtotal]);

  const deliveryFee = fulfillmentMode === 'delivery' && cart.length > 0 ? RESTAURANT_INFO.deliveryFee : 0;
  const tax = Math.max(0, subtotal - discount) * RESTAURANT_INFO.taxRate;
  const total = Math.max(0, subtotal - discount) + tax + deliveryFee;

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const found = promos.find((p) => p.code === code && p.status === 'Active');
    if (!found) {
      setPromoMsg('Try BIRYANI10, WEEKEND15, or WELCOME5');
      setAppliedPromo(null);
      return;
    }
    if (subtotal < found.minOrder) {
      setPromoMsg(`Minimum order $${found.minOrder.toFixed(2)} required for ${found.code}.`);
      setAppliedPromo(null);
      return;
    }
    setAppliedPromo(found);
    setPromoMsg(`Applied ${found.code}! You saved.`);
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    const order = onPlaceOrder({
      customer: customerName,
      phone: customerPhone,
      type: fulfillmentMode === 'delivery' ? 'Delivery' : fulfillmentMode === 'dine-in' ? 'Dine-In' : 'Pickup',
      tableOrAddress: fulfillmentMode === 'delivery' ? address : fulfillmentMode === 'dine-in' ? 'Table Reservation' : 'Pickup Counter • 13707 Coastal Hwy',
      subtotal,
      tax,
      deliveryFee,
      total,
      paymentMethod,
    });
    setConfirmedOrder(order);
    setStep('confirmed');
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setStep('cart'), 250);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FDFBF7] h-full shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#9F1217] to-[#740C10] text-white px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#E8C96A]" />
                <div>
                  <h3 className="font-serif-display text-lg font-bold leading-tight">
                    {step === 'cart' ? 'Your Cart' : step === 'checkout' ? 'Checkout & Pay' : 'Order Confirmed'}
                  </h3>
                  <p className="text-[11px] text-white/80">The Curry Culture • Ocean City, MD</p>
                </div>
              </div>
              <button onClick={handleClose} className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {step === 'confirmed' && confirmedOrder ? (
                <div className="text-center py-6 space-y-5">
                  <AnimatedCheckmark size={84} />
                  <div>
                    <h4 className="font-serif-display text-2xl font-bold text-[#1A1412]">Order Confirmed!</h4>
                    <p className="text-xs text-[#665B53] mt-1">
                      Sent straight to our Ocean City kitchen & live Admin Dashboard!
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-4 border border-[#EAE0D2] text-left text-xs space-y-2">
                    <div className="flex justify-between"><span className="text-[#7A6B5F]">Order ID</span><strong className="text-[#C4161C]">#{confirmedOrder.id}</strong></div>
                    <div className="flex justify-between"><span className="text-[#7A6B5F]">Mode</span><strong className="text-[#1A1412]">{confirmedOrder.type}</strong></div>
                    <div className="flex justify-between"><span className="text-[#7A6B5F]">Total Paid</span><strong className="text-[#1A1412]">${confirmedOrder.total.toFixed(2)}</strong></div>
                    <div className="flex justify-between"><span className="text-[#7A6B5F]">Estimated Ready</span><strong className="text-[#4D8C22]">25–35 mins</strong></div>
                  </div>
                  <button
                    onClick={() => {
                      handleClose();
                      onOpenTracking();
                    }}
                    className="w-full py-3.5 rounded-full bg-[#C4161C] text-white font-bold text-sm shadow-lg cursor-pointer"
                  >
                    Track Your Order Live →
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-[#D5C7B2] mx-auto" />
                  <p className="font-serif-display text-xl font-bold text-[#1A1412]">Your cart is empty</p>
                  <p className="text-xs text-[#7A6B5F]">Add authentic curries, biryanis, or warm naan from our menu.</p>
                  <button
                    onClick={handleClose}
                    className="mt-2 px-6 py-2.5 rounded-full bg-[#C4161C] text-white text-xs font-bold cursor-pointer"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : step === 'cart' ? (
                <div className="space-y-4">
                  {/* Fulfillment Mode Toggle */}
                  <div className="grid grid-cols-3 gap-1.5 bg-[#F2E9DB] p-1 rounded-full">
                    {['pickup', 'delivery', 'dine-in'].map((m) => (
                      <button
                        key={m}
                        onClick={() => onChangeFulfillment(m)}
                        className={`py-2 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                          fulfillmentMode === m ? 'bg-white text-[#C4161C] shadow-sm' : 'text-[#5C4E43]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  {/* Items */}
                  <div className="space-y-3">
                    {cart.map((item) => {
                      const unit = item.price + item.addons.reduce((s, a) => s + a.price, 0);
                      return (
                        <div key={item.cartKey} className="bg-white rounded-2xl p-3 border border-[#ECE2D4] flex gap-3 shadow-sm">
                          <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-bold text-sm text-[#1A1412] truncate">{item.name}</h4>
                              <button onClick={() => onRemoveItem(item.cartKey)} className="text-stone-400 hover:text-[#C4161C] cursor-pointer">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div className="text-[11px] text-[#7A6B5F]">
                              Spice: <strong className="text-[#C4161C]">{item.spice}</strong>
                              {item.addons.length > 0 && ` • +${item.addons.map((a) => a.name).join(', ')}`}
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center gap-1 bg-[#F6F0E4] rounded-full px-1.5 py-0.5">
                                <motion.button whileTap={{ scale: 0.8 }} onClick={() => onUpdateQty(item.cartKey, -1)} className="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center cursor-pointer"><Minus className="w-3 h-3" /></motion.button>
                                <AnimatedQty value={item.qty} />
                                <motion.button whileTap={{ scale: 0.8 }} onClick={() => onUpdateQty(item.cartKey, 1)} className="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center cursor-pointer"><Plus className="w-3 h-3" /></motion.button>
                              </div>
                              <span className="font-extrabold text-sm text-[#1A1412]">${(unit * item.qty).toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Promo Input */}
                  <div className="bg-white rounded-2xl p-3.5 border border-[#ECE2D4]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A1412] mb-2">
                      <Tag className="w-3.5 h-3.5 text-[#C4161C]" /> Have a Promo Code?
                    </div>
                    <div className="flex gap-2">
                      <input
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="BIRYANI10"
                        className="flex-1 px-3 py-2 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-xs font-semibold uppercase"
                      />
                      <button
                        onClick={applyPromo}
                        className="px-4 py-2 rounded-xl bg-[#16100D] text-white text-xs font-bold cursor-pointer hover:bg-[#C4161C]"
                      >
                        Apply
                      </button>
                    </div>
                    {promoMsg && (
                      <p className={`mt-1.5 text-[11px] font-semibold ${appliedPromo ? 'text-[#4D8C22]' : 'text-[#C4161C]'}`}>
                        {promoMsg}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleConfirm} className="space-y-4">
                  <div className="bg-white rounded-2xl p-4 border border-[#ECE2D4] space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1412]">Contact Details</h4>
                    <input
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                    />
                    <input
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Phone"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                    />
                    {fulfillmentMode === 'delivery' && (
                      <input
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Ocean City Delivery Address"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#E4D8C7] text-sm"
                      />
                    )}
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-[#ECE2D4] space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1412]">Payment Method (Stripe Demo)</h4>
                    {['Credit / Debit Card', 'Apple Pay', 'Google Pay', 'PayPal'].map((pm) => (
                      <button
                        type="button"
                        key={pm}
                        onClick={() => setPaymentMethod(pm)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-bold cursor-pointer ${
                          paymentMethod === pm
                            ? 'border-[#C4161C] bg-red-50/40 text-[#1A1412]'
                            : 'border-[#ECE2D4] text-[#5C4E43]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2"><CreditCard className="w-4 h-4 text-[#C4161C]" /> {pm}</span>
                        <span className={`w-4 h-4 rounded-full border-2 ${paymentMethod === pm ? 'border-[#C4161C] bg-[#C4161C]' : 'border-stone-300'}`} />
                      </button>
                    ))}
                  </div>
                </form>
              )}
            </div>

            {/* Footer Totals & CTA */}
            {cart.length > 0 && step !== 'confirmed' && (
              <div className="p-5 bg-white border-t border-[#ECE2D4] space-y-3 shrink-0">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between"><span className="text-[#7A6B5F]">Subtotal</span><span className="font-semibold">${subtotal.toFixed(2)}</span></div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#4D8C22] font-semibold"><span>Discount ({appliedPromo.code})</span><span>-${discount.toFixed(2)}</span></div>
                  )}
                  {deliveryFee > 0 && (
                    <div className="flex justify-between"><span className="text-[#7A6B5F]">Delivery Fee</span><span className="font-semibold">${deliveryFee.toFixed(2)}</span></div>
                  )}
                  <div className="flex justify-between"><span className="text-[#7A6B5F]">MD Tax (6%)</span><span className="font-semibold">${tax.toFixed(2)}</span></div>
                  <div className="flex justify-between pt-2 border-t border-[#ECE2D4] text-base font-extrabold text-[#C4161C]">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                {step === 'cart' ? (
                  <button
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white font-bold text-sm shadow-lg cursor-pointer"
                  >
                    Proceed to Checkout →
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setStep('cart')}
                      className="px-4 py-3.5 rounded-full bg-[#F6F0E4] text-[#1A1412] text-xs font-bold cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white font-bold text-sm shadow-lg cursor-pointer"
                    >
                      Pay ${total.toFixed(2)} (Demo)
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ===========================================================
   3. LIVE ORDER TRACKING MODAL (Image 6!)
=========================================================== */
export function OrderTrackingModal({ isOpen, onClose, order }) {
  if (!isOpen || !order) return null;

  const stages = [
    { key: 'Order Received', label: 'Order Placed', icon: Clock, sub: order.time },
    { key: 'Preparing', label: 'Preparing Your Food', icon: ChefHat, sub: 'Chefs roasting fresh spices' },
    { key: 'Ready', label: 'Ready at Counter', icon: ShoppingBag, sub: 'Quality & spice checked' },
    { key: 'Out for Delivery', label: 'Out for Delivery', icon: Truck, sub: 'Along Coastal Hwy' },
    { key: 'Completed', label: 'Delivered / Picked Up', icon: CheckCircle2, sub: 'Enjoy your feast!' },
  ];
  const currentIdx = Math.max(0, stages.findIndex((s) => s.key === order.status));

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#FDFBF7] rounded-[28px] overflow-hidden shadow-2xl"
      >
        <div className="bg-gradient-to-r from-[#9F1217] to-[#740C10] text-white p-5 flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-[#E8C96A] font-bold">Live Order Tracker</div>
            <h3 className="font-serif-display text-2xl font-bold">#{order.id}</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-5 space-y-5">
          {/* Stylized Coastal Hwy Route Map */}
          <div className="rounded-2xl h-44 map-grid-bg border border-[#E4D8C7] relative overflow-hidden">
            <svg viewBox="0 0 360 150" className="w-full h-full">
              <path d="M 40 120 Q 140 20, 200 75 T 315 35" stroke="#DC2626" strokeWidth="5" fill="none" strokeDasharray="8 5" />
              <circle cx="40" cy="120" r="8" fill="#4D8C22" />
              <motion.circle
                cx="180"
                cy="62"
                r="10"
                fill="#D4AF37"
                stroke="#120E0C"
                strokeWidth="3"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <circle cx="315" cy="35" r="9" fill="#C4161C" />
            </svg>
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-[#1A1412] shadow flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5 text-[#C4161C]" />
              {order.status === 'Completed' ? 'Arrived!' : 'Ocean City Route • Live Sync'}
            </div>
            <div className="absolute bottom-2 right-3 text-[10px] font-semibold bg-white/90 px-2.5 py-1 rounded-full text-[#4E4239] flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#C4161C]" /> {order.tableOrAddress}
            </div>
          </div>

          <div className="space-y-3">
            {stages.map((s, idx) => {
              const Icon = s.icon;
              const done = idx <= currentIdx;
              return (
                <div key={s.key} className="flex items-center gap-3.5">
                  <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${done ? 'bg-[#4D8C22] text-white shadow' : 'bg-stone-200 text-stone-400'}`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="flex-1">
                    <div className={`text-sm font-bold ${done ? 'text-[#1A1412]' : 'text-stone-400'}`}>{s.label}</div>
                    <div className="text-xs text-[#7A6B5F]">{s.sub}</div>
                  </div>
                  {idx === currentIdx && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">NOW</span>
                  )}
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-center text-[#7A6B5F]">
            Tip: Open <strong>Admin Demo → Live Orders</strong> to advance this status and watch it update here live!
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* ===========================================================
   4. RESERVE A TABLE MODAL
=========================================================== */
export function ReservationModal({ isOpen, onClose }) {
  const [date, setDate] = useState('2026-12-27');
  const [time, setTime] = useState('7:00 PM');
  const [guests, setGuests] = useState(4);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const isWednesday = new Date(date + 'T12:00:00').getDay() === 3;

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <PaperUnfoldCard
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#FDFBF7] rounded-[28px] overflow-hidden shadow-2xl"
      >
        <div className="bg-dark-luxury text-white p-5 flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-[#E8C96A] font-bold">Ocean City Dining</div>
            <h3 className="font-serif-display text-2xl font-bold">Reserve a Table</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/15 cursor-pointer"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-6">
          {confirmed ? (
            <div className="text-center py-6 space-y-3">
              <AnimatedCheckmark size={72} />
              <h4 className="font-serif-display text-2xl font-bold text-[#1A1412]">Table Reserved!</h4>
              <p className="text-sm text-[#5C4E43]">
                We look forward to hosting <strong>{guests} guests</strong> on <strong>{date}</strong> at <strong>{time}</strong>.
              </p>
              <button
                onClick={() => { setConfirmed(false); onClose(); }}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#C4161C] text-white text-xs font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (!isWednesday) setConfirmed(true); }} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#4E4239] block mb-1">Date</label>
                  <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#4E4239] block mb-1">Guests</label>
                  <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm">
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => <option key={n} value={n}>{n} Guests</option>)}
                  </select>
                </div>
              </div>

              {isWednesday && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#B91C1C]">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  The Curry Culture is closed on Wednesdays. Please choose Thu–Tue!
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-[#4E4239] block mb-1.5">Preferred Time</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {['12:30 PM', '1:30 PM', '5:30 PM', '6:15 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:15 PM'].map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTime(t)}
                      className={`py-2 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        time === t ? 'bg-[#C4161C] text-white border-[#C4161C]' : 'bg-white text-[#4E4239] border-[#E4D8C7]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <input required placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm" />
              <input required placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm" />

              <button
                type="submit"
                disabled={isWednesday}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white font-bold text-sm shadow-lg disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                <CalendarDays className="w-4 h-4" /> Confirm Reservation
              </button>
            </form>
          )}
        </div>
      </PaperUnfoldCard>
    </div>
  );
}

/* ===========================================================
   5. CATERING INQUIRY & QUOTE MODAL
=========================================================== */
export function CateringModal({ isOpen, onClose, onSubmitCatering }) {
  const [eventType, setEventType] = useState('Family Gathering');
  const [guests, setGuests] = useState(40);
  const [date, setDate] = useState('2027-01-15');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  if (!isOpen) return null;
  const estimate = guests * 24;

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <PaperUnfoldCard
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#FDFBF7] rounded-[28px] overflow-hidden shadow-2xl"
      >
        <div className="bg-dark-luxury text-white p-5 flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-[#E8C96A] font-bold">Custom Event Spreads</div>
            <h3 className="font-serif-display text-2xl font-bold">Catering & Events Inquiry</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/15 cursor-pointer"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-6">
          {done ? (
            <div className="text-center py-6 space-y-3">
              <AnimatedCheckmark size={72} />
              <h4 className="font-serif-display text-2xl font-bold text-[#1A1412]">Inquiry Sent!</h4>
              <p className="text-sm text-[#5C4E43]">
                Added to our live Catering Dashboard! Our Ocean City events lead will reach out with a tailored tasting menu.
              </p>
              <button onClick={() => { setDone(false); onClose(); }} className="px-6 py-2.5 rounded-full bg-[#C4161C] text-white text-xs font-bold cursor-pointer">
                Close
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSubmitCatering({
                  title: `${eventType} — ${name}`,
                  date,
                  guests,
                  total: estimate,
                });
                setDone(true);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <select value={eventType} onChange={(e) => setEventType(e.target.value)} className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm">
                  {['Family Gathering', 'Corporate Event', 'Birthday Party', 'Wedding / Gala', 'Beach Celebration'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-[#4E4239] mb-1">
                  <span>Guest Count</span>
                  <span className="text-[#C4161C]">{guests} Guests (~${estimate.toLocaleString()} est.)</span>
                </div>
                <input type="range" min={15} max={250} step={5} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full accent-[#C4161C]" />
              </div>

              <input required placeholder="Your Name or Company" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm" />
              <input type="email" required placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm" />

              <button type="submit" className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#9F1217] text-white font-bold text-sm shadow-lg cursor-pointer">
                Request Catering Quote (${estimate.toLocaleString()} est.)
              </button>
            </form>
          )}
        </div>
      </PaperUnfoldCard>
    </div>
  );
}

/* ===========================================================
   6. SEARCH SPOTLIGHT MODAL
=========================================================== */
export function SearchModal({ isOpen, onClose, menuItems, onSelectDish }) {
  const [q, setQ] = useState('');
  if (!isOpen) return null;

  const results = menuItems.filter(
    (m) => m.name.toLowerCase().includes(q.toLowerCase()) || m.category.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 6);

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <motion.div
        initial={{ opacity: 0, y: -16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#ECE2D4]"
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#ECE2D4]">
          <Search className="w-5 h-5 text-[#C4161C]" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search biryani, momo, butter chicken, naan..."
            className="flex-1 text-sm focus:outline-none"
          />
          <button onClick={onClose} className="p-1 text-stone-400 hover:text-[#1A1412] cursor-pointer"><X className="w-5 h-5" /></button>
        </div>
        <div className="divide-y divide-[#F4EDE1] max-h-[380px] overflow-y-auto">
          {results.map((d) => (
            <button
              key={d.id}
              onClick={() => {
                onSelectDish(d);
                onClose();
              }}
              className="w-full flex items-center justify-between p-3.5 hover:bg-[#FAF5EC] text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <img src={d.image} alt={d.name} className="w-12 h-12 rounded-xl object-cover" />
                <div>
                  <div className="font-bold text-sm text-[#1A1412]">{d.name}</div>
                  <div className="text-xs text-[#7A6B5F] capitalize">{d.category} • {d.spiceDefault}</div>
                </div>
              </div>
              <span className="font-extrabold text-sm text-[#C4161C]">${d.price.toFixed(2)}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ===========================================================
   7. SIGN IN / ACCOUNT MODAL
=========================================================== */
export function SignInModal({ isOpen, onClose, user, onSignIn, onSignOut }) {
  const [name, setName] = useState('Priya Sharma');
  const [email, setEmail] = useState('priya.sharma@ocmail.com');
  if (!isOpen) return null;

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm bg-[#FDFBF7] rounded-[28px] overflow-hidden shadow-2xl"
      >
        <div className="bg-dark-luxury text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#E8C96A]" />
            <h3 className="font-serif-display text-xl font-bold">{user ? 'My Account' : 'Welcome Back'}</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full bg-white/15 cursor-pointer"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-6">
          {user ? (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37] text-[#120E0C] text-xl font-extrabold flex items-center justify-center mx-auto">
                {user.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#1A1412]">{user.name}</h4>
                <p className="text-xs text-[#7A6B5F]">{user.email}</p>
                <span className="mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" /> Gold Loyalty • 480 Points
                </span>
              </div>
              <button
                onClick={() => { onSignOut(); onClose(); }}
                className="w-full py-2.5 rounded-full border border-[#C4161C] text-[#C4161C] text-xs font-bold cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); onSignIn({ name, email }); onClose(); }} className="space-y-3.5">
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm" />
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E4D8C7] text-sm" />
              <button type="submit" className="w-full py-3 rounded-full bg-[#C4161C] text-white font-bold text-sm shadow cursor-pointer">
                Sign In to Demo Account
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
