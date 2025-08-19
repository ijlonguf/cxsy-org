import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import TechnicalServicesOverview from '@/components/TechnicalServicesOverview';
import CoreCompetencies from '@/components/CoreCompetencies';
import ElegantBackground from '@/components/ElegantBackground';
import EnhancedValueProposition from '@/components/EnhancedValueProposition';
import EnhancedClientEngagement from '@/components/EnhancedClientEngagement';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      
      {/* Main Technical Content Area */}
      <div className="relative">
        <ElegantBackground />

        <TechnicalServicesOverview />
        <CoreCompetencies />
        <EnhancedValueProposition />
      </div>

      <Footer />
    </div>
  );
}
