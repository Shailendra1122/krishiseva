import { Leaf, TrendingUp, AlertTriangle, Calendar } from 'lucide-react';

interface StatCard {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  color: 'success' | 'warning' | 'info' | 'accent';
}

const stats: StatCard[] = [
  {
    title: 'Crop Health',
    value: 'Good',
    subtitle: 'Last checked 2 days ago',
    icon: Leaf,
    color: 'success',
  },
  {
    title: 'Market Trend',
    value: '+5.2%',
    subtitle: 'Wheat price increase',
    icon: TrendingUp,
    color: 'info',
  },
  {
    title: 'Alerts',
    value: '2',
    subtitle: 'Weather warnings',
    icon: AlertTriangle,
    color: 'warning',
  },
  {
    title: 'Next Task',
    value: 'Fertilizer',
    subtitle: 'Due in 3 days',
    icon: Calendar,
    color: 'accent',
  },
];

const colorClasses = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  info: 'bg-info/10 text-info',
  accent: 'bg-accent/10 text-accent',
};

const valueColors = {
  success: 'text-success',
  warning: 'text-warning',
  info: 'text-info',
  accent: 'text-accent',
};

export function QuickStats() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.title} className="card-elevated p-4">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClasses[stat.color]}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <p className={`text-xl font-bold ${valueColors[stat.color]}`}>{stat.value}</p>
            <p className="text-sm font-medium text-foreground">{stat.title}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
}
