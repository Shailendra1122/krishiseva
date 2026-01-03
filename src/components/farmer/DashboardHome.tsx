import { WeatherWidget } from './WeatherWidget';
import { QuickStats } from './QuickStats';
import { QuickActions } from './QuickActions';
import { MarketPrices } from './MarketPrices';
import { RentalServices } from './RentalServices';
import { GovernmentSchemes } from './GovernmentSchemes';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

interface DashboardHomeProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines') => void;
}

export function DashboardHome({ onNavigate }: DashboardHomeProps) {
  return (
    <div className="space-y-8">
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

      {/* Services Grid - Main Feature Section */}
      <AnimatedSection animation="scale" delay={200}>
        <section>
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 text-center">
            Farmer Services
          </h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Everything you need to manage your farm efficiently
          </p>
          <QuickActions onNavigate={onNavigate} />
        </section>
      </AnimatedSection>

      {/* Equipment Rental - Full Section */}
      <AnimatedSection animation="fade-up" delay={300}>
        <section>
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 text-center">
            🚜 Equipment Rental
          </h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Rent quality farming equipment at affordable prices
          </p>
          <RentalServices />
        </section>
      </AnimatedSection>

      {/* Government Schemes - Colorful Cards */}
      <AnimatedSection animation="scale" delay={400}>
        <section>
          <GovernmentSchemes />
        </section>
      </AnimatedSection>

      {/* Market Prices */}
      <AnimatedSection animation="fade-right" delay={500}>
        <section>
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 text-center">
            📈 Market Prices
          </h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Real-time crop prices from nearby mandis
          </p>
          <MarketPrices />
        </section>
      </AnimatedSection>
    </div>
  );
}
