import { CapabilitiesCarouselSection } from '../components/landing/CapabilitiesCarouselSection';
import { HeroSection } from '../components/landing/HeroSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { InvestmentDecisionsSection } from '../components/landing/InvestmentDecisionsSection';
import { LandingFooter } from '../components/landing/LandingFooter';
import { OperationalRealitySection } from '../components/landing/OperationalRealitySection';
import { ProductExperienceSection } from '../components/landing/ProductExperienceSection';
import { PublicNavbar } from '../components/landing/PublicNavbar';
import { TransparencySection } from '../components/landing/TransparencySection';

export function LandingPage() {
  return (
    <div className="rs-parchment-canvas min-h-screen text-[#202B27]">
      <PublicNavbar />
      <main>
        <HeroSection />
        <OperationalRealitySection />
        <CapabilitiesCarouselSection />
        <HowItWorksSection />
        <ProductExperienceSection />
        <InvestmentDecisionsSection />
        <TransparencySection />
      </main>
      <LandingFooter />
    </div>
  );
}
