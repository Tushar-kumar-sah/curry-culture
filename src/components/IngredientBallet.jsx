import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';

/**
 * 5 solo pure-alpha studio macro spices choreographed along curved
 * crossing vortex arcs around a continuous twin saffron-masala S-ribbon.
 */
const BALLET_ITEMS = [
  {
    id: 'chili',
    name: 'Kashmiri Chili',
    sub: 'Warm sweet heat',
    image: '/images/solo-chili.png',
    zClass: 'z-30',
    sizeClass: 'w-[66px] sm:w-[96px] lg:w-[130px]',
    dx: [-325, -220, 115, 30, 0],
    dy: [-6, -50, -18, 95, 118],
    mx: [-122, -96, 56, 16, 0],
    my: [-148, -104, -18, 70, 88],
    rot: [-18, 12, 68, 115, 130],
    scale: [1, 1.08, 0.94, 0.58, 0.22],
    labelSide: 'left',
    pointerPath: 'M 48 18 Q 24 4 2 6',
  },
  {
    id: 'cardamom',
    name: 'Star Anise & Cardamom',
    sub: 'Toasted whole spice',
    image: '/images/ing-cardamom-anise.png',
    zClass: 'z-10',
    sizeClass: 'w-[74px] sm:w-[112px] lg:w-[152px]',
    dx: [350, 235, -135, -38, 0],
    dy: [-155, -80, 18, 102, 122],
    mx: [118, 92, -62, -16, 0],
    my: [-142, -80, 16, 74, 92],
    rot: [16, -14, -76, -125, -145],
    scale: [0.98, 1.06, 0.88, 0.52, 0.2],
    labelSide: 'right',
    pointerPath: 'M 0 18 Q 22 4 46 6',
  },
  {
    id: 'cinnamon',
    name: 'Ceylon Cinnamon',
    sub: 'Golden woody bark',
    image: '/images/solo-cinnamon.png',
    zClass: 'z-30',
    sizeClass: 'w-[70px] sm:w-[102px] lg:w-[138px]',
    dx: [-345, -205, 150, 42, 0],
    dy: [160, 82, 22, 110, 132],
    mx: [-112, -82, 64, 18, 0],
    my: [94, 50, 16, 78, 95],
    rot: [-32, -8, 58, 108, 128],
    scale: [0.95, 1.05, 0.92, 0.56, 0.22],
    labelSide: 'left',
    pointerPath: 'M 48 6 Q 24 18 2 14',
  },
  {
    id: 'mint',
    name: 'Garden Mint',
    sub: 'Fresh aromatic lift',
    image: '/images/solo-mint.png',
    zClass: 'z-30',
    sizeClass: 'w-[66px] sm:w-[96px] lg:w-[130px]',
    dx: [355, 225, -110, -28, 0],
    dy: [28, -15, -46, 86, 116],
    mx: [118, 88, -54, -14, 0],
    my: [42, -12, -32, 68, 88],
    rot: [18, -10, -58, -105, -120],
    scale: [1, 1.1, 0.95, 0.58, 0.24],
    labelSide: 'right',
    pointerPath: 'M 0 6 Q 22 18 46 14',
  },
  {
    id: 'garlic',
    name: 'Peeled Garlic',
    sub: 'Savory silky base',
    image: '/images/solo-garlic.png',
    zClass: 'z-10',
    sizeClass: 'w-[58px] sm:w-[80px] lg:w-[106px]',
    dx: [275, 175, -90, 12, 0],
    dy: [195, 140, 70, 118, 134],
    mx: [96, 68, -42, 6, 0],
    my: [158, 118, 60, 86, 98],
    rot: [-12, 20, -40, 28, 45],
    scale: [0.92, 1.02, 0.85, 0.5, 0.2],
    labelSide: 'right',
    pointerPath: 'M 0 6 Q 22 14 46 10',
  },
];

function SpoonSteamWisps() {
  const wisps = [
    { left: '26%', top: '34%', w: 64, h: 120, delay: 0, dur: 4.6 },
    { left: '38%', top: '26%', w: 78, h: 140, delay: 1.4, dur: 5.2 },
    { left: '49%', top: '32%', w: 58, h: 112, delay: 2.6, dur: 4.8 },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-visible">
      {wisps.map((w, i) => (
        <motion.span
          key={i}
          style={{ left: w.left, top: w.top, width: w.w, height: w.h }}
          initial={{ opacity: 0, y: 18, x: -6, scale: 0.78 }}
          animate={{
            opacity: [0, 0.24, 0.14, 0],
            y: [20, -28, -74, -110],
            x: [-8, 10, -6, 12],
            scale: [0.75, 1.0, 1.18, 1.35],
          }}
          transition={{
            duration: w.dur,
            delay: w.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,244,224,0.45)_0%,rgba(255,232,196,0.14)_45%,transparent_72%)] blur-xl will-change-transform"
        />
      ))}
    </div>
  );
}

function BalletSpice({ item, progress, isMobile }) {
  const xFrames = isMobile ? item.mx : item.dx;
  const yFrames = isMobile ? item.my : item.dy;

  const x = useTransform(progress, [0.28, 0.44, 0.62, 0.76, 0.85], xFrames);
  const y = useTransform(progress, [0.28, 0.44, 0.62, 0.76, 0.85], yFrames);
  const rotate = useTransform(progress, [0.28, 0.44, 0.62, 0.76, 0.85], item.rot);
  const scale = useTransform(progress, [0.22, 0.30, 0.44, 0.62, 0.76, 0.85], [0.78, ...item.scale]);
  const opacity = useTransform(progress, [0.21, 0.31, 0.68, 0.79, 0.86], [0, 1, 1, 0.85, 0]);
  const labelOpacity = useTransform(progress, [0.25, 0.32, 0.43, 0.51], [0, 1, 0.9, 0]);

  return (
    <motion.div
      style={{ x, y, scale, opacity }}
      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${item.zClass}`}
    >
      <div className="relative flex items-center">
        {item.labelSide === 'left' && (
          <motion.div
            style={{ opacity: labelOpacity }}
            className="hidden sm:flex items-center gap-1.5 mr-1 text-right shrink-0"
          >
            <div className="max-w-[130px] lg:max-w-[155px]">
              <div className="font-serif-display italic font-semibold text-[11px] lg:text-[13px] text-[#1A1412] leading-tight whitespace-nowrap">
                {item.name}
              </div>
              <div className="text-[10px] text-[#7B6958] leading-snug whitespace-nowrap">
                {item.sub}
              </div>
            </div>
            <svg width="48" height="22" viewBox="0 0 48 22" fill="none" className="hidden lg:block shrink-0 opacity-65">
              <path d={item.pointerPath} stroke="#A9831C" strokeWidth="1" />
              <circle cx="46" cy="6" r="1.8" fill="#C4161C" />
            </svg>
          </motion.div>
        )}

        <div className="relative flex flex-col items-center shrink-0">
          <motion.div style={{ rotate }} className="relative shrink-0">
            <img
              src={item.image}
              alt={item.name}
              loading="eager"
              className={`${item.sizeClass} h-auto object-contain drop-shadow-[0_18px_28px_rgba(26,20,18,0.18)] select-none`}
            />
          </motion.div>
          <motion.span
            style={{ opacity: labelOpacity }}
            className="sm:hidden mt-1 px-1.5 py-0.5 rounded bg-[#F8F2E7]/85 text-center font-serif-display italic font-semibold text-[9.5px] leading-tight text-[#2A1F18] whitespace-nowrap"
          >
            {item.name.split(' & ')[0]}
          </motion.span>
        </div>

        {item.labelSide === 'right' && (
          <motion.div
            style={{ opacity: labelOpacity }}
            className="hidden sm:flex items-center gap-1.5 ml-1 text-left shrink-0"
          >
            <svg width="48" height="22" viewBox="0 0 48 22" fill="none" className="hidden lg:block shrink-0 opacity-65">
              <path d={item.pointerPath} stroke="#A9831C" strokeWidth="1" />
              <circle cx="2" cy="18" r="1.8" fill="#C4161C" />
            </svg>
            <div className="max-w-[130px] lg:max-w-[155px]">
              <div className="font-serif-display italic font-semibold text-[11px] lg:text-[13px] text-[#1A1412] leading-tight whitespace-nowrap">
                {item.name}
              </div>
              <div className="text-[10px] text-[#7B6958] leading-snug whitespace-nowrap">
                {item.sub}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

/**
 * Full 4-beat Rosso-inspired film right below the Hero:
 *  - Act 0 (0.00–0.24): Deep royal burgundy velvet stage — engraved brushed-gold spoon lifting steaming Royal Chicken Dum Biryani ("Love at First Spoon.")
 *  - Act I (0.24–0.44): Smooth cross-fade to sunlit cream — "A Little Bit of Everything." + twin S-ribbon + 5 outward-labeled solo spices
 *  - Act II(0.44–0.74): Crossing vortex — spices weave behind & in front of the twisting twin masala ribbons as "Your Table Is Waiting." rises behind
 *  - Act III(0.74–1.00): Matte-cream porcelain plate catches the vortex with "RESERVE A TABLE" & "EXPLORE BIRYANI →"
 */
export default function IngredientBallet({ onReserveTable, onExploreMenu }) {
  const trackRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 155,
    damping: 30,
    mass: 0.22,
  });

  // ── Act 0: Royal Burgundy Velvet Stage + Engraved Brass Biryani Spoon ──
  const velvetOpacity = useTransform(smooth, [0, 0.16, 0.28], [1, 1, 0]);
  const spoonTextOpacity = useTransform(smooth, [0, 0.14, 0.24], [1, 1, 0]);
  const spoonTextY = useTransform(smooth, [0, 0.24], [0, -34]);
  const spoonCtaPointer = useTransform(smooth, (v) => (v < 0.19 ? 'auto' : 'none'));

  const spoonX = useTransform(smooth, [0, 0.14, 0.3], [0, 12, 110]);
  const spoonY = useTransform(smooth, [0, 0.14, 0.3], [0, -20, -170]);
  const spoonRot = useTransform(smooth, [0, 0.14, 0.3], [0, -4, -18]);
  const spoonScale = useTransform(smooth, [0, 0.14, 0.3], [1, 1.03, 0.9]);
  const spoonOpacity = useTransform(smooth, [0, 0.19, 0.29], [1, 1, 0]);

  // ── Act I: Cream Editorial Typography ──
  const act1Opacity = useTransform(smooth, [0.22, 0.30, 0.42, 0.51], [0, 1, 1, 0]);
  const act1Y = useTransform(smooth, [0.22, 0.31, 0.51], [24, 0, -30]);

  // ── Twin S-Vortex Silk Ribbons (reveal right as spoon exits) ──
  const rTopY = useTransform(smooth, [0.22, 0.48, 0.70, 0.84], ['-14%', '6%', '32%', '50%']);
  const rTopX = useTransform(smooth, [0.22, 0.48, 0.74], [-18, 12, 0]);
  const rTopRot = useTransform(smooth, [0.22, 0.50, 0.80], [-10, 14, 48]);
  const rTopScale = useTransform(smooth, [0.20, 0.32, 0.48, 0.70, 0.84], [0.76, 0.94, 1.04, 0.7, 0.24]);
  const rTopOpacity = useTransform(smooth, [0.20, 0.30, 0.66, 0.79, 0.85], [0, 1, 1, 0.62, 0]);

  const rBotY = useTransform(smooth, [0.24, 0.48, 0.68, 0.86], ['34%', '16%', '10%', '22%']);
  const rBotX = useTransform(smooth, [0.24, 0.48, 0.74], [14, -10, 0]);
  const rBotRot = useTransform(smooth, [0.24, 0.50, 0.82], [6, -16, -42]);
  const rBotScale = useTransform(smooth, [0.24, 0.48, 0.68, 0.86], [0.64, 0.9, 0.72, 0.22]);
  const rBotOpacity = useTransform(smooth, [0.24, 0.34, 0.66, 0.79, 0.86], [0, 1, 0.92, 0.48, 0]);

  // Subtle crimson saffron wisps during ballet
  const saffronY1 = useTransform(smooth, [0.24, 0.88], [-40, 200]);
  const saffronY2 = useTransform(smooth, [0.24, 0.88], [30, -140]);
  const saffronOp = useTransform(smooth, [0.24, 0.34, 0.72, 0.86], [0, 0.75, 0.65, 0]);

  // ── Act III Depth Headline rises BEHIND descending spices ──
  const act3HeadOpacity = useTransform(smooth, [0.58, 0.74, 1], [0, 1, 1]);
  const act3HeadY = useTransform(smooth, [0.58, 0.78, 1], [28, 0, 0]);
  const act3HeadScale = useTransform(smooth, [0.58, 0.80, 1], [0.94, 1, 1]);

  // ── Finale Royal Chicken Dum Biryani Plate ──
  const plateOpacity = useTransform(smooth, [0.71, 0.85, 1], [0, 1, 1]);
  const plateY = useTransform(smooth, [0.71, 0.89, 1], [110, 0, -4]);
  const plateScale = useTransform(smooth, [0.71, 0.91, 1], [0.84, 1.01, 1]);

  // ── Finale CTAs ──
  const ctaOpacity = useTransform(smooth, [0.81, 0.94, 1], [0, 1, 1]);
  const ctaY = useTransform(smooth, [0.81, 0.94, 1], [18, 0, 0]);
  const ctaPointer = useTransform(smooth, (v) => (v > 0.79 ? 'auto' : 'none'));

  // Minimal scroll hint fades early
  const hintOpacity = useTransform(smooth, [0, 0.1], [1, 0]);

  return (
    <section
      ref={trackRef}
      aria-label="Love at First Spoon & The Ingredient Ballet"
      className="relative z-0 h-[350vh] sm:h-[385vh] lg:h-[420vh] bg-[#F8F2E7] border-b border-[#E9DEC9]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center pt-16 sm:pt-20">
        {/* Sunlit seamless warm cream base canvas (Acts I–III) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,#FFFDF8_0%,#F8F2E7_56%,#EFE5D4_100%)]"
        />

        {/* Deep royal burgundy velvet opening backdrop (Act 0 — fades smoothly into cream!) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: velvetOpacity }}
          className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_72%_46%,#711A20_0%,#420E12_48%,#210608_100%)]"
        />

        {/* ════════════ ACT 0: ENGRAVED BRASS SPOON & BIRYANI ════════════ */}
        <motion.div
          style={{ opacity: spoonTextOpacity }}
          className="pointer-events-none absolute top-[72px] sm:top-[84px] inset-x-0 z-30 max-w-[1380px] mx-auto px-4 sm:px-8 flex items-center justify-between text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.26em] text-[#E8C96A]/85"
        >
          <span>Signature Dum Handi</span>
          <span className="sm:hidden">Ocean City, MD</span>
        </motion.div>

        {/* Left opening headline (top-centered on mobile) */}
        <motion.div
          style={{ opacity: spoonTextOpacity, y: spoonTextY, pointerEvents: spoonCtaPointer }}
          className="absolute z-30 top-[104px] sm:top-auto sm:left-[6%] lg:left-[7%] left-4 right-4 sm:right-auto text-center sm:text-left max-w-none sm:max-w-[360px] lg:max-w-[440px]"
        >
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#E8C96A] mb-2">
            The First Bite
          </p>
          <h2 className="font-serif-display font-extrabold tracking-tight leading-[0.94] text-[2.45rem] sm:text-[3.7rem] lg:text-[4.65rem] text-[#FFF8EC]">
            <span className="block">Love at</span>
            <span className="block">First</span>
            <span className="block italic text-[#F3C969]">Spoon.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm lg:text-[15px] text-[#F2E5CF]/85 leading-relaxed max-w-[290px] sm:max-w-[320px] mx-auto sm:mx-0">
            From our saffron-sealed handi straight to your heart — scroll to reveal every spice inside.
          </p>
          <div className="mt-4 sm:mt-6 flex justify-center sm:justify-start">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-transparent hover:bg-[#F3C969]/15 border border-[#F3C969]/75 text-[#FFF8EC] text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer group"
            >
              <span>Explore Biryani</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F3C969] transition-transform group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>

        {/* Engraved brushed-gold brass spoon lifting steaming Chicken Dum Biryani (enters cleanly from top-right edge!) */}
        <motion.div
          style={{
            x: spoonX,
            y: spoonY,
            rotate: spoonRot,
            scale: spoonScale,
            opacity: spoonOpacity,
          }}
          className="pointer-events-none absolute z-[25] -right-[10%] sm:-right-[4%] lg:-right-[1%] bottom-[8%] sm:top-[2%] lg:top-[0%] sm:bottom-auto w-[365px] sm:w-[500px] lg:w-[660px] xl:w-[710px]"
        >
          {/* Warm amber studio rim light + burgundy ambient bounce matching the dark room */}
          <div
            aria-hidden="true"
            className="absolute left-[14%] bottom-[14%] w-[64%] h-[58%] rounded-full bg-[#E89B3C]/22 blur-3xl"
          />
          <img
            src="/images/spoon-biryani-hero.png"
            alt="Engraved brass spoon lifting steaming saffron Chicken Dum Biryani"
            loading="eager"
            className="relative z-10 w-full h-auto object-contain brightness-[0.94] contrast-[1.06] saturate-[1.06] drop-shadow-[0_32px_54px_rgba(14,2,3,0.72)] select-none"
          />
          {/* Subtle real-looking translucent steam rising gently from the hot biryani */}
          <SpoonSteamWisps />
        </motion.div>

        {/* ════════════ ACT I: CREAM EDITORIAL CORNER META & HEADLINE ════════════ */}
        <motion.div
          style={{ opacity: act1Opacity }}
          className="pointer-events-none absolute top-[72px] sm:top-[84px] inset-x-0 z-20 max-w-[1380px] mx-auto px-4 sm:px-8 flex items-center justify-between text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.26em] text-[#8A755E]"
        >
          <span>The Art of Spice</span>
          <span>Ocean City, MD</span>
        </motion.div>

        {/* Subtle crimson saffron wisps drifting with parallax */}
        <motion.div
          aria-hidden="true"
          style={{ y: saffronY1, opacity: saffronOp }}
          className="pointer-events-none absolute left-[24%] top-[28%] w-5 h-[2px] rounded-full bg-[#C4161C]/70 rotate-45 z-10"
        />
        <motion.div
          aria-hidden="true"
          style={{ y: saffronY2, opacity: saffronOp }}
          className="pointer-events-none absolute right-[26%] bottom-[30%] w-6 h-[2px] rounded-full bg-[#C4161C]/65 -rotate-35 z-10"
        />
        <motion.div
          aria-hidden="true"
          style={{ y: saffronY1, opacity: saffronOp }}
          className="pointer-events-none absolute right-[36%] top-[24%] w-2.5 h-1 rounded-full bg-[#D4AF37]/80 rotate-12 z-10"
        />
        <motion.div
          aria-hidden="true"
          style={{ y: saffronY2, opacity: saffronOp }}
          className="pointer-events-none absolute left-[34%] bottom-[26%] w-3 h-1 rounded-full bg-[#D4AF37]/75 -rotate-24 z-10"
        />

        <motion.div
          style={{ opacity: act1Opacity, y: act1Y }}
          className="pointer-events-none absolute z-20 top-[96px] sm:top-[108px] lg:top-[116px] left-4 sm:left-8 lg:left-[5%] right-4 sm:right-auto text-center sm:text-left"
        >
          <p className="text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.26em] text-[#A9831C] mb-1">
            Slow-Crafted Daily
          </p>
          <h2 className="font-serif-display font-extrabold tracking-tight leading-[0.94] text-[1.95rem] sm:text-4xl lg:text-[3.3rem] text-[#1B1410]">
            <span className="block">A Little Bit of</span>
            <span className="block italic text-[#B91C1C]">Everything.</span>
          </h2>
        </motion.div>

        {/* ════════════ ACT III DEPTH HEADLINE (rises BEHIND spices!) ════════════ */}
        <motion.div
          style={{ opacity: act3HeadOpacity, y: act3HeadY, scale: act3HeadScale }}
          className="pointer-events-none absolute z-[8] top-[16%] sm:top-[14%] lg:top-[13%] inset-x-0 px-4 text-center"
        >
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#A9831C] mb-1.5">
            The Masterpiece
          </p>
          <h2 className="font-serif-display font-extrabold tracking-tight leading-[1.0] text-[#1B1410] text-[2.05rem] sm:text-5xl lg:text-[3.9rem]">
            Your Table Is <span className="italic text-[#B91C1C]">Waiting.</span>
          </h2>
        </motion.div>

        {/* ════════════ TWIN S-VORTEX SILK RIBBONS ════════════ */}
        <motion.div
          style={{ y: rBotY, x: rBotX, rotate: rBotRot, scale: rBotScale, opacity: rBotOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[15]"
        >
          <img
            src="/images/spice-ballet-center.png"
            alt=""
            aria-hidden="true"
            loading="eager"
            className="w-[215px] sm:w-[310px] lg:w-[385px] h-auto object-contain -scale-x-100 drop-shadow-[0_22px_34px_rgba(26,20,18,0.14)] select-none"
          />
        </motion.div>

        <motion.div
          style={{ y: rTopY, x: rTopX, rotate: rTopRot, scale: rTopScale, opacity: rTopOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <img
            src="/images/spice-ballet-center.png"
            alt="Swirling saffron basmati and butter-masala silk ribbon"
            loading="eager"
            className="w-[225px] sm:w-[325px] lg:w-[400px] h-auto object-contain drop-shadow-[0_24px_38px_rgba(26,20,18,0.18)] select-none"
          />
        </motion.div>

        {/* 5 Solo Spices weaving behind & in front */}
        {BALLET_ITEMS.map((item) => (
          <BalletSpice
            key={item.id}
            item={item}
            progress={smooth}
            isMobile={isMobile}
          />
        ))}

        {/* ════════════ ACT III FINALE PLATE ════════════ */}
        <motion.div
          style={{ opacity: plateOpacity, y: plateY, scale: plateScale }}
          className="pointer-events-none absolute z-[25] left-1/2 top-[53%] sm:top-[52%] -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[340px] sm:max-w-[500px] lg:max-w-[600px]"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[74%] h-[18%] rounded-full bg-[#2A1E15]/22 blur-2xl"
          />
          <img
            src="/images/ballet-finale-biryani.png"
            alt="Royal Chicken Dum Biryani plated in matte cream porcelain"
            loading="eager"
            className="relative z-10 w-full h-auto object-contain select-none [mask-image:radial-gradient(ellipse_48%_46%_at_48%_47%,black_78%,transparent_99%)]"
          />
        </motion.div>

        {/* Finale CTAs */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY, pointerEvents: ctaPointer }}
          className="absolute z-40 bottom-[8%] sm:bottom-[9%] inset-x-0 px-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={onReserveTable}
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#1B1410] hover:bg-[#B91C1C] text-[#FBF7EE] text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] shadow-[0_14px_34px_rgba(27,20,16,0.26)] transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E8C96A]" />
            Reserve a Table
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={onExploreMenu}
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-transparent hover:bg-white/70 border border-[#1B1410]/30 text-[#1B1410] text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer group"
          >
            <span>Explore Biryani</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B91C1C] transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>

        {/* Scroll Hint on opening burgundy stage */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-4 sm:bottom-5 inset-x-0 z-30 flex flex-col items-center gap-1 text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#F3C969]/90"
        >
          <span>Scroll to unveil</span>
          <span className="block w-px h-4 bg-gradient-to-b from-[#F3C969] to-transparent" />
        </motion.div>

        {/* Hairline progress rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[2.5px] bg-[#E8DCC7]/60 z-30"
        >
          <motion.div
            style={{ scaleX: smooth, transformOrigin: '0%' }}
            className="h-full bg-gradient-to-r from-[#F3C969] via-[#B91C1C] to-[#1B1410]"
          />
        </div>
      </div>
    </section>
  );
}
