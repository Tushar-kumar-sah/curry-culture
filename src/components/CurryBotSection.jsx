import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Utensils,
  Bell,
  FileText,
  MapPin,
  Send,
  Mic,
  Sparkles,
  Zap,
  Calendar,
  Bot,
  X,
  Plus,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

function generateBotReply(query, menuItems, latestOrder) {
  const q = query.toLowerCase();

  if (q.includes('hour') || q.includes('open') || q.includes('close') || q.includes('wednesday')) {
    return {
      text: `We're located at **${RESTAURANT_INFO.address}** and open **Mon, Tue & Thu–Sun from 12:00 PM – 8:45 PM**. Please note we are **Closed on Wednesdays**. Call us anytime at ${RESTAURANT_INFO.phone}!`,
      suggestions: ['Best sellers', 'Reserve a table'],
    };
  }

  if (q.includes('address') || q.includes('where') || q.includes('location') || q.includes('phone') || q.includes('number')) {
    return {
      text: `Find The Curry Culture at **${RESTAURANT_INFO.address}** in Ocean City, MD! Phone: **${RESTAURANT_INFO.phone}**. Free on-site parking right along Coastal Highway.`,
      suggestions: ['Opening hours', 'Order Chicken Biryani'],
    };
  }

  if (q.includes('track') || q.includes('status') || q.includes('where is my order') || q.includes('tcc')) {
    const o = latestOrder;
    return {
      text: o
        ? `Order **#${o.id}** (${o.type}) is currently **${o.status}**! Placed ${o.placedAt} — Total **$${o.total.toFixed(2)}**. Tap below to open the live Ocean City tracking map.`
        : 'I could not find an active order yet. Place an order from our menu and I will track it live for you!',
      action: 'track',
      actionLabel: 'Open Live Order Tracker',
    };
  }

  if (q.includes('cater') || q.includes('party') || q.includes('event') || q.includes('wedding') || q.includes('corporate')) {
    return {
      text: 'We cater family gatherings, corporate events, weddings, and beach celebrations across Ocean City! Popular catering trays include Chicken Biryani, Butter Chicken, Paneer Tikka, and Samosa platters.',
      action: 'catering',
      actionLabel: 'Get a Catering Quote',
    };
  }

  if (q.includes('promo') || q.includes('coupon') || q.includes('discount') || q.includes('deal') || q.includes('code')) {
    return {
      text: 'Active promo codes right now:\n• **BIRYANI10** — 10% off orders $20+\n• **WEEKEND15** — 15% off orders $30+\n• **WELCOME5** — $5 off your first order ($18+)',
      suggestions: ['Order Chicken Biryani', 'Show spicy dishes'],
    };
  }

  if (q.includes('veg') || q.includes('vegan') || q.includes('paneer') || q.includes('plant')) {
    const picks = menuItems.filter((i) => i.active && i.dietary.includes('Vegetarian')).slice(0, 3);
    return {
      text: 'Here are our top-rated vegetarian dishes crafted with fresh spices:',
      dishes: picks,
    };
  }

  if (q.includes('spicy') || q.includes('hot') || q.includes('goat') || q.includes('lamb')) {
    const picks = menuItems.filter((i) => i.active && (i.spiceDefault === 'Spicy' || i.name.includes('Lamb'))).slice(0, 3);
    return {
      text: 'Craving authentic bold heat? Our kitchen recommends these guest favorites (adjustable up to Extra Spicy!):',
      dishes: picks,
    };
  }

  if (q.includes('mild') || q.includes('kid') || q.includes('creamy') || q.includes('butter')) {
    const picks = menuItems.filter((i) => i.active && i.spiceDefault === 'Mild' && i.category !== 'beverages').slice(0, 3);
    return {
      text: 'For rich, comforting, milder flavors, guests love these pairings:',
      dishes: picks,
    };
  }

  if (q.includes('biryani')) {
    const picks = menuItems.filter((i) => i.active && i.category === 'biryani').slice(0, 3);
    return {
      text: 'Our dum-cooked Biryanis are sealed with saffron and aged basmati! Add any straight to your cart:',
      dishes: picks,
    };
  }

  if (q.includes('momo') || q.includes('starter') || q.includes('appetizer') || q.includes('samosa')) {
    const picks = menuItems.filter((i) => i.active && i.category === 'starters').slice(0, 3);
    return {
      text: 'Our most-loved starters in Ocean City — the Chicken Momo is a huge crowd favorite!',
      dishes: picks,
    };
  }

  const best = menuItems.filter((i) => i.active && i.signature).slice(0, 3);
  return {
    text: `Great question! Here are The Curry Culture’s top-rated signature dishes in Ocean City right now — you can tap **+ Add** directly below, or ask me about vegetarian options, hours, promos, catering, or order tracking!`,
    dishes: best,
  };
}

function renderFormattedText(text) {
  return text.split('\n').map((line, i) => (
    <span key={i} className="block">
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={j} className="font-semibold text-[#1A1412]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={j}>{part}</span>
        )
      )}
    </span>
  ));
}

export default function CurryBotSection({
  menuItems,
  latestOrder,
  onQuickAdd,
  onOpenCatering,
  onOpenTracking,
  onExploreMenu,
}) {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Order your favorite dishes, explore the menu, book catering, or get any restaurant info instantly.',
    },
  ]);
  const [chatExpanded, setChatExpanded] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatExpanded && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, chatExpanded]);

  const sendPrompt = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setChatExpanded(true);
    const reply = generateBotReply(trimmed, menuItems, latestOrder);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', ...reply },
    ]);
    setInput('');
  };

  const handleVoice = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      sendPrompt('Recommend your best spicy dishes');
    }, 1100);
  };

  const quickActions = [
    {
      label: 'Order Food Now',
      icon: Utensils,
      primary: true,
      onClick: () => sendPrompt('Show me your best biryani and butter chicken'),
    },
    {
      label: 'Book Catering',
      icon: Bell,
      onClick: onOpenCatering,
    },
    {
      label: 'Explore Menu',
      icon: FileText,
      onClick: onExploreMenu,
    },
    {
      label: 'Track My Order',
      icon: MapPin,
      onClick: onOpenTracking,
    },
  ];

  return (
    <section
      id="currybot"
      className="relative overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-22 bg-dark-luxury text-white"
    >
      {/* Subtle warm ambient glows matching Image 1 */}
      <div className="pointer-events-none absolute top-0 left-1/4 w-[480px] h-[480px] rounded-full bg-[#D4AF37]/15 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 right-10 w-[420px] h-[420px] rounded-full bg-[#DC2626]/18 blur-[120px]" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: CurryBot 3D Chef Mascot + Official Logo Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative h-[380px] sm:h-[480px] lg:h-[520px] rounded-[32px] overflow-hidden border border-[#D4AF37]/30 shadow-[0_24px_70px_rgba(0,0,0,0.55)] bg-[#1A120E]">
              <motion.img
                src="/images/currybot-mascot.jpg"
                alt="CurryBot AI Ordering Assistant for The Curry Culture"
                animate={{ scale: [1, 1.045, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full object-cover object-top"
              />
              {/* Bottom fade for feature bar blend */}
              <div className="absolute inset-x-0 bottom-0 h-28 z-10 pointer-events-none bg-gradient-to-t from-[#120D0A]/90 via-[#120D0A]/30 to-transparent" />

              {/* Subtle floating brand badge mirroring logo on restaurant wall */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 left-4 z-20 bg-white/92 backdrop-blur-md rounded-2xl px-3 py-1.5 shadow-xl border border-[#E7DAC6]"
              >
                <img src="/images/logo-transparent.png" alt="The Curry Culture" className="h-9 sm:h-11 w-auto object-contain" />
              </motion.div>

              {/* Floating live AI badge */}
              <div className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16100D]/80 backdrop-blur-md border border-[#D4AF37]/40 text-xs font-semibold text-[#F8E28E]">
                <span className="w-2 h-2 rounded-full bg-[#65A30D] animate-pulse" />
                CurryBot Online • 24/7 Instant Assistant
              </div>
            </div>
          </motion.div>

          {/* Right: Exact Image 1 Layout (Title, Speech Bubble, 4 Tiles, Glowing Prompt Bar) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Title */}
            <div>
              <p className="text-lg sm:text-xl font-bold text-stone-100 tracking-tight mb-0.5">
                Meet
              </p>
              <h2 className="font-manrope text-4xl sm:text-6xl font-extrabold tracking-tight leading-none flex items-baseline gap-1">
                <span className="text-white">Curry</span>
                <span className="text-[#EF2323] drop-shadow-[0_0_24px_rgba(239,35,35,0.45)]">Bot</span>
                <Sparkles className="w-7 h-7 text-[#EF2323] ml-1 self-start -mt-1" />
              </h2>
              <p className="mt-2 font-serif-display italic text-lg sm:text-xl text-[#F2DFBE]">
                Your AI Ordering Assistant
              </p>
              <div className="h-[3px] w-48 mt-1.5 rounded-full bg-gradient-to-r from-[#EF2323] via-[#D4AF37] to-transparent" />
            </div>

            {/* Cream Speech Bubble (Image 1!) */}
            <div className="relative bg-gradient-to-br from-[#FFFFFF] via-[#FFF9F2] to-[#F7EEE0] text-[#1A1412] rounded-[28px] p-5 sm:p-6 shadow-[0_18px_45px_rgba(0,0,0,0.4)] border border-white/60">
              {/* Pointer triangle on desktop */}
              <div className="hidden lg:block absolute -left-3.5 top-10 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-r-[16px] border-r-[#FFF9F2]" />

              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1A1412]">
                  Hi! 👋 I’m <span className="text-[#B91C1C]">CurryBot!</span>
                </h3>
                {chatExpanded && (
                  <button
                    onClick={() => {
                      setChatExpanded(false);
                      setMessages([
                        {
                          role: 'bot',
                          text: 'Order your favorite dishes, explore the menu, book catering, or get any restaurant info instantly.',
                        },
                      ]);
                    }}
                    className="text-xs text-[#6B5E53] hover:text-[#B91C1C] font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Reset
                  </button>
                )}
              </div>

              {/* Conversation Transcript */}
              <div className={`space-y-3 ${chatExpanded ? 'max-h-[210px] overflow-y-auto pr-1' : ''}`}>
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`${
                      msg.role === 'user'
                        ? 'ml-auto max-w-[85%] bg-[#B91C1C] text-white rounded-2xl rounded-tr-sm px-3.5 py-2 text-xs sm:text-sm font-medium'
                        : 'text-[#3A2F28] text-xs sm:text-sm leading-relaxed'
                    }`}
                  >
                    {msg.role === 'bot' ? renderFormattedText(msg.text) : msg.text}

                    {msg.dishes && (
                      <div className="mt-2.5 grid grid-cols-1 gap-2">
                        {msg.dishes.map((d) => (
                          <div
                            key={d.id}
                            className="flex items-center justify-between gap-2.5 p-2 rounded-xl bg-white border border-[#EAE0D2] shadow-sm"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={d.image}
                                alt={d.name}
                                className="w-10 h-10 rounded-lg object-cover shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="font-bold text-xs text-[#1A1412] truncate">
                                  {d.name}
                                </div>
                                <div className="text-[11px] text-[#B91C1C] font-semibold">
                                  ${d.price.toFixed(2)} • {d.spiceDefault}
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => onQuickAdd(d)}
                              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#16100D] hover:bg-[#C4161C] text-white text-[11px] font-semibold transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" /> Add
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.action && (
                      <button
                        onClick={msg.action === 'catering' ? onOpenCatering : onOpenTracking}
                        className="mt-2.5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#C4161C] hover:bg-[#9F1217] text-white text-xs font-semibold cursor-pointer shadow"
                      >
                        {msg.actionLabel}
                      </button>
                    )}

                    {msg.suggestions && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.suggestions.map((s) => (
                          <button
                            key={s}
                            onClick={() => sendPrompt(s)}
                            className="px-2.5 py-1 rounded-full bg-[#EFE5D5] hover:bg-[#D4AF37]/30 text-[11px] font-semibold text-[#1A1412] cursor-pointer transition-colors"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Prompt suggestion chips when collapsed */}
              {!chatExpanded && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['Vegetarian favorites?', 'Any promo codes?', 'Hours & Wednesday?', 'Spicy goat dishes'].map((chip) => (
                    <button
                      key={chip}
                      onClick={() => sendPrompt(chip)}
                      className="px-2.5 py-1 rounded-full bg-[#EFE6D8] hover:bg-[#C4161C] hover:text-white text-[11px] font-semibold text-[#3B3028] transition-colors cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 4 Quick Action Tiles (2x2 matching Image 1!) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
              {quickActions.map((tile) => {
                const Icon = tile.icon;
                return (
                  <motion.button
                    key={tile.label}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={tile.onClick}
                    className={`rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-center shadow-lg transition-all cursor-pointer border ${
                      tile.primary
                        ? 'bg-gradient-to-br from-[#D91B22] to-[#990F14] text-white border-[#FF6B6B]/40 hover:shadow-[0_12px_28px_rgba(220,38,38,0.45)]'
                        : 'bg-gradient-to-br from-[#FFFFFF] to-[#F4EBDC] text-[#1A1412] border-white/70 hover:border-[#D4AF37]'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${tile.primary ? 'text-white' : 'text-[#2B221D]'}`}
                    />
                    <span className="text-xs sm:text-[13px] font-bold leading-tight">
                      {tile.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Glowing Prompt Bar ("Ask CurryBot..." matching Image 1!) */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="animate-pulse-glow rounded-full p-[2px] bg-gradient-to-r from-[#EF2323] via-[#D4AF37] to-[#EF2323]"
            >
              <div className="flex items-center gap-2.5 bg-[#19120E] rounded-full pl-4 pr-2 py-2">
                <Sparkles className="w-5 h-5 text-[#F8B14A] shrink-0" />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isListening ? 'Listening... try "spicy biryani"' : 'Ask CurryBot...'}
                  className="flex-1 bg-transparent text-sm text-white placeholder-stone-400 focus:outline-none min-w-0"
                />
                <button
                  type="button"
                  onClick={handleVoice}
                  title="Voice query demo"
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    isListening
                      ? 'bg-[#EF2323] text-white animate-pulse'
                      : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  aria-label="Send message to CurryBot"
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-[#EF2323] to-[#B91C1C] hover:from-[#F87171] hover:to-[#DC2626] flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Bottom 4-Pillar Cream Glass Strip (matching Image 1!) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="mt-10 rounded-[26px] bg-gradient-to-r from-[#FFFDF9]/95 via-[#F7EFE1]/95 to-[#FFFDF9]/95 text-[#1A1412] p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] border border-[#E7DAC6] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 divide-y-0 lg:divide-x divide-[#DECDB4]"
        >
          {[
            { icon: Zap, title: 'Instant Ordering', sub: 'Add dishes in one tap' },
            { icon: Bell, title: 'Personalized Recommendations', sub: 'Matched to your spice level' },
            { icon: Calendar, title: 'Catering & Events', sub: 'Custom Ocean City spreads' },
            { icon: MapPin, title: 'Real-time Order Tracking', sub: 'Kitchen-to-doorstep updates' },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="flex flex-col items-center text-center px-3">
                <span className="w-10 h-10 rounded-2xl bg-[#B91C1C]/10 flex items-center justify-center mb-2">
                  <Icon className="w-5 h-5 text-[#B91C1C]" />
                </span>
                <div className="font-bold text-xs sm:text-sm text-[#1A1412] leading-snug">
                  {feat.title}
                </div>
                <div className="text-[11px] text-[#665B53] mt-0.5">{feat.sub}</div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export function FloatingCurryBotButton({ onClick }) {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.07, y: -3 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      aria-label="Open CurryBot AI Assistant"
      className="fixed bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-30 flex items-center gap-0 sm:gap-2.5 p-0.5 sm:pl-2 sm:pr-4 sm:py-2 rounded-full bg-gradient-to-r from-[#16100D] to-[#2B1B15] text-white border border-[#D4AF37]/60 shadow-[0_12px_32px_rgba(0,0,0,0.35)] cursor-pointer group"
    >
      <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden ring-2 ring-[#EF2323] shrink-0">
        <img
          src="/images/currybot-mascot.jpg"
          alt="CurryBot"
          className="w-full h-full object-cover object-[center_32%]"
        />
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#65A30D] ring-2 ring-[#16100D]" />
      </span>
      <span className="text-left leading-tight hidden sm:block">
        <span className="block text-[11px] text-[#E8C96A] font-semibold">AI Concierge</span>
        <span className="block text-xs font-bold flex items-center gap-1">
          Ask CurryBot <Bot className="w-3 h-3 text-[#EF2323]" />
        </span>
      </span>
    </motion.button>
  );
}
