import { WeatherWidget } from './WeatherWidget';
import { QuickStats } from './QuickStats';
import { QuickActions } from './QuickActions';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useTranslation } from '@/hooks/useTranslation';

interface DashboardHomeProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines' | 'rentals' | 'schemes' | 'weather') => void;
}

export function DashboardHome({ onNavigate }: DashboardHomeProps) {
  const { t } = useTranslation();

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
            {t('dashboard.farmOverview')}
          </h2>
          <QuickStats />
        </section>
      </AnimatedSection>

      {/* Services Grid - Main Feature Section */}
      <AnimatedSection animation="scale" delay={200}>
        <section>
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 text-center">
            {t('dashboard.services')}
          </h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            {t('dashboard.servicesSubtitle')}
          </p>
          <QuickActions onNavigate={onNavigate} />
        </section>
      </AnimatedSection>
    </div>
  );
}
