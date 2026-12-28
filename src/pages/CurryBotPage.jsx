import { useNavigate } from 'react-router-dom';
import { Sparkles, Flame, Leaf, Clock, Tag, MapPin } from 'lucide-react';
import CurryBotSection from '../components/CurryBotSection';
import { SectionHeading, Reveal } from '../components/ui/MotionPrimitives';

export default function CurryBotPage({
  menuItems,
  latestOrder,
  onQuickAdd,
  onOpenTracking,
}) {
  const navigate = useNavigate();

  const capabilities = [
    { icon: Flame, title: 'Spice Matching', desc: 'Ask for Mild, Medium, Spicy, or authentic Indian Hot curries & biryanis.' },
    { icon: Leaf, title: 'Vegetarian & Vegan', desc: 'Discover Palak Paneer, Chana Masala, Baingan Bharta & samosa pairings.' },
    { icon: Tag, title: 'Active Promo Codes', desc: 'Instantly retrieve BIRYANI10, WEEKEND15 & WELCOME5 checkout codes.' },
    { icon: Clock, title: 'Hours & Closures', desc: 'Always remembers Mon/Tue & Thu–Sun 12–8:45 PM, Closed Wednesdays.' },
    { icon: MapPin, title: 'Live Order Tracking', desc: 'Jump straight from chat into your live Ocean City Coastal Hwy tracker.' },
    { icon: Sparkles, title: 'One-Tap Add to Cart', desc: 'Recommended dish cards add straight into your shopping cart.' },
  ];

  return (
    <div className="min-h-screen bg-[#120E0C]">
      {/* Dedicated Full CurryBot Interactive Hero Video Experience */}
      <CurryBotSection
        menuItems={menuItems}
        latestOrder={latestOrder}
        onQuickAdd={onQuickAdd}
        onOpenCatering={() => navigate('/catering')}
        onOpenTracking={onOpenTracking}
        onExploreMenu={() => navigate('/menu')}
      />

      {/* Capabilities Guide Grid */}
      <section className="py-16 sm:py-20 bg-[#FDFBF7]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            prefix="What CurryBot"
            highlight="Can Do"
            subtitle="Designed to answer restaurant questions, guide spice choices, and speed up ordering across web and mobile."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={idx * 0.05}>
                  <div className="bg-white rounded-2xl p-6 border border-[#ECE2D4] shadow-sm h-full">
                    <span className="w-11 h-11 rounded-2xl bg-[#B91C1C]/10 text-[#C4161C] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="font-serif-display text-xl font-bold text-[#1A1412]">{cap.title}</h3>
                    <p className="mt-1.5 text-sm text-[#665B53] leading-relaxed">{cap.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
