import { CapabilitiesCarouselSection } from '../components/landing/CapabilitiesCarouselSection';
import { ClarityStackSection } from '../components/landing/ClarityStackSection';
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
    <div className="min-h-screen bg-[#F7F6F0] text-[#202B27]">
      <PublicNavbar />
      <main>
        <HeroSection />
        <OperationalRealitySection />
        <ClarityStackSection />
        <HowItWorksSection />
        <CapabilitiesCarouselSection />
        <ProductExperienceSection />
        <InvestmentDecisionsSection />
        <TransparencySection />
      </main>
      <LandingFooter />
    </div>
  );
}
