import { WeatherWidget } from './WeatherWidget';
import { QuickStats } from './QuickStats';
import { QuickActions } from './QuickActions';
import { CropSelection } from './CropSelection';
import { MarketPrices } from './MarketPrices';

interface DashboardHomeProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics') => void;
}

export function DashboardHome({ onNavigate }: DashboardHomeProps) {
  return (
    <div className="space-y-6">
      {/* Weather */}
      <WeatherWidget />

      {/* Quick Stats */}
      <QuickStats />

      {/* Quick Actions */}
      <QuickActions onNavigate={onNavigate} />

      {/* Crop Selection */}
      <CropSelection />

      {/* Market Prices */}
      <MarketPrices />
    </div>
  );
}
