import { HeroSection } from '../components/landing/HeroSection';
import { InvestmentDecisionsSection } from '../components/landing/InvestmentDecisionsSection';
import { LandingFooter } from '../components/landing/LandingFooter';
import { OperationalRealitySection } from '../components/landing/OperationalRealitySection';
import { ProductExperienceSection } from '../components/landing/ProductExperienceSection';
import { PublicNavbar } from '../components/landing/PublicNavbar';

export function LandingPage() {
  return (
    <div className="rs-parchment-canvas min-h-screen text-[#202B27]">
      <PublicNavbar />
      <main>
        <HeroSection />
        <OperationalRealitySection />
        <ProductExperienceSection />
        <InvestmentDecisionsSection />
      </main>
      <LandingFooter />
    </div>
  );
}
