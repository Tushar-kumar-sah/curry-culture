import { useNavigate } from 'react-router-dom';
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
    { num: '01', title: 'Spice Matching', desc: 'Ask for Mild, Medium, Spicy, or authentic Indian Hot curries & biryanis.' },
    { num: '02', title: 'Vegetarian & Vegan', desc: 'Discover Palak Paneer, Chana Masala, Baingan Bharta & samosa pairings.' },
    { num: '03', title: 'Active Promo Codes', desc: 'Instantly retrieve BIRYANI10, WEEKEND15 & WELCOME5 checkout codes.' },
    { num: '04', title: 'Hours & Closures', desc: 'Always remembers Mon/Tue & Thu–Sun 12–8:45 PM, Closed Wednesdays.' },
    { num: '05', title: 'Live Order Tracking', desc: 'Jump straight from chat into your live Ocean City Coastal Hwy tracker.' },
    { num: '06', title: 'One-Tap Add to Bag', desc: 'Recommended dish cards add straight into your shopping bag.' },
  ];

  return (
    <div className="min-h-screen bg-[#120D0A]">
      <CurryBotSection
        menuItems={menuItems}
        latestOrder={latestOrder}
        onQuickAdd={onQuickAdd}
        onOpenCatering={() => navigate('/catering')}
        onOpenTracking={onOpenTracking}
        onExploreMenu={() => navigate('/menu')}
      />

      <section className="py-20 sm:py-24 bg-[#F6F1E9]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Digital Concierge"
            prefix="What CurryBot"
            highlight="Can Do"
            subtitle="Designed to answer kitchen questions, guide spice choices, and speed up ordering."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-[#18120F]/14 pt-10">
            {capabilities.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 0.05} className="pb-6 border-b border-[#18120F]/10">
                <span className="text-[10px] tracking-[0.22em] text-[#8A6A2E] tabular-nums">
                  {cap.num}
                </span>
                <h3 className="font-serif-display text-2xl text-[#18120F] mt-1">{cap.title}</h3>
                <p className="mt-2 text-sm text-[#5A4E44] leading-relaxed">{cap.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
