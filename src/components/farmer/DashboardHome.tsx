import { WeatherWidget } from './WeatherWidget';
import { QuickStats } from './QuickStats';
import { QuickActions } from './QuickActions';
import { CropSelection } from './CropSelection';
import { MarketPrices } from './MarketPrices';

interface DashboardHomeProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines') => void;
}

export function DashboardHome({ onNavigate }: DashboardHomeProps) {
  return (
    <div className="space-y-6">
      {/* Weather - Hero Section */}
      <section>
        <WeatherWidget />
      </section>

      {/* Quick Stats Grid */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
          📊 Farm Overview
        </h2>
        <QuickStats />
      </section>

      {/* Quick Actions */}
      <section>
        <QuickActions onNavigate={onNavigate} />
      </section>

      {/* Crop Selection */}
      <section>
        <CropSelection />
      </section>

      {/* Market Prices */}
      <section>
        <MarketPrices />
      </section>
    </div>
  );
}
