import { LayoutDashboard, Smartphone, ShieldCheck, Globe } from 'lucide-react';
import EcosystemShowcase from '../components/EcosystemShowcase';
import { FullPageHero } from '../components/ui/HeroVideo';
import { Reveal } from '../components/ui/MotionPrimitives';

export default function EcosystemPage({ menuItems, latestOrder, onOpenAdmin, onQuickAdd }) {
  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <FullPageHero
        videoSrc="/videos/hero-ecosystem.mp4"
        poster="/images/hero-biryani.jpg"
        pageLabel="Apps & Admin"
        eyebrow="Complete Digital Platform"
        badgeText="Platform Reel"
        titlePrefix="Complete Digital"
        titleHighlight="Ecosystem"
        subtitle="Custom-designed Website, native iOS & Android customer apps, live Admin Dashboard, and Selflane POS architecture blueprint."
      >
        <button
          onClick={onOpenAdmin}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B68D20] text-[#120E0C] font-extrabold text-sm shadow-lg cursor-pointer"
        >
          <LayoutDashboard className="w-4 h-4" /> Launch Admin Dashboard Demo
        </button>
      </FullPageHero>

      <EcosystemShowcase
        menuItems={menuItems}
        latestOrder={latestOrder}
        onOpenAdmin={onOpenAdmin}
        onQuickAdd={onQuickAdd}
        hideBanner
      />

      <section className="py-14 bg-[#F8F3EA] border-t border-[#ECE2D4]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { icon: Globe, title: 'Custom Branded Website', desc: 'Fast responsive ordering storefront retaining your restaurant domain or custom ordering subdomain.' },
            { icon: Smartphone, title: 'iOS & Android Apps', desc: 'Native-feel ordering, spice customization, Apple Pay / Google Pay & live Coastal Hwy tracking.' },
            { icon: ShieldCheck, title: 'Selflane POS & Stripe Ready', desc: 'Retains Selflane Back Office with documented read-only API & Stripe Connect webhook architecture.' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="bg-white rounded-2xl p-6 border border-[#ECE2D4] shadow-sm h-full">
                  <span className="w-11 h-11 rounded-xl bg-[#B91C1C]/10 text-[#C4161C] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-serif-display text-xl font-bold text-[#1A1412]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#665B53] leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
