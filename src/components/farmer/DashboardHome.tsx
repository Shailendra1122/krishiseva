import { WeatherWidget } from './WeatherWidget';
import { QuickStats } from './QuickStats';
import { QuickActions } from './QuickActions';
import { CropSelection } from './CropSelection';
import { MarketPrices } from './MarketPrices';
import { RentalServices } from './RentalServices';
import { GovernmentSchemes } from './GovernmentSchemes';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

interface DashboardHomeProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines') => void;
}

export function DashboardHome({ onNavigate }: DashboardHomeProps) {
  return (
    <div className="space-y-6">
      {/* Weather - Hero Section */}
      <AnimatedSection animation="fade-up" delay={0}>
        <section>
          <WeatherWidget />
        </section>
      </AnimatedSection>

      {/* Quick Stats Grid */}
      <AnimatedSection animation="fade-up" delay={100}>
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
            📊 Farm Overview
          </h2>
          <QuickStats />
        </section>
      </AnimatedSection>

      {/* Quick Actions */}
      <AnimatedSection animation="scale" delay={200}>
        <section>
          <QuickActions onNavigate={onNavigate} />
        </section>
      </AnimatedSection>

      {/* Crop Selection */}
      <AnimatedSection animation="fade-left" delay={300}>
        <section>
          <CropSelection />
        </section>
      </AnimatedSection>

      {/* Market Prices */}
      <AnimatedSection animation="fade-right" delay={400}>
        <section>
          <MarketPrices />
        </section>
      </AnimatedSection>

      {/* Equipment Rental */}
      <AnimatedSection animation="fade-up" delay={500}>
        <section>
          <RentalServices />
        </section>
      </AnimatedSection>

      {/* Government Schemes */}
      <AnimatedSection animation="scale" delay={600}>
        <section>
          <GovernmentSchemes />
        </section>
      </AnimatedSection>
    </div>
  );
}
